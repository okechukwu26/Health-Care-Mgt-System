import { Currency } from "../../../generated/prisma/enums";
import { InvalidTenantDataError } from "./tenant.errors";
import { v7 as uuidv7 } from "uuid";
export type TenantStatus = "ACTIVE" | "SUSPENDED" | "PENDING" | "CLOSED";
export interface TenantCurrentSubscription {
  id: string;
  planCode: string;
  status: "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELED";
  trialEndsAt: Date | null;
  currentPeriodEndsAt: Date | null;
}
export type TenantUpdateInput = Partial<
  Pick<
    TenantProps,
    | "name"
    | "legalName"
    | "logoUrl"
    | "defaultCurrency"
    | "defaultTimezone"
    | "defaultLocale"
    | "currentSubscriptionId"
  >
>;

export interface TenantProps {
  id: string;
  name: string;
  slug: string;
  status: TenantStatus;
  legalName: string;
  logoUrl: string;
  defaultCurrency: Currency;
  defaultTimezone: string;
  defaultLocale: string;
  createdAt: Date;
  updatedAt: Date;
  currentSubscription: TenantCurrentSubscription | null;
  currentSubscriptionId: string | null;
}

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export class Tenant {
  private constructor(private props: TenantProps) {}

  static create(input: {
    name: string;
    slug: string;
    defaultCurrency?: Currency;
    defaultTimezone?: string;
    defaultLocale?: string;
  }): Tenant {
    if (!input.name.trim()) {
      throw new InvalidTenantDataError("name is required");
    }
    if (!SLUG_PATTERN.test(input.slug)) {
      throw new InvalidTenantDataError(
        'slug must be lowercase, alphanumeric, hyphen-separated (e.g. "st-marys-clinic")',
      );
    }

    const now = new Date();
    return new Tenant({
      id: uuidv7(),
      name: input.name,
      slug: input.slug,
      status: "PENDING",
      defaultCurrency: input.defaultCurrency || "USD",
      defaultTimezone: input.defaultTimezone || "UTC",
      defaultLocale: input.defaultLocale || "en",
      createdAt: now,
      updatedAt: now,
      legalName: "",
      logoUrl: "",
      currentSubscription: null,
      currentSubscriptionId: null,
    });
  }

  static reconstitute(props: TenantProps): Tenant {
    return new Tenant(props);
  }

  // Called once onboarding (first admin user, initial subscription) completes.
  activate(): void {
    this.props.status = "ACTIVE";
    this.props.updatedAt = new Date();
  }

  updateSub(currentSubscriptionId: string): void {
    this.props.currentSubscriptionId = currentSubscriptionId;
  }
  suspend(): void {
    this.props.status = "SUSPENDED";
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }
  get slug(): string {
    return this.props.slug;
  }
  get status(): TenantStatus {
    return this.props.status;
  }
  get name(): string {
    return this.props.name;
  }
  get legalName(): string {
    return this.props.legalName;
  }
  get logoUrl(): string {
    return this.props.logoUrl;
  }
  get currentSubscription(): TenantCurrentSubscription | null {
    return this.props.currentSubscription;
  }
  toProps(): Readonly<TenantProps> {
    return this.props;
  }
  updateProfile(input: TenantUpdateInput): void {
    Object.assign(this.props, input);
    this.props.updatedAt = new Date();
  }
}
