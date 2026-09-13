import { IInvoiceRepository, InvoiceFilters } from "../domain/invoice.repository";

export interface ListInvoicesInput extends InvoiceFilters {
  tenantId: string;
  page?: number | undefined;
  limit?: number | undefined;
}

export class ListInvoicesUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) {}

  async execute(input: ListInvoicesInput) {
    const page = Math.max(1, Number(input.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(input.limit) || 10));

    const filters: InvoiceFilters = {
      status: input.status,
      patientId: input.patientId,
      locationId: input.locationId,
      search: input.search,
      startDate: input.startDate,
      endDate: input.endDate,
      minAmount: input.minAmount,
      maxAmount: input.maxAmount,
    };

    return await this.invoiceRepo.findAll(
      input.tenantId,
      filters,
      page,
      limit,
    );
  }
}
