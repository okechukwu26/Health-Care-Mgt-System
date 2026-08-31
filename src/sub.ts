import { db } from "./shared/kernel/prisma";
import {
  PlanTier,
  LimitKey,
  FeatureKey,
  BillingInterval,
  Currency,
} from "./generated/prisma/enums";

interface PlanSeedDef {
  tier: PlanTier;
  name: string;
  description: string;
  sortOrder: number;
  prices: {
    interval: BillingInterval;
    currency: Currency;
    amount: number | null; // minor units (kobo, cents, etc.). null = no self-serve price (Enterprise)
  }[];
  limits: Partial<Record<LimitKey, number | null>>; // null = unlimited
  features: Partial<Record<FeatureKey, boolean>>;
}

const PLAN_DEFS: PlanSeedDef[] = [
  {
    tier: PlanTier.BASIC,
    name: "Basic",
    description:
      "Get started with core patient care. Ideal for small clinics or single-doctor practices digitizing their records for the first time.",
    sortOrder: 1,
    prices: [
      {
        interval: BillingInterval.MONTH,
        currency: Currency.NGN,
        amount: 1_500_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.NGN,
        amount: 15_000_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.USD,
        amount: 1_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.USD,
        amount: 19_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.GBP,
        amount: 1_500,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.GBP,
        amount: 15_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.EUR,
        amount: 1_800,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.EUR,
        amount: 18_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.CAD,
        amount: 2_500,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.CAD,
        amount: 25_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.AUD,
        amount: 2_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.AUD,
        amount: 29_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.ZAR,
        amount: 35_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.ZAR,
        amount: 350_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.GHS,
        amount: 25_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.GHS,
        amount: 250_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.KES,
        amount: 250_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.KES,
        amount: 2_500_000,
      },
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
      [FeatureKey.MULTI_LOCATION]: true,
      [FeatureKey.ADVANCED_REPORTS]: false,
      [FeatureKey.API_ACCESS]: false,
      [FeatureKey.PRIORITY_SUPPORT]: false,
      [FeatureKey.CUSTOM_BRANDING]: false,
      [FeatureKey.INVENTORY_MANAGEMENT]: true,
      [FeatureKey.LABORATORY]: false,
      [FeatureKey.RADIOLOGY]: false,
    },
  },
  {
    tier: PlanTier.PROFESSIONAL,
    name: "Professional",
    description:
      "Run a growing clinic with confidence. Built for clinics with multiple departments actively managing patient flow, billing, and staff scheduling.",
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
      {
        interval: BillingInterval.MONTH,
        currency: Currency.USD,
        amount: 4_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.USD,
        amount: 49_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.GBP,
        amount: 3_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.GBP,
        amount: 39_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.EUR,
        amount: 4_500,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.EUR,
        amount: 45_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.CAD,
        amount: 6_500,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.CAD,
        amount: 65_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.AUD,
        amount: 7_500,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.AUD,
        amount: 75_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.ZAR,
        amount: 90_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.ZAR,
        amount: 900_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.GHS,
        amount: 65_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.GHS,
        amount: 650_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.KES,
        amount: 650_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.KES,
        amount: 6_500_000,
      },
    ],
    limits: {
      [LimitKey.MAX_STAFF]: 25,
      [LimitKey.MAX_LOCATIONS]: 3,
      [LimitKey.MAX_DEPARTMENTS]: 10,
      [LimitKey.MAX_PATIENTS]: 5000,
      [LimitKey.MAX_APPOINTMENTS_PER_MONTH]: 3000,
      [LimitKey.MAX_STORAGE_GB]: 20,
      [LimitKey.MAX_API_REQUESTS_PER_MONTH]: 10000,
      [LimitKey.MAX_EMAILS_PER_MONTH]: 2000,
      [LimitKey.MAX_SMS_PER_MONTH]: 1000,
    },
    features: {
      [FeatureKey.APPOINTMENTS]: true,
      [FeatureKey.QUEUE_MANAGEMENT]: true,
      [FeatureKey.EMR]: true,
      [FeatureKey.BILLING]: true,
      [FeatureKey.MULTI_LOCATION]: true,
      [FeatureKey.ADVANCED_REPORTS]: true,
      [FeatureKey.API_ACCESS]: false,
      [FeatureKey.PRIORITY_SUPPORT]: false,
      [FeatureKey.CUSTOM_BRANDING]: false,
      [FeatureKey.INVENTORY_MANAGEMENT]: true,
      [FeatureKey.LABORATORY]: true,
      [FeatureKey.RADIOLOGY]: true,
    },
  },
  {
    tier: PlanTier.STANDARD,
    name: "Standard",
    description:
      "Scale across multiple facilities. Designed for hospitals and multi-branch operations that need advanced reporting and API integration.",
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
      {
        interval: BillingInterval.MONTH,
        currency: Currency.USD,
        amount: 9_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.USD,
        amount: 99_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.GBP,
        amount: 7_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.GBP,
        amount: 79_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.EUR,
        amount: 8_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.EUR,
        amount: 89_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.CAD,
        amount: 13_500,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.CAD,
        amount: 135_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.AUD,
        amount: 14_900,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.AUD,
        amount: 149_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.ZAR,
        amount: 180_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.ZAR,
        amount: 1_800_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.GHS,
        amount: 130_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.GHS,
        amount: 1_300_000,
      },
      {
        interval: BillingInterval.MONTH,
        currency: Currency.KES,
        amount: 1_300_000,
      },
      {
        interval: BillingInterval.YEAR,
        currency: Currency.KES,
        amount: 13_000_000,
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
      [FeatureKey.INVENTORY_MANAGEMENT]: true,
      [FeatureKey.LABORATORY]: true,
      [FeatureKey.RADIOLOGY]: true,
    },
  },
  {
    tier: PlanTier.ENTERPRISE,
    name: "Enterprise",
    description:
      "Unlimited scale with dedicated support. For large hospital networks and health systems with custom requirements — pricing is negotiated directly with our sales team.",
    sortOrder: 4,
    prices: [], // custom / negotiated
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
      [FeatureKey.INVENTORY_MANAGEMENT]: true,
      [FeatureKey.LABORATORY]: true,
      [FeatureKey.RADIOLOGY]: true,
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
      } else {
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

    // Limits
    for (const [key, value] of Object.entries(def.limits)) {
      await db().planLimit.upsert({
        where: { planId_key: { planId: plan.id, key: key as LimitKey } },
        create: {
          planId: plan.id,
          key: key as LimitKey,
          value: value as number | null,
        },
        update: { value: value as number | null },
      });
    }

    // Features
    for (const [key, enabled] of Object.entries(def.features)) {
      await db().planFeature.upsert({
        where: { planId_key: { planId: plan.id, key: key as FeatureKey } },
        create: {
          planId: plan.id,
          key: key as FeatureKey,
          enabled: enabled as boolean,
        },
        update: { enabled: enabled as boolean },
      });
    }
  }

  console.log("Plan seeding complete.");
}
