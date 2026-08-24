import { v7 as uuidv7 } from "uuid";
import { CannotDowngradeDuringTrialError, CannotUpgradeDuringTrialError, SubscriptionAlreadyCanceledError, SubscriptionNotInTrialError, } from "./subscription.errors";
import { PendingChangeType, } from "../../../generated/prisma/enums";
const MAX_FAILED_PAYMENTS = 3;
const GRACE_PERIOD_MS = 3 * 24 * 60 * 60 * 1000; // 3 days
export class TenantSubscription {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new TenantSubscription({
            id: uuidv7(),
            tenantId: input.tenantId,
            planId: input.planId,
            planPriceId: input.planPriceId,
            status: "TRIALING",
            startedAt: null,
            trialEndsAt: null,
            currentPeriodStart: null,
            currentPeriodEnd: null,
            cancelAtPeriodEnd: false,
            cancelAt: null,
            canceledAt: null,
            deactivatedAt: null,
            endedAt: null,
            failedPaymentCount: 0,
            renewalAttempts: 0,
            nextRenewalAttemptAt: null,
            gracePeriodEndsAt: null,
            paymentProvider: input.paymentProvider,
            createdAt: now,
            updatedAt: now,
            pendingChangeType: PendingChangeType.NONE,
            pendingEffectiveAt: null,
            pendingPlanId: null,
            pendingPlanPriceId: null,
            planPrice: null,
            plan: null,
        });
    }
    static reconstitute(props) {
        return new TenantSubscription(props);
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get planId() {
        return this.props.planId;
    }
    get planPriceId() {
        return this.props.planPriceId;
    }
    get status() {
        return this.props.status;
    }
    get paymentProvider() {
        return this.props.paymentProvider;
    }
    get failedPaymentCount() {
        return this.props.failedPaymentCount;
    }
    get renewalAttempts() {
        return this.props.renewalAttempts;
    }
    get nextRenewalAttemptAt() {
        return this.props.nextRenewalAttemptAt;
    }
    get gracePeriodEndsAt() {
        return this.props.gracePeriodEndsAt;
    }
    get cancelAtPeriodEnd() {
        return this.props.cancelAtPeriodEnd;
    }
    changeTrialPlan(input) {
        if (this.props.status !== "TRIALING") {
            throw new SubscriptionNotInTrialError();
        }
        this.props.planId = input.planId;
        this.props.planPriceId = input.planPriceId;
        this.props.updatedAt = new Date();
    }
    isCurrentlyEntitled() {
        if (this.props.status !== "ACTIVE" && this.props.status !== "TRIALING")
            return false;
        if (!this.props.currentPeriodEnd)
            return false;
        return this.props.currentPeriodEnd.getTime() > Date.now();
    }
    /**
     * Whether this subscription is still allowed access despite being
     * behind on payment — i.e. inside the PAST_DUE grace window.
     */
    isInGracePeriod() {
        if (this.props.status !== "PAST_DUE")
            return false;
        if (!this.props.gracePeriodEndsAt)
            return false;
        return this.props.gracePeriodEndsAt.getTime() > Date.now();
    }
    stageRenewal() {
        this.props.pendingChangeType = "RENEWAL";
        this.props.pendingPlanId = this.props.planId;
        this.props.pendingPlanPriceId = this.props.planPriceId;
        this.props.pendingEffectiveAt = null; // renewal applies immediately on payment success
        this.props.updatedAt = new Date();
    }
    stageUpgrade(input) {
        if (this.props.status === "TRIALING") {
            throw new CannotUpgradeDuringTrialError();
        }
        this.props.pendingChangeType = "UPGRADE";
        this.props.pendingPlanId = input.planId;
        this.props.pendingPlanPriceId = input.planPriceId;
        this.props.pendingEffectiveAt = null;
        this.props.updatedAt = new Date();
    }
    stageDowngrade(input) {
        if (this.props.status === "TRIALING") {
            throw new CannotDowngradeDuringTrialError();
        }
        this.props.pendingChangeType = "DOWNGRADE";
        this.props.pendingPlanId = input.planId;
        this.props.pendingPlanPriceId = input.planPriceId;
        this.props.pendingEffectiveAt = this.props.currentPeriodEnd;
        this.props.updatedAt = new Date();
    }
    /**
     * Reserves the next attempt number for this billing cycle, for use in
     * a Payment's renewalKey (e.g. `renewal:<periodEnd>:attempt-N`). Called
     * right before dispatching a charge — increments regardless of whether
     * that charge ends up succeeding or failing, so the key is always unique
     * per real attempt.
     */
    reserveNextRenewalAttempt() {
        this.props.renewalAttempts += 1;
        this.props.updatedAt = new Date();
        return this.props.renewalAttempts;
    }
    confirmPendingChange(newPeriodEnd) {
        const changeType = this.props.pendingChangeType; // capture before any mutation
        if (changeType === "UPGRADE" || changeType === "RENEWAL") {
            if (this.props.pendingPlanId)
                this.props.planId = this.props.pendingPlanId;
            if (this.props.pendingPlanPriceId)
                this.props.planPriceId = this.props.pendingPlanPriceId;
            this.props.currentPeriodStart = new Date();
            this.props.currentPeriodEnd = newPeriodEnd;
        }
        // DOWNGRADE: plan swap deliberately NOT applied here — stays pending
        // until pendingEffectiveAt via a separate scheduled job.
        this.props.status = "ACTIVE";
        this.clearDunningState(); // successful charge — wipe failure/grace/attempt state
        this.props.pendingChangeType = "NONE";
        if (changeType !== "DOWNGRADE") {
            this.props.pendingPlanId = null;
            this.props.pendingPlanPriceId = null;
        }
        this.props.updatedAt = new Date();
    }
    applyDeferredDowngrade() {
        if (this.props.pendingChangeType !== "DOWNGRADE")
            return;
        if (!this.props.pendingPlanId || !this.props.pendingPlanPriceId)
            return;
        this.props.planId = this.props.pendingPlanId;
        this.props.planPriceId = this.props.pendingPlanPriceId;
        this.props.pendingChangeType = "NONE";
        this.props.pendingPlanId = null;
        this.props.pendingPlanPriceId = null;
        this.props.pendingEffectiveAt = null;
        this.props.updatedAt = new Date();
    }
    activateTrial(trialEndsAt) {
        this.props.status = "TRIALING";
        this.props.startedAt = new Date();
        this.props.trialEndsAt = trialEndsAt;
        this.props.updatedAt = new Date();
    }
    markActive(currentPeriodEnd) {
        this.props.status = "ACTIVE";
        this.props.currentPeriodStart = new Date();
        this.props.currentPeriodEnd = currentPeriodEnd;
        this.clearDunningState(); // a successful charge resets dunning entirely
        this.props.updatedAt = new Date();
    }
    /**
     * Moves the subscription into dunning after a failed renewal charge.
     * Grace period is anchored on the FIRST failure only — later retries
     * extend nextRenewalAttemptAt but never push gracePeriodEndsAt out
     * further, so the tenant always knows access ends N days from the
     * first miss, not N days from the latest retry.
     */
    markPastDue(input) {
        this.props.failedPaymentCount += 1;
        this.props.status = "PAST_DUE";
        this.props.nextRenewalAttemptAt = input.nextRenewalAttemptAt;
        if (!this.props.gracePeriodEndsAt) {
            const days = input.gracePeriodDays ?? 3;
            this.props.gracePeriodEndsAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
        }
        this.props.updatedAt = new Date();
    }
    /**
     * Terminal state after exhausting renewal attempts. Access ends here,
     * same as explicit cancellation — this is not a soft state.
     */
    deactivate() {
        this.props.status = "DEACTIVATED";
        this.props.deactivatedAt = new Date();
        this.props.endedAt = new Date();
        this.props.nextRenewalAttemptAt = null;
        this.props.updatedAt = new Date();
    }
    /**
     * @deprecated kept for the webhook-confirmation path; delegates to
     * markPastDue/deactivate so both call sites share one threshold rule.
     * Prefer calling markPastDue/deactivate directly from new code once the
     * renewal job owns nextRenewalAttemptAt scheduling.
     */
    recordFailedPayment() {
        if (this.props.failedPaymentCount + 1 >= MAX_FAILED_PAYMENTS) {
            this.deactivate();
            return { deactivated: true };
        }
        this.markPastDue({
            nextRenewalAttemptAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        });
        return { deactivated: false };
    }
    clearDunningState() {
        this.props.failedPaymentCount = 0;
        this.props.renewalAttempts = 0;
        this.props.nextRenewalAttemptAt = null;
        this.props.gracePeriodEndsAt = null;
    }
    scheduleCancelAtPeriodEnd() {
        if (this.props.status === "CANCELED")
            throw new SubscriptionAlreadyCanceledError();
        this.props.cancelAtPeriodEnd = true;
        this.props.cancelAt = this.props.currentPeriodEnd;
        this.props.updatedAt = new Date();
    }
    cancelImmediately() {
        if (this.props.status === "CANCELED")
            throw new SubscriptionAlreadyCanceledError();
        this.props.status = "CANCELED";
        this.props.canceledAt = new Date();
        this.props.endedAt = new Date();
        this.props.updatedAt = new Date();
    }
    changePlan(input) {
        this.props.planId = input.planId;
        this.props.planPriceId = input.planPriceId;
        this.props.updatedAt = new Date();
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=tenantSubscription.entity.js.map