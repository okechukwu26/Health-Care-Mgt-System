import { Router, Request, Response, NextFunction } from "express";
import { successHandler } from "../../shared/middleware/successHandler";
import {
  BillingInterval,
  Currency,
  FeatureKey,
  LimitKey,
  PlanTier,
} from "../../generated/prisma/enums";
import { GetSubscriptionUsecase } from "./application/getSubscriptionPlan.usecase";
import { subscriptionRepo } from "../repo";

const router = Router();
const getSubscriptionPlan = new GetSubscriptionUsecase(subscriptionRepo);

// Standard default fallback definitions covering all supported global currencies
const DEFAULT_PLANS = [
  {
    id: "plan-basic",
    tier: PlanTier.BASIC,
    name: "Basic",
    description:
      "Get started with core patient care. Ideal for small clinics or single-doctor practices digitizing their records for the first time.",
    sortOrder: 1,
    isActive: true,
    prices: [
      {
        id: "price-basic-month-ngn",
        interval: BillingInterval.MONTH,
        currency: Currency.NGN,
        amount: 1500000,
        isActive: true,
      },
      {
        id: "price-basic-year-ngn",
        interval: BillingInterval.YEAR,
        currency: Currency.NGN,
        amount: 15000000,
        isActive: true,
      },
      {
        id: "price-basic-month-usd",
        interval: BillingInterval.MONTH,
        currency: Currency.USD,
        amount: 1900,
        isActive: true,
      },
      {
        id: "price-basic-year-usd",
        interval: BillingInterval.YEAR,
        currency: Currency.USD,
        amount: 19000,
        isActive: true,
      },
      {
        id: "price-basic-month-gbp",
        interval: BillingInterval.MONTH,
        currency: Currency.GBP,
        amount: 1500,
        isActive: true,
      },
      {
        id: "price-basic-year-gbp",
        interval: BillingInterval.YEAR,
        currency: Currency.GBP,
        amount: 15000,
        isActive: true,
      },
      {
        id: "price-basic-month-eur",
        interval: BillingInterval.MONTH,
        currency: Currency.EUR,
        amount: 1800,
        isActive: true,
      },
      {
        id: "price-basic-year-eur",
        interval: BillingInterval.YEAR,
        currency: Currency.EUR,
        amount: 18000,
        isActive: true,
      },
      {
        id: "price-basic-month-cad",
        interval: BillingInterval.MONTH,
        currency: Currency.CAD,
        amount: 2500,
        isActive: true,
      },
      {
        id: "price-basic-year-cad",
        interval: BillingInterval.YEAR,
        currency: Currency.CAD,
        amount: 25000,
        isActive: true,
      },
      {
        id: "price-basic-month-aud",
        interval: BillingInterval.MONTH,
        currency: Currency.AUD,
        amount: 2900,
        isActive: true,
      },
      {
        id: "price-basic-year-aud",
        interval: BillingInterval.YEAR,
        currency: Currency.AUD,
        amount: 29000,
        isActive: true,
      },
      {
        id: "price-basic-month-zar",
        interval: BillingInterval.MONTH,
        currency: Currency.ZAR,
        amount: 35000,
        isActive: true,
      },
      {
        id: "price-basic-year-zar",
        interval: BillingInterval.YEAR,
        currency: Currency.ZAR,
        amount: 350000,
        isActive: true,
      },
      {
        id: "price-basic-month-ghs",
        interval: BillingInterval.MONTH,
        currency: Currency.GHS,
        amount: 25000,
        isActive: true,
      },
      {
        id: "price-basic-year-ghs",
        interval: BillingInterval.YEAR,
        currency: Currency.GHS,
        amount: 250000,
        isActive: true,
      },
      {
        id: "price-basic-month-kes",
        interval: BillingInterval.MONTH,
        currency: Currency.KES,
        amount: 250000,
        isActive: true,
      },
      {
        id: "price-basic-year-kes",
        interval: BillingInterval.YEAR,
        currency: Currency.KES,
        amount: 2500000,
        isActive: true,
      },
    ],
    limits: [
      { key: LimitKey.MAX_STAFF, value: 5 },
      { key: LimitKey.MAX_LOCATIONS, value: 1 },
      { key: LimitKey.MAX_DEPARTMENTS, value: 3 },
      { key: LimitKey.MAX_PATIENTS, value: 500 },
      { key: LimitKey.MAX_APPOINTMENTS_PER_MONTH, value: 300 },
      { key: LimitKey.MAX_STORAGE_GB, value: 2 },
      { key: LimitKey.MAX_API_REQUESTS_PER_MONTH, value: 0 },
      { key: LimitKey.MAX_EMAILS_PER_MONTH, value: 200 },
      { key: LimitKey.MAX_SMS_PER_MONTH, value: 100 },
      { key: LimitKey.MAX_INVENTORY_ITEMS, value: 50 },
      { key: LimitKey.MAX_LAB_TESTS_PER_MONTH, value: 0 },
      { key: LimitKey.MAX_RADIOLOGY_ORDERS_PER_MONTH, value: 0 },
    ],
    features: [
      { key: FeatureKey.APPOINTMENTS, enabled: true },
      { key: FeatureKey.QUEUE_MANAGEMENT, enabled: true },
      { key: FeatureKey.EMR, enabled: true },
      { key: FeatureKey.BILLING, enabled: false },
      { key: FeatureKey.MULTI_LOCATION, enabled: false },
      { key: FeatureKey.ADVANCED_REPORTS, enabled: false },
      { key: FeatureKey.API_ACCESS, enabled: false },
      { key: FeatureKey.PRIORITY_SUPPORT, enabled: false },
      { key: FeatureKey.CUSTOM_BRANDING, enabled: false },
      { key: FeatureKey.INVENTORY_MANAGEMENT, enabled: true },
      { key: FeatureKey.LABORATORY, enabled: false },
      { key: FeatureKey.RADIOLOGY, enabled: false },
    ],
  },
  {
    id: "plan-professional",
    tier: PlanTier.PROFESSIONAL,
    name: "Professional",
    description:
      "Run a growing clinic with confidence. Built for clinics with multiple departments actively managing patient flow, billing, and staff scheduling.",
    sortOrder: 2,
    isActive: true,
    prices: [
      {
        id: "price-pro-month-ngn",
        interval: BillingInterval.MONTH,
        currency: Currency.NGN,
        amount: 4500000,
        isActive: true,
      },
      {
        id: "price-pro-year-ngn",
        interval: BillingInterval.YEAR,
        currency: Currency.NGN,
        amount: 45000000,
        isActive: true,
      },
      {
        id: "price-pro-month-usd",
        interval: BillingInterval.MONTH,
        currency: Currency.USD,
        amount: 4900,
        isActive: true,
      },
      {
        id: "price-pro-year-usd",
        interval: BillingInterval.YEAR,
        currency: Currency.USD,
        amount: 49000,
        isActive: true,
      },
      {
        id: "price-pro-month-gbp",
        interval: BillingInterval.MONTH,
        currency: Currency.GBP,
        amount: 3900,
        isActive: true,
      },
      {
        id: "price-pro-year-gbp",
        interval: BillingInterval.YEAR,
        currency: Currency.GBP,
        amount: 39000,
        isActive: true,
      },
      {
        id: "price-pro-month-eur",
        interval: BillingInterval.MONTH,
        currency: Currency.EUR,
        amount: 4500,
        isActive: true,
      },
      {
        id: "price-pro-year-eur",
        interval: BillingInterval.YEAR,
        currency: Currency.EUR,
        amount: 45000,
        isActive: true,
      },
      {
        id: "price-pro-month-cad",
        interval: BillingInterval.MONTH,
        currency: Currency.CAD,
        amount: 6500,
        isActive: true,
      },
      {
        id: "price-pro-year-cad",
        interval: BillingInterval.YEAR,
        currency: Currency.CAD,
        amount: 65000,
        isActive: true,
      },
      {
        id: "price-pro-month-aud",
        interval: BillingInterval.MONTH,
        currency: Currency.AUD,
        amount: 7500,
        isActive: true,
      },
      {
        id: "price-pro-year-aud",
        interval: BillingInterval.YEAR,
        currency: Currency.AUD,
        amount: 75000,
        isActive: true,
      },
      {
        id: "price-pro-month-zar",
        interval: BillingInterval.MONTH,
        currency: Currency.ZAR,
        amount: 90000,
        isActive: true,
      },
      {
        id: "price-pro-year-zar",
        interval: BillingInterval.YEAR,
        currency: Currency.ZAR,
        amount: 900000,
        isActive: true,
      },
      {
        id: "price-pro-month-ghs",
        interval: BillingInterval.MONTH,
        currency: Currency.GHS,
        amount: 65000,
        isActive: true,
      },
      {
        id: "price-pro-year-ghs",
        interval: BillingInterval.YEAR,
        currency: Currency.GHS,
        amount: 650000,
        isActive: true,
      },
      {
        id: "price-pro-month-kes",
        interval: BillingInterval.MONTH,
        currency: Currency.KES,
        amount: 650000,
        isActive: true,
      },
      {
        id: "price-pro-year-kes",
        interval: BillingInterval.YEAR,
        currency: Currency.KES,
        amount: 6500000,
        isActive: true,
      },
    ],
    limits: [
      { key: LimitKey.MAX_STAFF, value: 25 },
      { key: LimitKey.MAX_LOCATIONS, value: 3 },
      { key: LimitKey.MAX_DEPARTMENTS, value: 10 },
      { key: LimitKey.MAX_PATIENTS, value: 5000 },
      { key: LimitKey.MAX_APPOINTMENTS_PER_MONTH, value: 3000 },
      { key: LimitKey.MAX_STORAGE_GB, value: 20 },
      { key: LimitKey.MAX_API_REQUESTS_PER_MONTH, value: 10000 },
      { key: LimitKey.MAX_EMAILS_PER_MONTH, value: 2000 },
      { key: LimitKey.MAX_SMS_PER_MONTH, value: 1000 },
      { key: LimitKey.MAX_INVENTORY_ITEMS, value: 500 },
      { key: LimitKey.MAX_LAB_TESTS_PER_MONTH, value: 500 },
      { key: LimitKey.MAX_RADIOLOGY_ORDERS_PER_MONTH, value: 100 },
    ],
    features: [
      { key: FeatureKey.APPOINTMENTS, enabled: true },
      { key: FeatureKey.QUEUE_MANAGEMENT, enabled: true },
      { key: FeatureKey.EMR, enabled: true },
      { key: FeatureKey.BILLING, enabled: true },
      { key: FeatureKey.MULTI_LOCATION, enabled: true },
      { key: FeatureKey.ADVANCED_REPORTS, enabled: true },
      { key: FeatureKey.API_ACCESS, enabled: false },
      { key: FeatureKey.PRIORITY_SUPPORT, enabled: false },
      { key: FeatureKey.CUSTOM_BRANDING, enabled: false },
      { key: FeatureKey.INVENTORY_MANAGEMENT, enabled: true },
      { key: FeatureKey.LABORATORY, enabled: true },
      { key: FeatureKey.RADIOLOGY, enabled: true },
    ],
  },
  {
    id: "plan-standard",
    tier: PlanTier.STANDARD,
    name: "Standard",
    description:
      "Scale across multiple facilities. Designed for hospitals and multi-branch operations that need advanced reporting and API integration.",
    sortOrder: 3,
    isActive: true,
    prices: [
      {
        id: "price-standard-month-ngn",
        interval: BillingInterval.MONTH,
        currency: Currency.NGN,
        amount: 9000000,
        isActive: true,
      },
      {
        id: "price-standard-year-ngn",
        interval: BillingInterval.YEAR,
        currency: Currency.NGN,
        amount: 90000000,
        isActive: true,
      },
      {
        id: "price-standard-month-usd",
        interval: BillingInterval.MONTH,
        currency: Currency.USD,
        amount: 9900,
        isActive: true,
      },
      {
        id: "price-standard-year-usd",
        interval: BillingInterval.YEAR,
        currency: Currency.USD,
        amount: 99000,
        isActive: true,
      },
      {
        id: "price-standard-month-gbp",
        interval: BillingInterval.MONTH,
        currency: Currency.GBP,
        amount: 7900,
        isActive: true,
      },
      {
        id: "price-standard-year-gbp",
        interval: BillingInterval.YEAR,
        currency: Currency.GBP,
        amount: 79000,
        isActive: true,
      },
      {
        id: "price-standard-month-eur",
        interval: BillingInterval.MONTH,
        currency: Currency.EUR,
        amount: 8900,
        isActive: true,
      },
      {
        id: "price-standard-year-eur",
        interval: BillingInterval.YEAR,
        currency: Currency.EUR,
        amount: 89000,
        isActive: true,
      },
      {
        id: "price-standard-month-cad",
        interval: BillingInterval.MONTH,
        currency: Currency.CAD,
        amount: 13500,
        isActive: true,
      },
      {
        id: "price-standard-year-cad",
        interval: BillingInterval.YEAR,
        currency: Currency.CAD,
        amount: 135000,
        isActive: true,
      },
      {
        id: "price-standard-month-aud",
        interval: BillingInterval.MONTH,
        currency: Currency.AUD,
        amount: 14900,
        isActive: true,
      },
      {
        id: "price-standard-year-aud",
        interval: BillingInterval.YEAR,
        currency: Currency.AUD,
        amount: 149000,
        isActive: true,
      },
      {
        id: "price-standard-month-zar",
        interval: BillingInterval.MONTH,
        currency: Currency.ZAR,
        amount: 180000,
        isActive: true,
      },
      {
        id: "price-standard-year-zar",
        interval: BillingInterval.YEAR,
        currency: Currency.ZAR,
        amount: 1800000,
        isActive: true,
      },
      {
        id: "price-standard-month-ghs",
        interval: BillingInterval.MONTH,
        currency: Currency.GHS,
        amount: 130000,
        isActive: true,
      },
      {
        id: "price-standard-year-ghs",
        interval: BillingInterval.YEAR,
        currency: Currency.GHS,
        amount: 1300000,
        isActive: true,
      },
      {
        id: "price-standard-month-kes",
        interval: BillingInterval.MONTH,
        currency: Currency.KES,
        amount: 1300000,
        isActive: true,
      },
      {
        id: "price-standard-year-kes",
        interval: BillingInterval.YEAR,
        currency: Currency.KES,
        amount: 13000000,
        isActive: true,
      },
    ],
    limits: [
      { key: LimitKey.MAX_STAFF, value: 100 },
      { key: LimitKey.MAX_LOCATIONS, value: 10 },
      { key: LimitKey.MAX_DEPARTMENTS, value: 50 },
      { key: LimitKey.MAX_PATIENTS, value: 50000 },
      { key: LimitKey.MAX_APPOINTMENTS_PER_MONTH, value: 30000 },
      { key: LimitKey.MAX_STORAGE_GB, value: 200 },
      { key: LimitKey.MAX_API_REQUESTS_PER_MONTH, value: 100000 },
      { key: LimitKey.MAX_EMAILS_PER_MONTH, value: 20000 },
      { key: LimitKey.MAX_SMS_PER_MONTH, value: 10000 },
      { key: LimitKey.MAX_INVENTORY_ITEMS, value: 2000 },
      { key: LimitKey.MAX_LAB_TESTS_PER_MONTH, value: 3000 },
      { key: LimitKey.MAX_RADIOLOGY_ORDERS_PER_MONTH, value: 1000 },
    ],
    features: [
      { key: FeatureKey.APPOINTMENTS, enabled: true },
      { key: FeatureKey.QUEUE_MANAGEMENT, enabled: true },
      { key: FeatureKey.EMR, enabled: true },
      { key: FeatureKey.BILLING, enabled: true },
      { key: FeatureKey.MULTI_LOCATION, enabled: true },
      { key: FeatureKey.ADVANCED_REPORTS, enabled: true },
      { key: FeatureKey.API_ACCESS, enabled: true },
      { key: FeatureKey.PRIORITY_SUPPORT, enabled: true },
      { key: FeatureKey.CUSTOM_BRANDING, enabled: true },
      { key: FeatureKey.INVENTORY_MANAGEMENT, enabled: true },
      { key: FeatureKey.LABORATORY, enabled: true },
      { key: FeatureKey.RADIOLOGY, enabled: true },
    ],
  },
  {
    id: "plan-enterprise",
    tier: PlanTier.ENTERPRISE,
    name: "Enterprise",
    description:
      "Unlimited scale with dedicated support. For large hospital networks and health systems with custom requirements — pricing is negotiated directly with our sales team.",
    sortOrder: 4,
    isActive: true,
    prices: [],
    limits: [
      { key: LimitKey.MAX_STAFF, value: null },
      { key: LimitKey.MAX_LOCATIONS, value: null },
      { key: LimitKey.MAX_DEPARTMENTS, value: null },
      { key: LimitKey.MAX_PATIENTS, value: null },
      { key: LimitKey.MAX_APPOINTMENTS_PER_MONTH, value: null },
      { key: LimitKey.MAX_STORAGE_GB, value: null },
      { key: LimitKey.MAX_API_REQUESTS_PER_MONTH, value: null },
      { key: LimitKey.MAX_EMAILS_PER_MONTH, value: null },
      { key: LimitKey.MAX_SMS_PER_MONTH, value: null },
      { key: LimitKey.MAX_INVENTORY_ITEMS, value: null },
      { key: LimitKey.MAX_LAB_TESTS_PER_MONTH, value: null },
      { key: LimitKey.MAX_RADIOLOGY_ORDERS_PER_MONTH, value: null },
    ],
    features: [
      { key: FeatureKey.APPOINTMENTS, enabled: true },
      { key: FeatureKey.QUEUE_MANAGEMENT, enabled: true },
      { key: FeatureKey.EMR, enabled: true },
      { key: FeatureKey.BILLING, enabled: true },
      { key: FeatureKey.MULTI_LOCATION, enabled: true },
      { key: FeatureKey.ADVANCED_REPORTS, enabled: true },
      { key: FeatureKey.API_ACCESS, enabled: true },
      { key: FeatureKey.PRIORITY_SUPPORT, enabled: true },
      { key: FeatureKey.CUSTOM_BRANDING, enabled: true },
      { key: FeatureKey.INVENTORY_MANAGEMENT, enabled: true },
      { key: FeatureKey.LABORATORY, enabled: true },
      { key: FeatureKey.RADIOLOGY, enabled: true },
    ],
  },
];

/**
 * @openapi
 * /api/v1/plans:
 *   get:
 *     tags:
 *       - Plans
 *     summary: Get all subscription plans, features, limits, and pricing
 *     description: Returns all available active subscription plans with their prices across currencies and intervals, limits, and features.
 *     responses:
 *       "200":
 *         description: List of subscription plans returned successfully
 */
router.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    let data = await getSubscriptionPlan.execute();

    if (!data || data.length === 0) {
      data = DEFAULT_PLANS as any;
    }

    successHandler(res, {
      data,
      message: "plans returned",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});
router.get(
  "/:currency",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { currency } = req.params as { currency: Currency };
      let data = await getSubscriptionPlan.getPlanPrice(currency);

      successHandler(res, {
        data,
        message: "plans returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as PlanPublicRouter };
