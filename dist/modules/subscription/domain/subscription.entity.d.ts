export type SubscriptionStatus = "TRIALING" | "ACTIVE" | "PAST_DUE" | "PAUSED" | "CANCELLED" | "EXPIRED";
export interface SubscriptionProps {
    id: string;
    tenantId: string;
    planId: string;
    status: SubscriptionStatus;
    startsAt: Date;
    endsAt: Date | null;
    trialEndsAt: Date | null;
    seatsUsed: number;
    seatsLimit: number | null;
    updatedAt: Date;
}
export declare class Subscription {
    private props;
    private constructor();
    static startTrial(input: {
        tenantId: string;
        planId: string;
        trialDays: number;
    }): Subscription;
    static reconstitute(props: SubscriptionProps): Subscription;
    /**
     * Lazy expiry — there's no cron sweeping every subscription; instead,
     * every read path calls this first so an expired-but-not-yet-marked
     * subscription is caught the moment anyone looks at it.
     */
    expireIfDue(now: Date): void;
    isExpired(now: Date): boolean;
    /**
     * Concurrent-activation guard — activating an already-ACTIVE subscription
     * is refused rather than silently no-op'd, so double-submit from a
     * flaky webhook retry or a double-clicked "upgrade" button surfaces as
     * an error instead of quietly re-running side effects (e.g. re-billing).
     */
    activate(now: Date, newEndsAt: Date | null): void;
    /**
     * Downgrade validation — can't drop the seat limit below what's
     * currently in use; the caller has to free up seats first.
     */
    downgrade(newSeatsLimit: number): void;
    get id(): string;
    get tenantId(): string;
    get status(): SubscriptionStatus;
    toProps(): Readonly<SubscriptionProps>;
}
//# sourceMappingURL=subscription.entity.d.ts.map