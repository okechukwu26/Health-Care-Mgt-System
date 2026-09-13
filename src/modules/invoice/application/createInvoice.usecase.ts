import { Invoice } from "../domain/invoice.entity";
import { IInvoiceRepository } from "../domain/invoice.repository";
import { Currency } from "../../../generated/prisma/enums";

export interface CreateInvoiceInput {
  tenantId: string;
  patientId?: string | null | undefined;
  locationId?: string | null | undefined;
  subscriptionId?: string | null | undefined;
  currency?: Currency | undefined;
  taxTotal?: number | undefined;
  discountTotal?: number | undefined;
  issuedAt?: Date | undefined;
  dueAt?: Date | null | undefined;
  notes?: string | null | undefined;
  createdById?: string | null | undefined;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    itemType?: string | null | undefined;
  }[];
}

export class CreateInvoiceUseCase {
  constructor(private readonly invoiceRepo: IInvoiceRepository) {}

  async execute(input: CreateInvoiceInput) {
    const invoiceNo = await this.invoiceRepo.getNextInvoiceNumber(
      input.tenantId,
    );

    const invoice = Invoice.create({
      ...input,
      invoiceNo,
    });

    const saved = await this.invoiceRepo.save(invoice);
    return saved.toProps();
  }
}
