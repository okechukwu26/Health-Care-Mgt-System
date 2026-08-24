import {
  SubscriptionEventType,
  SubscriptionStatus,
} from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";

export interface TenantSubscriptionEventProps {
  id: string;
  subscriptionId: string;
  tenantId: string;
  eventType: SubscriptionEventType;
  fromPlanId: string | null;
  toPlanId: string | null;
  fromPlanPriceId: string | null;
  toPlanPriceId: string | null;
  fromStatus: SubscriptionStatus | null;
  toStatus: SubscriptionStatus | null;
  effectiveAt: Date;
  triggeredBy: string | null;
  reason: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

/** Fields the caller supplies when recording a new event — id/createdAt are generated. */
export type NewTenantSubscriptionEventProps = Omit<
  TenantSubscriptionEventProps,
  "id" | "createdAt" | "effectiveAt"
> & { effectiveAt?: Date };

export class TenantSubscriptionEvent {
  private constructor(private readonly props: TenantSubscriptionEventProps) {}

  static create(
    props: NewTenantSubscriptionEventProps,
  ): TenantSubscriptionEvent {
    return new TenantSubscriptionEvent({
      id: uuidv7(),
      ...props,
      effectiveAt: props.effectiveAt ?? new Date(),
      createdAt: new Date(),
    });
  }

  static fromPersistence(
    props: TenantSubscriptionEventProps,
  ): TenantSubscriptionEvent {
    return new TenantSubscriptionEvent(props);
  }

  get id(): string {
    return this.props.id;
  }

  get subscriptionId(): string {
    return this.props.subscriptionId;
  }

  get tenantId(): string {
    return this.props.tenantId;
  }

  get eventType(): SubscriptionEventType {
    return this.props.eventType;
  }

  get fromPlanId(): string | null {
    return this.props.fromPlanId;
  }

  get toPlanId(): string | null {
    return this.props.toPlanId;
  }

  get fromPlanPriceId(): string | null {
    return this.props.fromPlanPriceId;
  }

  get toPlanPriceId(): string | null {
    return this.props.toPlanPriceId;
  }

  get fromStatus(): SubscriptionStatus | null {
    return this.props.fromStatus;
  }

  get toStatus(): SubscriptionStatus | null {
    return this.props.toStatus;
  }

  get effectiveAt(): Date {
    return this.props.effectiveAt;
  }

  get triggeredBy(): string | null {
    return this.props.triggeredBy;
  }

  get reason(): string | null {
    return this.props.reason;
  }

  get metadata(): Record<string, unknown> | null {
    return this.props.metadata;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  /** Whether this event represents an actual plan change (vs. a pure status transition). */
  isPlanChange(): boolean {
    return this.props.fromPlanId !== this.props.toPlanId;
  }

  toPersistence(): TenantSubscriptionEventProps {
    return { ...this.props };
  }
}
