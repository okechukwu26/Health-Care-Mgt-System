import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import { AuthContext } from "../../types/express";
import { authenticate } from "../../shared/middleware/auth.middleware";
import { successHandler } from "../../shared/middleware/successHandler";
import { validatePermission } from "../../shared/middleware/permission";
import { tenantScope } from "../../shared/middleware/tenantScope.middleware";
import { validate } from "../../shared/middleware/validate";
import { PermissionCode } from "../role/permission.enum";
import { operationsUseCases } from "./index";
import { PayrollService } from "./payroll.service";

const payrollService = new PayrollService();

const setCompensationSchema = z.object({
  basicSalary: z.coerce.number().min(0),
  allowances: z.coerce.number().min(0).default(0),
  deductionRatePercent: z.coerce.number().min(0).max(100).default(12),
});

const setEligibilitySchema = z.object({
  isPayrollEligible: z.boolean(),
  excludedReason: z.string().trim().max(255).nullable().optional(),
});

const runPayrollSchema = z.object({
  cycleMonth: z.string().trim().min(3).max(20),
  cycleYear: z.string().trim().regex(/^\d{4}$/, "Year must be 4 digits"),
});

const staffProfileIdParamSchema = z.object({
  staffProfileId: z.string().uuid(),
});

const OperationsRouter = Router();

// ================= TRANSFERS =================
const TransfersRouter = Router();

TransfersRouter.get(
  "/",
  validatePermission(PermissionCode.PatientTransferRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const search = req.query.search ? String(req.query.search).trim() : undefined;
      const status = req.query.status ? String(req.query.status).trim() : undefined;
      const transfers = await operationsUseCases.getTransfers(tenantId, search, status);
      successHandler(res, { data: transfers, message: "Transfers retrieved", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

TransfersRouter.post(
  "/",
  validatePermission(PermissionCode.PatientTransferCreate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const transfer = await operationsUseCases.createTransfer(tenantId, req.body);
      successHandler(res, { data: transfer, message: "Transfer initiated successfully", statusCode: 201 });
    } catch (error) {
      next(error);
    }
  },
);

TransfersRouter.patch(
  "/:id/status",
  validatePermission(PermissionCode.PatientTransferManage),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const id = String(req.params.id);
      const { status } = req.body;
      const transfer = await operationsUseCases.updateTransferStatus(tenantId, id, String(status));
      successHandler(res, { data: transfer, message: `Transfer status updated to ${status}`, statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

// ================= NURSING =================
const NursingRouter = Router();

NursingRouter.get(
  "/care-plans",
  validatePermission([PermissionCode.NursingRead, PermissionCode.PatientRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const search = req.query.search ? String(req.query.search).trim() : undefined;
      const carePlans = await operationsUseCases.getCarePlans(tenantId, search);
      successHandler(res, { data: carePlans, message: "Nursing care plans retrieved", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

NursingRouter.post(
  "/care-plans",
  validatePermission([PermissionCode.NursingNoteCreate, PermissionCode.NursingRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, user } = (req.auth as any) || { tenantId: "default" };
      const nurseName = user ? `${user.firstName} ${user.lastName}, RN` : "Duty Ward Nurse, RN";
      const carePlan = await operationsUseCases.createCarePlan(tenantId, {
        ...req.body,
        assignedNurse: req.body.assignedNurse || nurseName,
      });
      successHandler(res, { data: carePlan, message: "Care plan created", statusCode: 201 });
    } catch (error) {
      next(error);
    }
  },
);

NursingRouter.patch(
  "/care-plans/:id",
  validatePermission([PermissionCode.NursingNoteUpdate, PermissionCode.NursingRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const { id } = req.params;
      const carePlan = await operationsUseCases.updateCarePlan(tenantId, String(id), req.body);
      successHandler(res, { data: carePlan, message: "Care plan updated", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

NursingRouter.get(
  "/mar",
  validatePermission([PermissionCode.NursingRead, PermissionCode.MedicationRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const search = req.query.search ? String(req.query.search).trim() : undefined;
      const marRecords = await operationsUseCases.getMarRecords(tenantId, search);
      successHandler(res, { data: marRecords, message: "MAR chart retrieved", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

NursingRouter.post(
  "/mar/administer",
  validatePermission([PermissionCode.NursingObservationCreate, PermissionCode.NursingRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, user } = (req.auth as any) || { tenantId: "default" };
      const nurseName = user ? `${user.firstName} ${user.lastName}, RN` : "Duty Ward Nurse, RN";
      const { marId, notes } = req.body;
      await operationsUseCases.administerMedication(tenantId, String(marId), notes, nurseName);
      successHandler(res, { data: { success: true }, message: "Medication administered successfully", statusCode: 200 });
    } catch (error) {
      next(error);
    }
  },
);

NursingRouter.post(
  "/mar/schedule",
  validatePermission([PermissionCode.NursingNoteCreate, PermissionCode.NursingRead]),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
      const record = await operationsUseCases.createMarRecord(tenantId, req.body);
      successHandler(res, { data: record, message: "MAR record scheduled", statusCode: 201 });
    } catch (error) {
      next(error);
    }
  },
);

// ================= THEATRE & SURGERY =================
const TheatreRouter = Router();

TheatreRouter.get("/schedules", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const schedules = await operationsUseCases.getSurgerySchedules(tenantId, search, status);
    successHandler(res, { data: schedules, message: "Surgery schedules retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

TheatreRouter.post("/schedules", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const schedule = await operationsUseCases.bookSurgery(tenantId, req.body);
    successHandler(res, { data: schedule, message: "Surgery booked in theatre", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

TheatreRouter.patch("/schedules/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status, postOpNotes } = req.body;
    const schedule = await operationsUseCases.updateSurgeryStatus(tenantId, id, String(status), postOpNotes);
    successHandler(res, { data: schedule, message: "Surgery status updated", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= BLOOD BANK =================
const BloodBankRouter = Router();

BloodBankRouter.get("/inventory", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const inventory = await operationsUseCases.getBloodInventory(tenantId);
    successHandler(res, { data: inventory, message: "Blood bank inventory retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

BloodBankRouter.get("/units", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const bloodGroup = req.query.bloodGroup ? String(req.query.bloodGroup).trim() : undefined;
    const units = await operationsUseCases.getBloodUnits(tenantId, search, status, bloodGroup);
    successHandler(res, { data: units, message: "Blood units retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

BloodBankRouter.post("/units", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const unit = await operationsUseCases.logBloodUnit(tenantId, req.body);
    successHandler(res, { data: unit, message: "Blood unit logged", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

BloodBankRouter.get("/crossmatch", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const list = await operationsUseCases.getCrossmatchRequests(tenantId, search, status);
    successHandler(res, { data: list, message: "Crossmatch requests retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

BloodBankRouter.post("/crossmatch", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const reqItem = await operationsUseCases.requestCrossmatch(tenantId, req.body);
    successHandler(res, { data: reqItem, message: "Crossmatch & transfusion request submitted", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

BloodBankRouter.patch("/crossmatch/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status } = req.body;
    const reqItem = await operationsUseCases.updateCrossmatchStatus(tenantId, id, String(status));
    successHandler(res, { data: reqItem, message: "Crossmatch status updated", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= PROCUREMENT =================
const ProcurementRouter = Router();

ProcurementRouter.get("/orders", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const locationId = req.query.locationId ? String(req.query.locationId).trim() : undefined;
    const orders = await operationsUseCases.getPurchaseOrders(tenantId, search, status, locationId);
    successHandler(res, { data: orders, message: "Purchase orders retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

ProcurementRouter.post("/orders", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId, user } = (req.auth as any) || { tenantId: "default" };
    const userName = user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : undefined;
    const order = await operationsUseCases.createPurchaseOrder(tenantId, {
      ...req.body,
      orderedBy: req.body.orderedBy || userName || "Purchasing Officer",
    });
    successHandler(res, { data: order, message: "Purchase order created", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

ProcurementRouter.patch("/orders/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status } = req.body;
    const order = await operationsUseCases.updatePOStatus(tenantId, id, String(status));
    successHandler(res, { data: order, message: `PO status updated to ${status}`, statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= ASSETS =================
const AssetsRouter = Router();

AssetsRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const assets = await operationsUseCases.getAssets(tenantId, search, status);
    successHandler(res, { data: assets, message: "Biomedical assets retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});


AssetsRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const asset = await operationsUseCases.registerAsset(tenantId, req.body);
    successHandler(res, { data: asset, message: "Asset registered successfully", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

AssetsRouter.post("/:id/maintenance", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const asset = await operationsUseCases.logMaintenance(tenantId, id, req.body);
    successHandler(res, { data: asset, message: "Maintenance service recorded", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

AssetsRouter.patch("/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status } = req.body;
    const asset = await operationsUseCases.updateAssetStatus(tenantId, id, String(status));
    successHandler(res, { data: asset, message: `Asset status updated to ${status}`, statusCode: 200 });
  } catch (error) {
    next(error);
  }
});


// ================= INSURANCE HMO =================
const InsuranceRouter = Router();

InsuranceRouter.get("/providers", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const providers = await operationsUseCases.getHmoProviders(tenantId, search);
    successHandler(res, { data: providers, message: "HMO providers retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

InsuranceRouter.get("/claims", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const claims = await operationsUseCases.getInsuranceClaims(tenantId, search, status);
    successHandler(res, { data: claims, message: "Insurance claims retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

InsuranceRouter.post("/claims", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const claim = await operationsUseCases.submitClaim(tenantId, req.body);
    successHandler(res, { data: claim, message: "Claim submitted", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

InsuranceRouter.patch("/claims/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status, amountApproved } = req.body;
    const claim = await operationsUseCases.updateClaimStatus(
      tenantId,
      id,
      String(status),
      amountApproved !== undefined ? Number(amountApproved) : undefined
    );
    successHandler(res, { data: claim, message: "Claim status updated", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= PAYROLL =================
const PayrollRouter = Router();
PayrollRouter.use(authenticate, tenantScope);

PayrollRouter.get(
  "/summary",
  validatePermission(PermissionCode.PayrollRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const cycleMonth = req.query.cycleMonth
        ? String(req.query.cycleMonth)
        : undefined;
      const cycleYear = req.query.cycleYear
        ? String(req.query.cycleYear)
        : undefined;
      const summary = await payrollService.getSummary(
        tenantId,
        cycleMonth,
        cycleYear,
      );
      successHandler(res, {
        data: summary,
        message: "Payroll summary retrieved",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

PayrollRouter.put(
  "/compensation/:staffProfileId",
  validatePermission(PermissionCode.PayrollManage),
  validate({ params: staffProfileIdParamSchema, body: setCompensationSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await payrollService.setStaffCompensation({
        tenantId,
        staffProfileId: String(req.params.staffProfileId),
        adminUserId: userId,
        basicSalary: req.body.basicSalary,
        allowances: req.body.allowances,
        deductionRatePercent: req.body.deductionRatePercent,
      });
      successHandler(res, {
        data,
        message: "Staff compensation updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

PayrollRouter.patch(
  "/compensation/:staffProfileId/eligibility",
  validatePermission(PermissionCode.PayrollManage),
  validate({ params: staffProfileIdParamSchema, body: setEligibilitySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await payrollService.setPayrollEligibility({
        tenantId,
        staffProfileId: String(req.params.staffProfileId),
        adminUserId: userId,
        isPayrollEligible: req.body.isPayrollEligible,
        excludedReason: req.body.excludedReason,
      });
      successHandler(res, {
        data,
        message: req.body.isPayrollEligible
          ? "Staff restored to payroll"
          : "Staff removed from payroll",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

PayrollRouter.post(
  "/run",
  validatePermission(PermissionCode.PayrollProcess),
  validate({ body: runPayrollSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { cycleMonth, cycleYear } = req.body;
      const summary = await payrollService.runPayroll({
        tenantId,
        adminUserId: userId,
        cycleMonth: String(cycleMonth),
        cycleYear: String(cycleYear),
      });
      successHandler(res, {
        data: summary,
        message: "Payroll processed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// ================= STAFF PROFILES =================
const StaffRouter = Router();

StaffRouter.get("/profiles", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const staff = await operationsUseCases.getStaffProfiles(tenantId, search);
    successHandler(res, { data: staff, message: "Staff profiles retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

StaffRouter.post("/profiles", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const profile = await operationsUseCases.createStaffProfile(tenantId, req.body);
    successHandler(res, { data: profile, message: "Staff profile created", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

StaffRouter.patch("/profiles/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const profile = await operationsUseCases.updateStaffProfile(tenantId, id, req.body);
    successHandler(res, { data: profile, message: "Staff profile updated", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= ROTA =================
const RotaRouter = Router();

RotaRouter.get("/shifts", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const shifts = await operationsUseCases.getStaffShifts(tenantId, search, status);
    successHandler(res, { data: shifts, message: "Duty roster shifts retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

RotaRouter.post("/shifts", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const shift = await operationsUseCases.scheduleShift(tenantId, req.body);
    successHandler(res, { data: shift, message: "Shift scheduled", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

RotaRouter.delete("/shifts/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    await operationsUseCases.deleteShift(tenantId, id);
    successHandler(res, { data: { success: true }, message: "Shift removed", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= ATTENDANCE & LEAVE =================
const AttendanceRouter = Router();

AttendanceRouter.get("/today", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const attendance = await operationsUseCases.getTodayAttendance(tenantId, search);
    successHandler(res, { data: attendance, message: "Today's attendance retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

AttendanceRouter.post("/clock-in", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const { staffName } = req.body;
    const record = await operationsUseCases.clockIn(tenantId, String(staffName));
    successHandler(res, { data: record, message: "Clocked in successfully", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

AttendanceRouter.post("/clock-out", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const { staffName } = req.body;
    const record = await operationsUseCases.clockOut(tenantId, String(staffName));
    successHandler(res, { data: record, message: "Clocked out successfully", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

AttendanceRouter.get("/leave", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const status = req.query.status ? String(req.query.status).trim() : undefined;
    const leaves = await operationsUseCases.getLeaveRequests(tenantId, search, status);
    successHandler(res, { data: leaves, message: "Leave requests retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

AttendanceRouter.post("/leave", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const leave = await operationsUseCases.applyLeave(tenantId, req.body);
    successHandler(res, { data: leave, message: "Leave application submitted", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

AttendanceRouter.patch("/leave/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status } = req.body;
    const leave = await operationsUseCases.updateLeaveStatus(tenantId, id, String(status));
    successHandler(res, { data: leave, message: `Leave status updated to ${status}`, statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= AUDIT LOGS =================
const AuditRouter = Router();

AuditRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const { action, entityType, limit, search } = req.query as any;
    const filter: { action?: string; entityType?: string; limit?: number; search?: string } = {};
    if (action) filter.action = String(action);
    if (entityType) filter.entityType = String(entityType);
    if (limit) filter.limit = Number(limit);
    if (search) filter.search = String(search).trim();

    const logs = await operationsUseCases.getAuditLogs(tenantId, filter);
    successHandler(res, { data: logs, message: "Audit logs retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= TENANT SETTINGS =================
const SettingsRouter = Router();

SettingsRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const settings = await operationsUseCases.getTenantSettings(tenantId);
    successHandler(res, { data: settings, message: "Tenant settings retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

SettingsRouter.patch("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const settings = await operationsUseCases.updateTenantSettings(tenantId, req.body);
    successHandler(res, { data: settings, message: "Tenant settings updated", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

// ================= PATIENT PORTAL =================
const PortalRouter = Router();

PortalRouter.get("/users", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const search = req.query.search ? String(req.query.search).trim() : undefined;
    const users = await operationsUseCases.getPortalUsers(tenantId, search);
    successHandler(res, { data: users, message: "Patient portal users retrieved", statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

PortalRouter.post("/invite", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const { patientId, email } = req.body;
    const user = await operationsUseCases.invitePatient(tenantId, String(patientId), String(email));
    successHandler(res, { data: user, message: "Patient invited to portal", statusCode: 201 });
  } catch (error) {
    next(error);
  }
});

PortalRouter.patch("/users/:id/access", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = (req.auth as AuthContext) || { tenantId: "default" };
    const id = String(req.params.id);
    const { status } = req.body;
    const user = await operationsUseCases.togglePortalAccess(tenantId, id, String(status));
    successHandler(res, { data: user, message: `Portal access status updated to ${status}`, statusCode: 200 });
  } catch (error) {
    next(error);
  }
});

export {
  OperationsRouter,
  TransfersRouter,
  NursingRouter,
  TheatreRouter,
  BloodBankRouter,
  ProcurementRouter,
  AssetsRouter,
  InsuranceRouter,
  PayrollRouter,
  StaffRouter,
  RotaRouter,
  AttendanceRouter,
  AuditRouter,
  AuditRouter as AuditLogRouter,
  SettingsRouter,
  SettingsRouter as TenantSettingsRouter,
  PortalRouter,
};
