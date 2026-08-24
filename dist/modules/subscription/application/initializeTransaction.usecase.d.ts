import { PaymentRepository } from "../../payment/domain/payment.repository";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";
import { PaymentProvider } from "../../../generated/prisma/enums";
import { ITenantSubscriptionEventRepository } from "../domain/tenantSubscriptionEvent.repository";
export declare class InitializeTransactionUsecase {
    private paymentRepo;
    private subscriptionRepo;
    private subscriptionEventRepo;
    constructor(paymentRepo: PaymentRepository, subscriptionRepo: TenantSubscriptionRepository, subscriptionEventRepo: ITenantSubscriptionEventRepository);
    execute(input: {
        tenantId: string;
        planId: string;
        membershipId: string;
        planPriceId: string;
        provider: PaymentProvider;
        email: string;
        callbackUrl?: string;
        convertNow?: boolean;
    }): Promise<{
        authorizationUrl: null;
        internalRef: null;
        subscriptionId: string;
        changeType: string;
        message: string;
    } | {
        message?: never;
        authorizationUrl: string;
        internalRef: string;
        subscriptionId: string;
        changeType: import("../../../generated/prisma/enums").PendingChangeType | null;
    }>;
}
//# sourceMappingURL=initializeTransaction.usecase.d.ts.map