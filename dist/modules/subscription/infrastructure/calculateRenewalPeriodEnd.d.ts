import { BillingInterval } from "../../../generated/prisma/enums";
export interface CalculateRenewalInput {
    now?: Date;
    currentPlanPrice: number;
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
    newPlanPrice: number;
    newInterval: BillingInterval;
    newPeriodSeconds: number;
    isCurrentlyEntitled: boolean;
    isDifferentSubscription: boolean;
}
export interface RenewalPeriodResult {
    periodStart: Date;
    periodEnd: Date;
    totalPeriodSeconds: number;
    remainingOldSeconds: number;
    oldPlanUnusedValue: number;
    creditSeconds: number;
    newPlanSeconds: number;
    isUpgrade: boolean;
}
export declare function calculateRenewalPeriodEnd(input: CalculateRenewalInput): RenewalPeriodResult;
export declare function calculatePeriodSeconds(start: Date, interval: BillingInterval): number;
//# sourceMappingURL=calculateRenewalPeriodEnd.d.ts.map