import { IInvoiceRepository } from "../domain/invoice.repository";
import { InvoiceNotFoundError } from "../domain/invoice.errors";

export interface RecordPaymentOnInvoiceInput {
  tenantId: string;
  invoiceId: string;
  amount: number;
}

export class RecordPaymentOnInvoiceUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) {}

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
    return saved.toProps();
  }
}
