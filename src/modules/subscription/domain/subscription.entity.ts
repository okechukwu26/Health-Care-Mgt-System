import {
  ConcurrentActivationError,
  InvalidDowngradeError,
} from "./subscription.errors";
import { v7 as uuidv7 } from "uuid";
export type SubscriptionStatus =
  "TRIALING" | "ACTIVE" | "PAST_DUE" | "PAUSED" | "CANCELLED" | "EXPIRED";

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

export class Subscription {
  private constructor(private props: SubscriptionProps) {}

  static startTrial(input: {
    tenantId: string;
    planId: string;
    trialDays: number;
  }): Subscription {
    const now = new Date();
    const trialEndsAt = new Date(
      now.getTime() + input.trialDays * 24 * 60 * 60 * 1000,
    );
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

  static reconstitute(props: SubscriptionProps): Subscription {
    return new Subscription(props);
  }

  /**
   * Lazy expiry — there's no cron sweeping every subscription; instead,
   * every read path calls this first so an expired-but-not-yet-marked
   * subscription is caught the moment anyone looks at it.
   */
  expireIfDue(now: Date): void {
    if (this.props.status === "EXPIRED" || this.props.status === "CANCELLED")
      return;
    if (this.props.endsAt && this.props.endsAt < now) {
      this.props.status = "EXPIRED";
      this.props.updatedAt = now;
    }
  }

  isExpired(now: Date): boolean {
    return (
      this.props.status === "EXPIRED" ||
      (this.props.endsAt !== null && this.props.endsAt < now)
    );
  }

  /**
   * Concurrent-activation guard — activating an already-ACTIVE subscription
   * is refused rather than silently no-op'd, so double-submit from a
   * flaky webhook retry or a double-clicked "upgrade" button surfaces as
   * an error instead of quietly re-running side effects (e.g. re-billing).
   */
  activate(now: Date, newEndsAt: Date | null): void {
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
  downgrade(newSeatsLimit: number): void {
    if (newSeatsLimit < this.props.seatsUsed) {
      throw new InvalidDowngradeError(this.props.seatsUsed, newSeatsLimit);
    }
    this.props.seatsLimit = newSeatsLimit;
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get status(): SubscriptionStatus {
    return this.props.status;
  }
  toProps(): Readonly<SubscriptionProps> {
    return this.props;
  }
}
