import { IInvoiceRepository } from "../domain/invoice.repository";
import { InvoiceNotFoundError } from "../domain/invoice.errors";

export interface VoidInvoiceInput {
  tenantId: string;
  invoiceId: string;
  reason?: string | null | undefined;
}

export class VoidInvoiceUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) {}

  async execute(input: VoidInvoiceInput) {
    const invoice = await this.invoiceRepo.findById(
      input.invoiceId,
      input.tenantId,
    );
    if (!invoice) {
      throw new InvoiceNotFoundError();
    }

    invoice.void(input.reason ?? undefined);
    const saved = await this.invoiceRepo.save(invoice);
    return saved.toProps();
  }
}
