import { Invoice } from "../domain/invoice.entity";
import { IInvoiceRepository } from "../domain/invoice.repository";
import { Currency } from "../../../generated/prisma/enums";

import { db } from "../../../shared/kernel/prisma";
import { NotFoundError } from "../../../errors";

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
    if (input.patientId) {
      const patient = await db().patient.findFirst({
        where: {
          id: input.patientId,
          tenantId: input.tenantId,
          deletedAt: null,
        },
      });
      if (!patient) {
        throw new NotFoundError("Patient not found in this facility");
      }
    }

    if (input.locationId) {
      const location = await db().location.findFirst({
        where: {
          id: input.locationId,
          tenantId: input.tenantId,
          deletedAt: null,
        },
      });
      if (!location) {
        throw new NotFoundError("Location not found in this facility");
      }
    }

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
