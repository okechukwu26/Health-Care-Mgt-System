import express, { NextFunction, Request, Response } from "express";
import http from "http";
import helmet from "helmet";
import cors from "cors";
import { swaggerDocs } from "./util/swagger";
import { errorHandler } from "./shared/middleware/errorHandler";
import { createRateLimiter } from "./shared/middleware/rateLimit";
import { registerEventHandlers } from "./shared/kernel/registerEventHandler";
import { authenticate } from "./shared/middleware/auth.middleware";
import {
  authenticatePlatformAdmin,
  authenticateUserOrPlatformAdmin,
} from "./shared/middleware/platformAdminAuth.middleware";
import { tenantScope } from "./shared/middleware/tenantScope.middleware";
import { authProtectedRoutes, authPublicRoutes } from "./modules/auth";
import { tenantRoutes } from "./modules/tenant";
import { LocationRouter } from "./modules/location/location.routes";
import {
  InviteRouter,
  PublicInviteRouter,
} from "./modules/invite/invite.routes";
import { MembershipRouter } from "./modules/member/member.routes";
import { DepartmentRouter } from "./modules/department/department.routes";
import { RoleRouter } from "./modules/role/role.routes";
import { StaffAssignmentRouter } from "./modules/staffAssignment/staffAssignment.routes";
import { StaffProfileRouter } from "./modules/staffProfile/staff.routes";
import { StaffCredentialRouter } from "./modules/staffCredential/staffCredential.routes";
import { ComplianceRouter } from "./modules/compliance/compliance.routes";
import { TicketRouter } from "./modules/ticket/ticket.routes";
import { requestMetricsMiddleware } from "./modules/monitoring/metrics.middleware";
import { MonitoringRouter } from "./modules/monitoring/monitoring.routes";
import { AdminAnalyticsRouter } from "./modules/adminAnalytics/adminAnalytics.routes";
import {
  AdminOperationsPublicRouter,
  AdminOperationsRouter,
} from "./modules/adminOperations/adminOperations.routes";
import { PlatformAdminRouter } from "./modules/platformAdmin/platformAdmin.routes";
import { patientRouter } from "./modules/patient/patient.routes";
import { EmergencyContactRouter } from "./modules/patient/emergencyContact.routes";
import { AllergyRouter } from "./modules/patient/allergy.routes";
import { AppointmentRouter } from "./modules/appointment/appointment.routes";
import { EncounterRouter } from "./modules/encounter/encounter.routes";
import { PaymentRouter } from "./modules/payment/payment.routes";
import {
  PaystackWebhookRouter,
  FlutterwaveWebhookRouter,
  StripeWebhookRouter,
} from "./modules/subscription/subscription.webhook.router";
import { TenantSubscriptionEventRouter } from "./modules/subscription/subscription.routes";
import { PlanPublicRouter } from "./modules/subscription/plan.public.routes";
import { PrescriptionRouter } from "./modules/prescription/prescription.routes";
import { MedicationRouter } from "./modules/medication/medication.routes";
import { UploadRouter } from "./modules/image/upload.routes";
import { NotFoundError } from "./errors";
import { InventoryRouter } from "./modules/inventory/inventory.routes";
import { PatientAccountRouter } from "./modules/patientAccount/patientAccount.routes";
import {
  PatientAuthRouter,
  PatientProtectedRouter,
} from "./modules/patientAccount/patientAuth.routes";
import { authenticatePatient } from "./shared/middleware/patientAuth.middleware";
import { DashboardRouter } from "./modules/dashboard/dashboard.routes";
import { RegionRouter } from "./modules/region/region.routes";
import { MembershipRoleRouter } from "./modules/memberRole/memberRole.routes";
import { BedOccupancyRouter } from "./modules/bedOccupancy/bedOccupancy.routes";
import { AdmissionRouter } from "./modules/admission/admission.routes";
import { InvoiceRouter } from "./modules/invoice/invoice.routes";
import { WardRouter, RoomRouter, BedRouter } from "./modules/ward/ward.routes";
import { DiagnosticRouter } from "./modules/diagnostic/diagnostic.routes";
import { TenantConnectionRouter } from "./modules/tenantConnection/tenantConnection.routes";
import { PatientTransferRouter } from "./modules/patientTransfer/patientTransfer.routes";
import {
  NursingRouter,
  TheatreRouter,
  BloodBankRouter,
  ProcurementRouter,
  AssetsRouter,
  PayrollRouter,
  SettingsRouter,
} from "./modules/operations/operations.routes";
import { RotaRouter } from "./modules/rota";
import { ShiftRouter } from "./modules/shift";
import { AttendanceRouter } from "./modules/attendance";
import { EodRouter } from "./modules/eod";
import { TimesheetRouter } from "./modules/timesheet";
import { LeaveRouter } from "./modules/leave";
import { CalendarRouter } from "./modules/calendar";

const app = express();
const server = http.createServer(app);
app.get("/health", (_req, res) => {
  res.status(200).send("ok");
});
app.set("trust proxy", 1);
app.use(requestMetricsMiddleware);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        styleSrc: ["'self'"],
      },
    },
  }),
);
registerEventHandlers();
if (process.env.NODE_ENV !== "production") {
  swaggerDocs(app, Number(process.env.PORT || 5005));
}
const corsOrigins = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

function isCorsOriginAllowed(origin: string): boolean {
  const normalized = origin.replace(/\/+$/, "");
  return corsOrigins.some((allowed) => {
    if (allowed === normalized) return true;
    // Support subdomain wildcards like https://*.netlify.app
    if (allowed.includes("*")) {
      const escaped = allowed
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, "[^.]+");
      return new RegExp(`^${escaped}$`).test(normalized);
    }
    return false;
  });
}

app.use(
  cors({
    origin(origin, callback) {
      // Allow mobile apps (React Native/iOS/Android), curl, and server-to-server calls with no Origin header
      if (!origin || process.env.NODE_ENV !== "production") {
        callback(null, true);
        return;
      }
      if (isCorsOriginAllowed(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  }),
);
app.use(
  "/webhook/paystack",
  express.raw({ type: "application/json" }),
  PaystackWebhookRouter,
);
app.use(
  "/webhook/flutterwave",
  express.raw({ type: "application/json" }),
  FlutterwaveWebhookRouter,
);
app.use(
  "/webhook/stripe",
  express.raw({ type: "application/json" }),
  StripeWebhookRouter,
);
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(express.json({ limit: "1mb" }));
const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 60,
});
app.use("/api/v1/auth", authRateLimiter, authPublicRoutes);
app.use("/api/v1/plans", PlanPublicRouter);
app.use("/api/v1/patient-auth", authRateLimiter, PatientAuthRouter);
app.use("/api/v1/patient-portal", authenticatePatient, PatientProtectedRouter);
app.use("/api/v1/tenant", authRateLimiter, tenantRoutes);
app.use("/api/v1/invite", authRateLimiter, PublicInviteRouter);
app.use("/api/v1/platform-admin", authRateLimiter, PlatformAdminRouter);
app.use("/api/v1/admin/operations/public", AdminOperationsPublicRouter);
app.use(
  "/api/v1/admin/monitoring",
  authenticatePlatformAdmin,
  tenantScope,
  MonitoringRouter,
);
app.use(
  "/api/v1/admin/analytics",
  authenticatePlatformAdmin,
  tenantScope,
  AdminAnalyticsRouter,
);
app.use(
  "/api/v1/admin/operations",
  authenticatePlatformAdmin,
  tenantScope,
  AdminOperationsRouter,
);
app.use(
  "/api/v1/tickets",
  authenticateUserOrPlatformAdmin,
  tenantScope,
  TicketRouter,
);
app.use(authenticate, tenantScope);
app.use("/api/v1/patient-accounts", PatientAccountRouter);
app.use("/api/v1", authProtectedRoutes);
app.use("/api/v1/locations", LocationRouter);
app.use("/api/v1/wards", WardRouter);
app.use("/api/v1/rooms", RoomRouter);
app.use("/api/v1/beds", BedRouter);
app.use("/api/v1/diagnostics", DiagnosticRouter);
app.use("/api/v1/transfers", PatientTransferRouter);
app.use("/api/v1/tenant-connections", TenantConnectionRouter);
app.use("/api/v1/nursing", NursingRouter);
app.use("/api/v1/theatre", TheatreRouter);
app.use("/api/v1/blood-bank", BloodBankRouter);
app.use("/api/v1/procurement", ProcurementRouter);
app.use("/api/v1/assets", AssetsRouter);
app.use("/api/v1/payroll", PayrollRouter);
app.use("/api/v1/tenant-settings", SettingsRouter);
// Operations routes backed by in-process demo arrays are deliberately not
// mounted. Re-enable each route only after its tenant-scoped Prisma model and
// repository are implemented.
app.use("/api/v1/rota", RotaRouter);
app.use("/api/v1/shifts", ShiftRouter);
app.use("/api/v1/attendance", AttendanceRouter);
app.use("/api/v1/eod", EodRouter);
app.use("/api/v1/timesheets", TimesheetRouter);
app.use("/api/v1/leave", LeaveRouter);
app.use("/api/v1/calendar", CalendarRouter);
app.use("/api/v1/invite", InviteRouter);
app.use("/api/v1/membership", MembershipRouter);
app.use("/api/v1/membershipRole", MembershipRoleRouter);
app.use("/api/v1/departments", DepartmentRouter);
app.use("/api/v1/role", RoleRouter);
app.use("/api/v1/staff-assignment", StaffAssignmentRouter);
app.use("/api/v1/staff-profile", StaffProfileRouter);
app.use("/api/v1/staff-credentials", StaffCredentialRouter);
app.use("/api/v1/compliance", ComplianceRouter);
app.use("/api/v1/patients", patientRouter);
app.use("/api/v1/emergency-contacts", EmergencyContactRouter);
app.use("/api/v1/allergies", AllergyRouter);
app.use("/api/v1/appointments", AppointmentRouter);
app.use("/api/v1/encounters", EncounterRouter);
app.use("/api/v1/payment", PaymentRouter);
app.use("/api/v1/subscription-event", TenantSubscriptionEventRouter);
app.use("/api/v1/prescriptions", PrescriptionRouter);
app.use("/api/v1/medications", MedicationRouter);
app.use("/api/v1/upload", UploadRouter);
app.use("/api/v1/inventory", InventoryRouter);
app.use("/api/v1/bed-occupancies", BedOccupancyRouter);
app.use("/api/v1/admissions", AdmissionRouter);
app.use("/api/v1/invoices", InvoiceRouter);
app.use("/api/v1/dashboard", DashboardRouter);
app.use("/api/v1/region", RegionRouter);
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.all(
  "/{*splat}",
  async (req: Request, res: Response, next: NextFunction) => {
    next(new NotFoundError("Route not found"));
  },
);
app.use(errorHandler as unknown as express.ErrorRequestHandler);
export { server, app };
