import { PaymentRepository } from "../domain/payment.repository";
import { PaymentWebhookEventRepository } from "../domain/paymentWebhookEvent.repository";
import { TenantSubscriptionRepository } from "../../subscription/domain/tenantSubscription.repository";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
export declare class ProcessWebhookEventUsecase {
    private paymentRepo;
    private webhookEventRepo;
    private subscriptionRepo;
    private tenantRepo;
    constructor(paymentRepo: PaymentRepository, webhookEventRepo: PaymentWebhookEventRepository, subscriptionRepo: TenantSubscriptionRepository, tenantRepo: TenantRepository);
    execute(webhookEventId: string): Promise<void>;
    private handleSuccess;
    private handleFailure;
    private normalize;
}
//# sourceMappingURL=processWebhookEvent.usecase.d.ts.map