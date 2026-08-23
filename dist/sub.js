import { db } from "./shared/kernel/prisma";
import { PlanTier, LimitKey, FeatureKey, BillingInterval, Currency, } from "./generated/prisma/enums";
const PLAN_DEFS = [
    {
        tier: PlanTier.BASIC,
        name: "Basic",
        description: "Get started with core patient care. Ideal for small clinics or single-doctor practices digitizing their records for the first time.",
        sortOrder: 1,
        prices: [
            {
                interval: BillingInterval.MONTH,
                currency: Currency.NGN,
                amount: 1_500_000,
            }, // ₦15,000
            {
                interval: BillingInterval.YEAR,
                currency: Currency.NGN,
                amount: 15_000_000,
            }, // ₦150,000 (2 months free)
        ],
        limits: {
            [LimitKey.MAX_STAFF]: 5,
            [LimitKey.MAX_LOCATIONS]: 1,
            [LimitKey.MAX_DEPARTMENTS]: 3,
            [LimitKey.MAX_PATIENTS]: 500,
            [LimitKey.MAX_APPOINTMENTS_PER_MONTH]: 300,
            [LimitKey.MAX_STORAGE_GB]: 2,
            [LimitKey.MAX_API_REQUESTS_PER_MONTH]: 0,
            [LimitKey.MAX_EMAILS_PER_MONTH]: 200,
            [LimitKey.MAX_SMS_PER_MONTH]: 100,
        },
        features: {
            [FeatureKey.APPOINTMENTS]: true,
            [FeatureKey.QUEUE_MANAGEMENT]: true,
            [FeatureKey.EMR]: true,
            [FeatureKey.BILLING]: false,
            [FeatureKey.MULTI_LOCATION]: false,
            [FeatureKey.ADVANCED_REPORTS]: false,
            [FeatureKey.API_ACCESS]: false,
            [FeatureKey.PRIORITY_SUPPORT]: false,
            [FeatureKey.CUSTOM_BRANDING]: false,
        },
    },
    {
        tier: PlanTier.PROFESSIONAL,
        name: "Professional",
        description: "Run a growing clinic with confidence. Built for clinics with multiple departments actively managing patient flow, billing, and staff scheduling.",
        sortOrder: 2,
        prices: [
            {
                interval: BillingInterval.MONTH,
                currency: Currency.NGN,
                amount: 4_500_000,
            },
            {
                interval: BillingInterval.YEAR,
                currency: Currency.NGN,
                amount: 45_000_000,
            },
        ],
        limits: {
            [LimitKey.MAX_STAFF]: 25,
            [LimitKey.MAX_LOCATIONS]: 3,
            [LimitKey.MAX_DEPARTMENTS]: 10,
            [LimitKey.MAX_PATIENTS]: 5000,
            [LimitKey.MAX_APPOINTMENTS_PER_MONTH]: 3000,
            [LimitKey.MAX_STORAGE_GB]: 20,
            [LimitKey.MAX_API_REQUESTS_PER_MONTH]: 0,
            [LimitKey.MAX_EMAILS_PER_MONTH]: 2000,
            [LimitKey.MAX_SMS_PER_MONTH]: 1000,
        },
        features: {
            [FeatureKey.APPOINTMENTS]: true,
            [FeatureKey.QUEUE_MANAGEMENT]: true,
            [FeatureKey.EMR]: true,
            [FeatureKey.BILLING]: true,
            [FeatureKey.MULTI_LOCATION]: true,
            [FeatureKey.ADVANCED_REPORTS]: false,
            [FeatureKey.API_ACCESS]: false,
            [FeatureKey.PRIORITY_SUPPORT]: false,
            [FeatureKey.CUSTOM_BRANDING]: false,
        },
    },
    {
        tier: PlanTier.STANDARD,
        name: "Standard",
        description: "Scale across multiple facilities. Designed for hospitals and multi-branch operations that need advanced reporting and API integration.",
        sortOrder: 3,
        prices: [
            {
                interval: BillingInterval.MONTH,
                currency: Currency.NGN,
                amount: 9_000_000,
            },
            {
                interval: BillingInterval.YEAR,
                currency: Currency.NGN,
                amount: 90_000_000,
            },
        ],
        limits: {
            [LimitKey.MAX_STAFF]: 100,
            [LimitKey.MAX_LOCATIONS]: 10,
            [LimitKey.MAX_DEPARTMENTS]: 50,
            [LimitKey.MAX_PATIENTS]: 50000,
            [LimitKey.MAX_APPOINTMENTS_PER_MONTH]: 30000,
            [LimitKey.MAX_STORAGE_GB]: 200,
            [LimitKey.MAX_API_REQUESTS_PER_MONTH]: 100000,
            [LimitKey.MAX_EMAILS_PER_MONTH]: 20000,
            [LimitKey.MAX_SMS_PER_MONTH]: 10000,
        },
        features: {
            [FeatureKey.APPOINTMENTS]: true,
            [FeatureKey.QUEUE_MANAGEMENT]: true,
            [FeatureKey.EMR]: true,
            [FeatureKey.BILLING]: true,
            [FeatureKey.MULTI_LOCATION]: true,
            [FeatureKey.ADVANCED_REPORTS]: true,
            [FeatureKey.API_ACCESS]: true,
            [FeatureKey.PRIORITY_SUPPORT]: false,
            [FeatureKey.CUSTOM_BRANDING]: false,
        },
    },
    {
        tier: PlanTier.ENTERPRISE,
        name: "Enterprise",
        description: "Unlimited scale with dedicated support. For large hospital networks and health systems with custom requirements — pricing is negotiated directly with our sales team.",
        sortOrder: 4,
        prices: [], // no self-serve price — activated manually, see note below
        limits: {
            [LimitKey.MAX_STAFF]: null,
            [LimitKey.MAX_LOCATIONS]: null,
            [LimitKey.MAX_DEPARTMENTS]: null,
            [LimitKey.MAX_PATIENTS]: null,
            [LimitKey.MAX_APPOINTMENTS_PER_MONTH]: null,
            [LimitKey.MAX_STORAGE_GB]: null,
            [LimitKey.MAX_API_REQUESTS_PER_MONTH]: null,
            [LimitKey.MAX_EMAILS_PER_MONTH]: null,
            [LimitKey.MAX_SMS_PER_MONTH]: null,
        },
        features: {
            [FeatureKey.APPOINTMENTS]: true,
            [FeatureKey.QUEUE_MANAGEMENT]: true,
            [FeatureKey.EMR]: true,
            [FeatureKey.BILLING]: true,
            [FeatureKey.MULTI_LOCATION]: true,
            [FeatureKey.ADVANCED_REPORTS]: true,
            [FeatureKey.API_ACCESS]: true,
            [FeatureKey.PRIORITY_SUPPORT]: true,
            [FeatureKey.CUSTOM_BRANDING]: true,
        },
    },
];
export async function seedPlans() {
    for (const def of PLAN_DEFS) {
        const plan = await db().subscriptionPlan.upsert({
            where: { tier: def.tier },
            create: {
                tier: def.tier,
                name: def.name,
                description: def.description,
                sortOrder: def.sortOrder,
            },
            update: {
                name: def.name,
                description: def.description,
                sortOrder: def.sortOrder,
            },
        });
        console.log(`Plan: ${plan.name} (${plan.tier})`);
        // Prices
        for (const priceDef of def.prices) {
            const existing = await db().planPrice.findFirst({
                where: {
                    planId: plan.id,
                    interval: priceDef.interval,
                    currency: priceDef.currency,
                },
            });
            if (existing) {
                await db().planPrice.update({
                    where: { id: existing.id },
                    data: { amount: priceDef.amount ?? 0 },
                });
            }
            else {
                await db().planPrice.create({
                    data: {
                        planId: plan.id,
                        interval: priceDef.interval,
                        currency: priceDef.currency,
                        amount: priceDef.amount ?? 0,
                    },
                });
            }
        }
        // Limits — value stays null for unlimited, matching schema convention
        for (const [key, value] of Object.entries(def.limits)) {
            await db().planLimit.upsert({
                where: { planId_key: { planId: plan.id, key: key } },
                create: {
                    planId: plan.id,
                    key: key,
                    value: value,
                },
                update: { value: value },
            });
        }
        // Features
        for (const [key, enabled] of Object.entries(def.features)) {
            await db().planFeature.upsert({
                where: { planId_key: { planId: plan.id, key: key } },
                create: {
                    planId: plan.id,
                    key: key,
                    enabled: enabled,
                },
                update: { enabled: enabled },
            });
        }
    }
    console.log("Plan seeding complete.");
}
//# sourceMappingURL=sub.js.map