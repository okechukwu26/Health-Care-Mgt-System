import { PaymentRepository } from "../domain/payment.repository";
import { TenantSubscriptionRepository } from "../../subscription/domain/tenantSubscription.repository";
export declare class RenewSubscriptionsUsecase {
    private paymentRepo;
    private subscriptionRepo;
    constructor(paymentRepo: PaymentRepository, subscriptionRepo: TenantSubscriptionRepository);
    execute(lookaheadHours?: number): Promise<void>;
    private buildRenewalKey;
    private recordRenewalFailure;
}
//# sourceMappingURL=renewSubscriptions.usecase.d.ts.map