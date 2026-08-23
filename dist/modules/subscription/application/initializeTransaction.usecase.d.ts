import { PaymentRepository } from "../../payment/domain/payment.repository";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";
import { PaymentProvider } from "../../../generated/prisma/enums";
export declare class InitializeTransactionUsecase {
    private paymentRepo;
    private subscriptionRepo;
    constructor(paymentRepo: PaymentRepository, subscriptionRepo: TenantSubscriptionRepository);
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