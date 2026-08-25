import express from "express";
import http from "http";
import helmet from "helmet";
import cors from "cors";
import { swaggerDocs } from "./util/swagger";
import { errorHandler } from "./shared/middleware/errorHandler";
import { registerEventHandlers } from "./shared/kernel/registerEventHandler";
import { authenticate } from "./shared/middleware/auth.middleware";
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
import { patientRouter } from "./modules/patient/patient.routes";
import { EmergencyContactRouter } from "./modules/patient/emergencyContact.routes";
import { AllergyRouter } from "./modules/patient/allergy.routes";
import { AppointmentRouter } from "./modules/appointment/appointment.routes";
import { EncounterRouter } from "./modules/encounter/encounter.routes";
import { PaymentRouter } from "./modules/payment/payment.routes";
import { PaystackWebhookRouter } from "./modules/subscription/subscription.webhook.router";
import { TenantSubscriptionEventRouter } from "./modules/subscription/subscription.routes";
import { PrescriptionRouter } from "./modules/prescription/prescription.routes";
import { MedicationRouter } from "./modules/medication/medication.routes";

const app = express();
const server = http.createServer(app);
app.set("trust proxy", 1);
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      styleSrc: ["'self'"],
    },
  }),
);
registerEventHandlers();
swaggerDocs(app, Number(process.env.PORT || 5005));
app.use(cors());
app.use(
  "/webhook/paystack",
  express.raw({ type: "application/json" }),
  PaystackWebhookRouter,
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api/v1/auth", authPublicRoutes);
app.use("/api/v1/tenant", tenantRoutes);
app.use("/api/v1/invite", PublicInviteRouter);
app.use(authenticate, tenantScope);
app.use("/api/v1", authProtectedRoutes);
app.use("/api/v1/locations", LocationRouter);
app.use("/api/v1/invite", InviteRouter);
app.use("/api/v1/membership", MembershipRouter);
app.use("/api/v1/departments", DepartmentRouter);
app.use("/api/v1/role", RoleRouter);
app.use("/api/v1/staff-assignment", StaffAssignmentRouter);
app.use("/api/v1/staff-profile", StaffProfileRouter);
app.use("/api/v1/patients", patientRouter);
app.use("/api/v1/emergency-contacts", EmergencyContactRouter);
app.use("/api/v1/allergies", AllergyRouter);
app.use("/api/v1/appointments", AppointmentRouter);
app.use("/api/v1/encounters", EncounterRouter);
app.use("/api/v1/payment", PaymentRouter);
app.use("/api/v1/subscription-event", TenantSubscriptionEventRouter);
app.use("/api/v1/prescriptions", PrescriptionRouter);
app.use("/api/v1/medications", MedicationRouter);
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use(errorHandler as unknown as express.ErrorRequestHandler);
export { server, app };
