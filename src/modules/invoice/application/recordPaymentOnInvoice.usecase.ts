import { IInvoiceRepository } from "../domain/invoice.repository";
import { InvoiceNotFoundError } from "../domain/invoice.errors";
import { db } from "../../../shared/kernel/prisma";
import { PaymentMethod, PaymentStatus } from "../../../generated/prisma/enums";


export interface RecordPaymentOnInvoiceInput {
  tenantId: string;
  invoiceId: string;
  amount: number;
  paymentMethod?: string | undefined;
  createdById?: string | undefined;
}

export class RecordPaymentOnInvoiceUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) { }

  async execute(input: RecordPaymentOnInvoiceInput) {
    const invoice = await this.invoiceRepo.findById(
      input.invoiceId,
      input.tenantId,
    );
    if (!invoice) {
      throw new InvoiceNotFoundError();
    }

    invoice.recordPayment(input.amount);
    const saved = await this.invoiceRepo.save(invoice);

    try {
      const pm = (input.paymentMethod || "").toUpperCase();
      const methodEnum =
        pm === "CARD"
          ? PaymentMethod.CARD
          : pm === "POS"
            ? PaymentMethod.POS
            : pm === "TRANSFER"
              ? PaymentMethod.BANK_TRANSFER
              : PaymentMethod.CASH;

      await db().payment.create({
        data: {
          tenantId: input.tenantId,
          invoiceId: input.invoiceId,
          patientId: invoice.patientId,
          amount: Math.round(input.amount),
          currency: invoice.toProps().currency,
          internalRef: `PAY-${Date.now()}`,

          status: PaymentStatus.SUCCEEDED,
          method: methodEnum,
          paidAt: new Date(),
          createdById: input.createdById ?? null,
        },
      });
    } catch {
      // Payment row logging non-blocking fallback
    }

    const refreshed = await this.invoiceRepo.findById(
      input.invoiceId,
      input.tenantId,
    );
    return refreshed ? refreshed.toProps() : saved.toProps();
  }
}
