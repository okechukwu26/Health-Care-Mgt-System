import { WebhookStatus } from "../../../generated/prisma/enums";
import { db } from "../../../shared/kernel/prisma";
import { PaymentWebhookEventRepository } from "../domain/paymentWebhookEvent.repository";

export class PrismaPaymentWebhookEventRepository implements PaymentWebhookEventRepository {
  async create(input: {
    provider: string;
    providerEventId: string;
    eventType: string;
    payload: unknown;
    providerCreatedAt?: Date;
  }) {
    return db().paymentWebhookEvent.create({
      data: {
        provider: input.provider as any,
        providerEventId: input.providerEventId,
        eventType: input.eventType,
        payload: input.payload as any,
        ...(input.providerCreatedAt && {
          providerCreatedAt: new Date(input.providerCreatedAt),
        }),
        status: WebhookStatus.RECEIVED,
      },
      select: { id: true },
    });
  }

  async markProcessing(id: string): Promise<void> {
    await db().paymentWebhookEvent.update({
      where: { id },
      data: { status: "PROCESSING" },
    });
  }

  async markProcessed(id: string): Promise<void> {
    await db().paymentWebhookEvent.update({
      where: { id },
      data: { status: "PROCESSED", processedAt: new Date() },
    });
  }

  async markFailed(id: string, errorMessage: string): Promise<void> {
    await db().paymentWebhookEvent.update({
      where: { id },
      data: { status: "FAILED", errorMessage },
    });
  }

  async existsByProviderEventId(
    provider: string,
    providerEventId: string,
  ): Promise<boolean> {
    const row = await db().paymentWebhookEvent.findUnique({
      where: {
        provider_providerEventId: {
          provider: provider as any,
          providerEventId,
        },
      },
    });
    return !!row;
  }
}
