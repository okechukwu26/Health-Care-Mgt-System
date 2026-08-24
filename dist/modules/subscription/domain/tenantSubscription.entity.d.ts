import { PaymentProvider, PendingChangeType, SubscriptionStatus } from "../../../generated/prisma/enums";
import { PlanPrice, SubscriptionPlan } from "../../../generated/prisma/client";
export interface TenantSubscriptionProps {
    id: string;
    tenantId: string;
    planId: string;
    planPriceId: string;
    status: SubscriptionStatus;
    startedAt: Date | null;
    trialEndsAt: Date | null;
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
    cancelAtPeriodEnd: boolean;
    cancelAt: Date | null;
    canceledAt: Date | null;
    deactivatedAt: Date | null;
    endedAt: Date | null;
    failedPaymentCount: number;
    renewalAttempts: number;
    nextRenewalAttemptAt: Date | null;
    gracePeriodEndsAt: Date | null;
    paymentProvider: PaymentProvider;
    createdAt: Date;
    updatedAt: Date;
    pendingChangeType: PendingChangeType | null;
    pendingPlanId: string | null;
    pendingPlanPriceId: string | null;
    pendingEffectiveAt: Date | null;
    plan: SubscriptionPlan | null;
    planPrice: PlanPrice | null;
}
export declare class TenantSubscription {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        planId: string;
        planPriceId: string;
        paymentProvider: PaymentProvider;
    }): TenantSubscription;
    static reconstitute(props: TenantSubscriptionProps): TenantSubscription;
    get id(): string;
    get tenantId(): string;
    get planId(): string;
    get planPriceId(): string;
    get status(): SubscriptionStatus;
    get paymentProvider(): PaymentProvider;
    get failedPaymentCount(): number;
    get renewalAttempts(): number;
    get nextRenewalAttemptAt(): Date | null;
    get gracePeriodEndsAt(): Date | null;
    get cancelAtPeriodEnd(): boolean;
    changeTrialPlan(input: {
        planId: string;
        planPriceId: string;
    }): void;
    isCurrentlyEntitled(): boolean;
    /**
     * Whether this subscription is still allowed access despite being
     * behind on payment — i.e. inside the PAST_DUE grace window.
     */
    isInGracePeriod(): boolean;
    stageRenewal(): void;
    stageUpgrade(input: {
        planId: string;
        planPriceId: string;
    }): void;
    stageDowngrade(input: {
        planId: string;
        planPriceId: string;
    }): void;
    /**
     * Reserves the next attempt number for this billing cycle, for use in
     * a Payment's renewalKey (e.g. `renewal:<periodEnd>:attempt-N`). Called
     * right before dispatching a charge — increments regardless of whether
     * that charge ends up succeeding or failing, so the key is always unique
     * per real attempt.
     */
    reserveNextRenewalAttempt(): number;
    confirmPendingChange(newPeriodEnd: Date): void;
    applyDeferredDowngrade(): void;
    activateTrial(trialEndsAt: Date): void;
    markActive(currentPeriodEnd: Date): void;
    /**
     * Moves the subscription into dunning after a failed renewal charge.
     * Grace period is anchored on the FIRST failure only — later retries
     * extend nextRenewalAttemptAt but never push gracePeriodEndsAt out
     * further, so the tenant always knows access ends N days from the
     * first miss, not N days from the latest retry.
     */
    markPastDue(input: {
        nextRenewalAttemptAt: Date;
        gracePeriodDays?: number;
    }): void;
    /**
     * Terminal state after exhausting renewal attempts. Access ends here,
     * same as explicit cancellation — this is not a soft state.
     */
    deactivate(): void;
    /**
     * @deprecated kept for the webhook-confirmation path; delegates to
     * markPastDue/deactivate so both call sites share one threshold rule.
     * Prefer calling markPastDue/deactivate directly from new code once the
     * renewal job owns nextRenewalAttemptAt scheduling.
     */
    recordFailedPayment(): {
        deactivated: boolean;
    };
    private clearDunningState;
    scheduleCancelAtPeriodEnd(): void;
    cancelImmediately(): void;
    changePlan(input: {
        planId: string;
        planPriceId: string;
    }): void;
    toProps(): Readonly<TenantSubscriptionProps>;
}
//# sourceMappingURL=tenantSubscription.entity.d.ts.map