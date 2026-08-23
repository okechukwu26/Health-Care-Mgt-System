import { WebhookStatus } from "../../../generated/prisma/enums";
import { db } from "../../../shared/kernel/prisma";
export class PrismaPaymentWebhookEventRepository {
    async create(input) {
        return db().paymentWebhookEvent.create({
            data: {
                provider: input.provider,
                providerEventId: input.providerEventId,
                eventType: input.eventType,
                payload: input.payload,
                ...(input.providerCreatedAt && {
                    providerCreatedAt: new Date(input.providerCreatedAt),
                }),
                status: WebhookStatus.RECEIVED,
            },
            select: { id: true },
        });
    }
    async markProcessing(id) {
        await db().paymentWebhookEvent.update({
            where: { id },
            data: { status: "PROCESSING" },
        });
    }
    async markProcessed(id) {
        await db().paymentWebhookEvent.update({
            where: { id },
            data: { status: "PROCESSED", processedAt: new Date() },
        });
    }
    async markFailed(id, errorMessage) {
        await db().paymentWebhookEvent.update({
            where: { id },
            data: { status: "FAILED", errorMessage },
        });
    }
    async existsByProviderEventId(provider, providerEventId) {
        const row = await db().paymentWebhookEvent.findUnique({
            where: {
                provider_providerEventId: {
                    provider: provider,
                    providerEventId,
                },
            },
        });
        return !!row;
    }
}
//# sourceMappingURL=PrismaPaymentWebhookEventRepository.js.map