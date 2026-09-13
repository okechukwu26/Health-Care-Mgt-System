import { IInvoiceRepository } from "../domain/invoice.repository";
import { InvoiceNotFoundError } from "../domain/invoice.errors";

export class GetInvoiceUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) {}

  async execute(id: string, tenantId: string) {
    const invoice = await this.invoiceRepo.findById(id, tenantId);
    if (!invoice) {
      throw new InvoiceNotFoundError();
    }
    return invoice.toProps();
  }
}
