import { Currency } from "../../../generated/prisma/enums";
export type TenantStatus = "ACTIVE" | "SUSPENDED" | "PENDING" | "CLOSED";
export interface TenantCurrentSubscription {
    id: string;
    planCode: string;
    status: "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELED";
    trialEndsAt: Date | null;
    currentPeriodEndsAt: Date | null;
}
export type TenantUpdateInput = Partial<Pick<TenantProps, "name" | "legalName" | "logoUrl" | "defaultCurrency" | "defaultTimezone" | "defaultLocale" | "currentSubscriptionId">>;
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
export declare class Tenant {
    private props;
    private constructor();
    static create(input: {
        name: string;
        slug: string;
    }): Tenant;
    static reconstitute(props: TenantProps): Tenant;
    activate(): void;
    updateSub(currentSubscriptionId: string): void;
    suspend(): void;
    get id(): string;
    get slug(): string;
    get status(): TenantStatus;
    get name(): string;
    get legalName(): string;
    get logoUrl(): string;
    get currentSubscription(): TenantCurrentSubscription | null;
    toProps(): Readonly<TenantProps>;
    updateProfile(input: TenantUpdateInput): void;
}
//# sourceMappingURL=tenant.entity.d.ts.map