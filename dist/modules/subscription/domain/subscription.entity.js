import { ConcurrentActivationError, InvalidDowngradeError, } from "./subscription.errors";
import { v7 as uuidv7 } from "uuid";
export class Subscription {
    props;
    constructor(props) {
        this.props = props;
    }
    static startTrial(input) {
        const now = new Date();
        const trialEndsAt = new Date(now.getTime() + input.trialDays * 24 * 60 * 60 * 1000);
        return new Subscription({
            id: uuidv7(),
            tenantId: input.tenantId,
            planId: input.planId,
            status: "TRIALING",
            startsAt: now,
            endsAt: trialEndsAt,
            trialEndsAt,
            seatsUsed: 0,
            seatsLimit: null,
            updatedAt: now,
        });
    }
    static reconstitute(props) {
        return new Subscription(props);
    }
    /**
     * Lazy expiry — there's no cron sweeping every subscription; instead,
     * every read path calls this first so an expired-but-not-yet-marked
     * subscription is caught the moment anyone looks at it.
     */
    expireIfDue(now) {
        if (this.props.status === "EXPIRED" || this.props.status === "CANCELLED")
            return;
        if (this.props.endsAt && this.props.endsAt < now) {
            this.props.status = "EXPIRED";
            this.props.updatedAt = now;
        }
    }
    isExpired(now) {
        return (this.props.status === "EXPIRED" ||
            (this.props.endsAt !== null && this.props.endsAt < now));
    }
    /**
     * Concurrent-activation guard — activating an already-ACTIVE subscription
     * is refused rather than silently no-op'd, so double-submit from a
     * flaky webhook retry or a double-clicked "upgrade" button surfaces as
     * an error instead of quietly re-running side effects (e.g. re-billing).
     */
    activate(now, newEndsAt) {
        if (this.props.status === "ACTIVE") {
            throw new ConcurrentActivationError(this.props.id);
        }
        this.props.status = "ACTIVE";
        this.props.endsAt = newEndsAt;
        this.props.updatedAt = now;
    }
    /**
     * Downgrade validation — can't drop the seat limit below what's
     * currently in use; the caller has to free up seats first.
     */
    downgrade(newSeatsLimit) {
        if (newSeatsLimit < this.props.seatsUsed) {
            throw new InvalidDowngradeError(this.props.seatsUsed, newSeatsLimit);
        }
        this.props.seatsLimit = newSeatsLimit;
        this.props.updatedAt = new Date();
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get status() {
        return this.props.status;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=subscription.entity.js.map