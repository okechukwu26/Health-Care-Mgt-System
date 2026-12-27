import { v7 as uuidv7 } from "uuid";
import { BadRequestError, NotFoundError } from "../../errors";
import { Currency } from "../../generated/prisma/enums";
import { db, runInTransaction } from "../../shared/kernel/prisma";
import { auditService } from "../compliance/audit.service";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function defaultCycle(): { cycleMonth: string; cycleYear: string } {
  const now = new Date();
  return {
    cycleMonth: MONTH_NAMES[now.getUTCMonth()] ?? "January",
    cycleYear: String(now.getUTCFullYear()),
  };
}

export class PayrollService {
  async getSummary(
    tenantId: string,
    cycleMonth?: string,
    cycleYear?: string,
  ) {
    const def = defaultCycle();
    const month = cycleMonth?.trim() || def.cycleMonth;
    const year = cycleYear?.trim() || def.cycleYear;
    const currentCycle = `${month} ${year}`;

    const prisma = db();
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
      select: { defaultCurrency: true },
    });
    const tenantCurrency = tenant?.defaultCurrency ?? "NGN";

    const existingCycle = await prisma.payrollCycle.findUnique({
      where: {
        tenantId_cycleMonth_cycleYear: {
          tenantId,
          cycleMonth: month,
          cycleYear: year,
        },
      },
      include: {
        entries: {
          orderBy: { staffName: "asc" },
        },
      },
    });

    if (existingCycle && existingCycle.status === "PAID") {
      return {
        currentCycle,
        cycleMonth: month,
        cycleYear: year,
        isLocked: true,
        runAt: existingCycle.runAt,
        totalStaff: existingCycle.totalStaff,
        totalGrossPay: Number(existingCycle.totalGrossPay),
        totalDeductions: Number(existingCycle.totalDeductions),
        totalNetPay: Number(existingCycle.totalNetPay),
        currency: existingCycle.currency,
        status: existingCycle.status,
        staffEntries: existingCycle.entries.map((e) => ({
          id: e.staffProfileId,
          staffProfileId: e.staffProfileId,
          staffName: e.staffName,
          role: e.role,
          basicSalary: Number(e.basicSalary),
          allowances: Number(e.allowances),
          deductionRatePercent: 0,
          taxPensionDeductions: Number(e.taxPensionDeductions),
          netSalary: Number(e.netSalary),
          status: e.status,
          isPayrollEligible: e.status !== "EXCLUDED",
          excludedReason: null,
          employmentActive: true,
        })),
        excludedStaff: [],
      };
    }

    const profiles = await prisma.staffProfile.findMany({
      where: { tenantId, deletedAt: null },
      include: {
        compensation: true,
        membership: {
          include: {
            user: {
              select: { firstName: true, lastName: true, email: true },
            },
            roles: {
              include: { role: { select: { name: true } } },
            },
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    const staffEntries: Array<{
      id: string;
      staffProfileId: string;
      staffName: string;
      role: string;
      basicSalary: number;
      allowances: number;
      deductionRatePercent: number;
      taxPensionDeductions: number;
      netSalary: number;
      status: string;
      isPayrollEligible: boolean;
      excludedReason: string | null;
      employmentActive: boolean;
    }> = [];

    const excludedStaff: typeof staffEntries = [];

    for (const p of profiles) {
      const staffName =
        `${p.membership.user?.firstName ?? ""} ${p.membership.user?.lastName ?? ""}`.trim() ||
        "Staff Member";
      const role =
        p.jobTitle ||
        p.membership.roles?.[0]?.role?.name ||
        "Clinical Staff";

      const comp = p.compensation;
      const basicSalary = comp ? Number(comp.basicSalary) : 0;
      const allowances = comp ? Number(comp.allowances) : 0;
      const deductionRatePercent = comp ? Number(comp.deductionRatePercent) : 12;
      const gross = basicSalary + allowances;
      const taxPensionDeductions = Math.round(
        (gross * deductionRatePercent) / 100,
      );
      const netSalary = Math.max(0, gross - taxPensionDeductions);

      const employmentActive =
        p.isActive &&
        !p.terminationDate &&
        p.membership.status === "ACTIVE";
      const manualEligible = comp ? comp.isPayrollEligible : true;

      let excludedReason = comp?.excludedReason ?? null;
      if (!employmentActive && !excludedReason) {
        if (p.terminationDate) {
          excludedReason = "Terminated";
        } else if (p.membership.status !== "ACTIVE") {
          excludedReason = `Membership ${p.membership.status.toLowerCase()}`;
        } else {
          excludedReason = "Inactive staff profile";
        }
      }

      const row = {
        id: p.id,
        staffProfileId: p.id,
        staffName,
        role,
        basicSalary,
        allowances,
        deductionRatePercent,
        taxPensionDeductions,
        netSalary,
        status: employmentActive && manualEligible ? "PENDING" : "EXCLUDED",
        isPayrollEligible: employmentActive && manualEligible,
        excludedReason,
        employmentActive,
      };

      if (row.isPayrollEligible) {
        staffEntries.push(row);
      } else {
        excludedStaff.push(row);
      }
    }

    const totalGrossPay = staffEntries.reduce(
      (acc, s) => acc + s.basicSalary + s.allowances,
      0,
    );
    const totalDeductions = staffEntries.reduce(
      (acc, s) => acc + s.taxPensionDeductions,
      0,
    );
    const totalNetPay = staffEntries.reduce((acc, s) => acc + s.netSalary, 0);

    return {
      currentCycle,
      cycleMonth: month,
      cycleYear: year,
      isLocked: false,
      runAt: null,
      totalStaff: staffEntries.length,
      totalGrossPay,
      totalDeductions,
      totalNetPay,
      currency: tenantCurrency,
      status: "DRAFT",
      staffEntries,
      excludedStaff,
    };
  }

  async setStaffCompensation(input: {
    tenantId: string;
    staffProfileId: string;
    adminUserId: string;
    basicSalary: number;
    allowances: number;
    deductionRatePercent: number;
    currency?: Currency | undefined;
  }) {
    if (input.basicSalary < 0 || input.allowances < 0) {
      throw new BadRequestError("Salary and allowances cannot be negative");
    }
    if (input.deductionRatePercent < 0 || input.deductionRatePercent > 100) {
      throw new BadRequestError("Deduction rate must be between 0 and 100");
    }

    return runInTransaction(async () => {
      const profile = await db().staffProfile.findFirst({
        where: { id: input.staffProfileId, tenantId: input.tenantId, deletedAt: null },
        select: { id: true },
      });
      if (!profile) {
        throw new NotFoundError("Staff profile not found");
      }

      const existing = await db().staffCompensation.findUnique({
        where: { staffProfileId: input.staffProfileId },
      });

      const saved = await db().staffCompensation.upsert({
        where: { staffProfileId: input.staffProfileId },
        create: {
          id: uuidv7(),
          tenantId: input.tenantId,
          staffProfileId: input.staffProfileId,
          basicSalary: input.basicSalary,
          allowances: input.allowances,
          deductionRatePercent: input.deductionRatePercent,
          ...(input.currency ? { currency: input.currency } : {}),
          updatedById: input.adminUserId,
        },
        update: {
          basicSalary: input.basicSalary,
          allowances: input.allowances,
          deductionRatePercent: input.deductionRatePercent,
          ...(input.currency ? { currency: input.currency } : {}),
          updatedById: input.adminUserId,
        },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "StaffCompensation",
        entityId: saved.id,
        summary: `Updated salary for staff profile ${input.staffProfileId}`,
        before: existing
          ? {
              basicSalary: Number(existing.basicSalary),
              allowances: Number(existing.allowances),
              deductionRatePercent: Number(existing.deductionRatePercent),
            }
          : null,
        after: {
          basicSalary: Number(saved.basicSalary),
          allowances: Number(saved.allowances),
          deductionRatePercent: Number(saved.deductionRatePercent),
        },
      });

      return saved;
    });
  }

  async setPayrollEligibility(input: {
    tenantId: string;
    staffProfileId: string;
    adminUserId: string;
    isPayrollEligible: boolean;
    excludedReason?: string | null | undefined;
  }) {
    return runInTransaction(async () => {
      const profile = await db().staffProfile.findFirst({
        where: { id: input.staffProfileId, tenantId: input.tenantId, deletedAt: null },
        select: { id: true },
      });
      if (!profile) {
        throw new NotFoundError("Staff profile not found");
      }

      const existing = await db().staffCompensation.findUnique({
        where: { staffProfileId: input.staffProfileId },
      });

      const saved = await db().staffCompensation.upsert({
        where: { staffProfileId: input.staffProfileId },
        create: {
          id: uuidv7(),
          tenantId: input.tenantId,
          staffProfileId: input.staffProfileId,
          isPayrollEligible: input.isPayrollEligible,
          excludedReason: input.isPayrollEligible
            ? null
            : (input.excludedReason ?? "Removed from payroll"),
          updatedById: input.adminUserId,
        },
        update: {
          isPayrollEligible: input.isPayrollEligible,
          excludedReason: input.isPayrollEligible
            ? null
            : (input.excludedReason ?? "Removed from payroll"),
          updatedById: input.adminUserId,
        },
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "StaffCompensation",
        entityId: saved.id,
        summary: input.isPayrollEligible
          ? `Restored staff ${input.staffProfileId} to payroll`
          : `Removed staff ${input.staffProfileId} from payroll (${saved.excludedReason})`,
        before: existing
          ? { isPayrollEligible: existing.isPayrollEligible }
          : null,
        after: {
          isPayrollEligible: saved.isPayrollEligible,
          excludedReason: saved.excludedReason,
        },
      });

      return saved;
    });
  }

  async runPayroll(input: {
    tenantId: string;
    adminUserId: string;
    cycleMonth: string;
    cycleYear: string;
  }) {
    const month = input.cycleMonth.trim();
    const year = input.cycleYear.trim();

    return runInTransaction(async () => {
      const existingCycle = await db().payrollCycle.findUnique({
        where: {
          tenantId_cycleMonth_cycleYear: {
            tenantId: input.tenantId,
            cycleMonth: month,
            cycleYear: year,
          },
        },
      });

      if (existingCycle?.status === "PAID") {
        throw new BadRequestError(
          `Payroll cycle for ${month} ${year} has already been processed and cannot be run again`,
        );
      }

      const preview = await this.getSummary(input.tenantId, month, year);
      if (preview.staffEntries.length === 0) {
        throw new BadRequestError(
          "No active, payroll-eligible staff found for this cycle",
        );
      }

      const now = new Date();
      const cycleId = existingCycle?.id ?? uuidv7();

      await db().payrollCycle.upsert({
        where: {
          tenantId_cycleMonth_cycleYear: {
            tenantId: input.tenantId,
            cycleMonth: month,
            cycleYear: year,
          },
        },
        create: {
          id: cycleId,
          tenantId: input.tenantId,
          cycleMonth: month,
          cycleYear: year,
          status: "PAID",
          currency: preview.currency as Currency,
          totalStaff: preview.totalStaff,
          totalGrossPay: preview.totalGrossPay,
          totalDeductions: preview.totalDeductions,
          totalNetPay: preview.totalNetPay,
          runById: input.adminUserId,
          runAt: now,
        },
        update: {
          status: "PAID",
          currency: preview.currency as Currency,
          totalStaff: preview.totalStaff,
          totalGrossPay: preview.totalGrossPay,
          totalDeductions: preview.totalDeductions,
          totalNetPay: preview.totalNetPay,
          runById: input.adminUserId,
          runAt: now,
        },
      });

      await db().payrollEntry.deleteMany({
        where: { tenantId: input.tenantId, cycleId },
      });

      await db().payrollEntry.createMany({
        data: preview.staffEntries.map((e) => ({
          id: uuidv7(),
          tenantId: input.tenantId,
          cycleId,
          staffProfileId: e.staffProfileId,
          staffName: e.staffName,
          role: e.role,
          basicSalary: e.basicSalary,
          allowances: e.allowances,
          taxPensionDeductions: e.taxPensionDeductions,
          netSalary: e.netSalary,
          status: "PAID",
        })),
      });

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "CREATE",
        entityType: "PayrollCycle",
        entityId: cycleId,
        summary: `Processed payroll cycle for ${month} ${year} (${preview.totalStaff} staff, net ${preview.totalNetPay} ${preview.currency})`,
        after: {
          cycleMonth: month,
          cycleYear: year,
          totalStaff: preview.totalStaff,
          totalNetPay: preview.totalNetPay,
        },
      });

      return this.getSummary(input.tenantId, month, year);
    });
  }
}
