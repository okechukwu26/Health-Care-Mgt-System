import { IInvoiceRepository } from "../domain/invoice.repository";

export class GetInvoiceStatsUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) {}

  async execute(tenantId: string) {
    return await this.invoiceRepo.getInvoiceStats(tenantId);
  }
}
