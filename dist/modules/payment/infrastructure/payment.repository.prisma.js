import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { Payment } from "../domain/payment.entity";
import { DuplicatePaymentRefError } from "../domain/payment.errors";
export class PrismaPaymentRepository {
    async create(payment) {
        const props = payment.toProps();
        try {
            const row = await db().payment.create({
                data: {
                    id: props.id,
                    tenantId: props.tenantId,
                    invoiceId: props.invoiceId,
                    locationId: props.locationId,
                    patientId: props.patientId,
                    subscriptionId: props.subscriptionId,
                    internalRef: props.internalRef,
                    providerTransactionRef: props.providerTransactionRef,
                    provider: props.provider,
                    amount: props.amount,
                    currency: props.currency,
                    status: props.status,
                    method: props.method,
                    paidAt: props.paidAt,
                    refundedAmount: props.refundedAmount,
                    refundReason: props.refundReason,
                    refundedAt: props.refundedAt,
                    webhookEventId: props.webhookEventId,
                    createdById: props.createdById,
                    renewalKey: props.renewalKey,
                },
            });
            return this.toDomain(row);
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === "P2002") {
                throw new DuplicatePaymentRefError();
            }
            throw err;
        }
    }
    async update(payment) {
        const props = payment.toProps();
        const row = await db().payment.update({
            where: { id: props.id },
            data: {
                providerTransactionRef: props.providerTransactionRef,
                status: props.status,
                method: props.method,
                paidAt: props.paidAt,
                refundedAmount: props.refundedAmount,
                refundReason: props.refundReason,
                refundedAt: props.refundedAt,
                webhookEventId: props.webhookEventId,
                updatedAt: props.updatedAt,
                renewalKey: props.renewalKey,
            },
        });
        return this.toDomain(row);
    }
    async findById(id, tenantId) {
        const row = await db().payment.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByInternalRef(internalRef, tenantId) {
        const row = await db().payment.findFirst({
            where: { internalRef, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByProviderTransactionRef(provider, providerTransactionRef) {
        const row = await db().payment.findFirst({
            where: {
                provider: provider,
                providerTransactionRef,
                deletedAt: null,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByInternalRefUnscoped(internalRef) {
        const row = await db().payment.findFirst({
            where: { internalRef, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            invoiceId: row.invoiceId,
            locationId: row.locationId,
            patientId: row.patientId,
            subscriptionId: row.subscriptionId,
            internalRef: row.internalRef,
            providerTransactionRef: row.providerTransactionRef,
            provider: row.provider,
            amount: row.amount,
            currency: row.currency,
            status: row.status,
            method: row.method,
            paidAt: row.paidAt,
            refundedAmount: row.refundedAmount,
            refundReason: row.refundReason,
            refundedAt: row.refundedAt,
            webhookEventId: row.webhookEventId,
            createdById: row.createdById,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
            renewalKey: row.renewalKey,
        };
        return Payment.reconstitute(props);
    }
}
//# sourceMappingURL=payment.repository.prisma.js.map