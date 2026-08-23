export interface PaymentWebhookEventRepository {
    create(input: {
        provider: string;
        providerEventId: string;
        eventType: string;
        payload: unknown;
        providerCreatedAt?: Date;
    }): Promise<{
        id: string;
    }>;
    markProcessing(id: string): Promise<void>;
    markProcessed(id: string): Promise<void>;
    markFailed(id: string, errorMessage: string): Promise<void>;
    existsByProviderEventId(provider: string, providerEventId: string): Promise<boolean>;
}
//# sourceMappingURL=paymentWebhookEvent.repository.d.ts.map