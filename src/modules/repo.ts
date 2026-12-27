import { BcryptPasswordHasher } from "./auth/infrastructure/bcryptPasswordHasher";
import { JwtTokenService } from "./auth/infrastructure/jwtTokenService";
import { PrismaMembershipRepository } from "./member/infrastructure/prismaMembership.repository";
import { PrismaMembershipInviteRepository } from "./invite/infrastructure/prismaMembershipInvite.repository";

import { PrismaOtpRepository } from "./auth/infrastructure/prismaOtp.repository";
import { PrismaSessionRepository } from "./auth/infrastructure/prismaSession.repository";
import { PrismaTenantMembershipRepository } from "./member/infrastructure/prismaTenantMembership.repository";
import { PrismaUserRepository } from "./auth/infrastructure/prismaUser.repository";
import { PrismaLocationRepository } from "./location/infrastructure/prismaLocationRepository";
import { PrismaTenantRepository } from "./tenant/infrastructure/prismaTenant.repository";
import { PrismaMembershipInviteRole } from "./invite/infrastructure/prismaInviteRole.repository";
import { PrismaDepartmentRepository } from "./department/infrastructure/prismaDepartmentRepository";
import { PrismaRoleRepository } from "./role/infrastructure/prismaRole.respository";
import { PrismaStaffProfileRepository } from "./staffProfile/infrastructure/staffProfile.repository.prisma";
import { PrismaStaffAssignmentRepository } from "./staffAssignment/infrastructure/staffAssignment.repository.prisma";
import { PrismaStaffCredentialRepository } from "./staffCredential/infrastructure/staffCredential.repository.prisma";
import { PrismaTicketRepository } from "./ticket/infrastructure/prismaTicket.repository";
import { PrismaPatientRepository } from "./patient/infrastructure/prismaPatient.repository";
import { PrismaEmergencyContactRepository } from "./patient/infrastructure/emergencyContact.repository.prisma";
import { PrismaAllergyRepository } from "./patient/infrastructure/allergy.repository.prisma";
import { PrismaAppointmentRepository } from "./appointment/infrastructure/appointment.repository.prisma";
import { PrismaVitalSignRepository } from "./vitalSign/infrastrcuture/vitalSign.repository.prisma";
import { PrismaDiagnosesRepository } from "./diagnoses/infrastructure/prismaDiagnosesRepository";
import { PrismaEncounterRepository } from "./encounter/infrastructure/encounter.repository.prisma";
import { PrismaPaymentRepository } from "./payment/infrastructure/payment.repository.prisma";
import { PrismaPaymentWebhookEventRepository } from "./payment/infrastructure/PrismaPaymentWebhookEventRepository";
import { PrismaTenantSubscriptionRepository } from "./subscription/infrastructure/tenantSubscription.repository.prisma";
import { SubscriptionEntitlementService } from "./subscription/domain/subscriptionEntitlement.service";
import { PrismaTenantSubscriptionEventRepository } from "./subscription/infrastructure/tenantSubscriptionEvent.prisma-repository";
import { PrismaPrescriptionRepository } from "./prescription/infrastructure/prisma-prescription.repository";
import { PrismaMedicationRepository } from "./medication/infrastructure/prisma-medication.repository";
import { PrismaInventoryItemRepository } from "./inventory/infrastructure/prismaInventoryItemRepository";
import { PrismaPatientAccountRepository } from "./patientAccount/infrastructure/prismaPatientAccount.repository";
import { PrismaPatientSessionRepository } from "./patientAccount/infrastructure/prismaPatientSession.repository";
import { JwtPatientTokenService } from "./patientAccount/infrastructure/jwtPatientTokenService";
import { PrismaDashboardAnalyticsRepository } from "./dashboard/infrastructure/Prismadashboardanalyticsrepository";
import { CachedDashboardAnalyticsRepository } from "./dashboard/domain/Cacheddashboardanalyticsrepository";
import { PrismaRegionRepository } from "./region/infrastructure/prismaRegionRepository";
import { PrismaMemberRoleRepository } from "./memberRole/infrastructure/prismaMembershipRole.repository";
import { PrismaBedOccupancyRepository } from "./bedOccupancy/infrastructure/prismaBedOccupancy.repository";
import { PrismaAdmissionRepository } from "./admission/infrastructure/prismaAdmission.repository";
import { PrismaInvoiceRepository } from "./invoice/infrastructure/prismaInvoice.repository";

const userRepo = new PrismaUserRepository();
const membershipRepo = new PrismaMembershipRepository();
const membershipRoleRepo = new PrismaMemberRoleRepository();
const hasher = new BcryptPasswordHasher();
const session = new PrismaSessionRepository();
const token = new JwtTokenService();
const tenantMember = new PrismaTenantMembershipRepository();
const otpRepo = new PrismaOtpRepository();
const membershipInviteRepo = new PrismaMembershipInviteRepository();
const tenantRepo = new PrismaTenantRepository();
const inviteRepo = new PrismaMembershipInviteRepository();
const locationRepo = new PrismaLocationRepository();

const membershipRoleInviteRepo = new PrismaMembershipInviteRole();
const departmentRepo = new PrismaDepartmentRepository();
const roleRepo = new PrismaRoleRepository();
const staffProfileRepo = new PrismaStaffProfileRepository();
const staffAssignmentRepo = new PrismaStaffAssignmentRepository();
const staffCredentialRepo = new PrismaStaffCredentialRepository();
const ticketRepo = new PrismaTicketRepository();
const patientRepo = new PrismaPatientRepository();
const emergencyContactRepo = new PrismaEmergencyContactRepository();
const allergyRepo = new PrismaAllergyRepository();
const appointmentRepo = new PrismaAppointmentRepository();
const encounterRepo = new PrismaEncounterRepository();
const vitalSignRepo = new PrismaVitalSignRepository();
const diagnosesRepo = new PrismaDiagnosesRepository();
const paymentRepo = new PrismaPaymentRepository();
const paymentWebhookEventRepo = new PrismaPaymentWebhookEventRepository();
const subscriptionRepo = new PrismaTenantSubscriptionRepository();
const subscriptionEntitlementServiceRepo = new SubscriptionEntitlementService();
const tenantSubEventRepo = new PrismaTenantSubscriptionEventRepository();
const prescriptionRepo = new PrismaPrescriptionRepository();
const medicationRepo = new PrismaMedicationRepository();
const inventoryItemRepo = new PrismaInventoryItemRepository();
const patientAccountRepo = new PrismaPatientAccountRepository();
const patientSessionRepo = new PrismaPatientSessionRepository();
const patientToken = new JwtPatientTokenService();
const dashboardAnalyticRepo = new PrismaDashboardAnalyticsRepository();
import { PrismaRotaRepository } from "./rota/infrastructure/prismaRota.repository";
import { PrismaShiftRepository } from "./shift/infrastructure/prismaShift.repository";
import { PrismaAttendanceRepository } from "./attendance/infrastructure/prismaAttendance.repository";
import { PrismaEodRepository } from "./eod/infrastructure/prismaEod.repository";
import { PrismaTimesheetRepository } from "./timesheet/infrastructure/prismaTimesheet.repository";

const regionRepo = new PrismaRegionRepository();
const bedOccupancyRepo = new PrismaBedOccupancyRepository();
const admissionRepo = new PrismaAdmissionRepository();
const invoiceRepo = new PrismaInvoiceRepository();
const rotaRepo = new PrismaRotaRepository();
const shiftRepo = new PrismaShiftRepository();
const attendanceRepo = new PrismaAttendanceRepository();
const eodRepo = new PrismaEodRepository();
const timesheetRepo = new PrismaTimesheetRepository();

export {
  regionRepo,
  dashboardAnalyticRepo,
  userRepo,
  membershipInviteRepo,
  membershipRepo,
  otpRepo,
  token,
  tenantMember,
  session,
  hasher,
  tenantRepo,
  inviteRepo,
  locationRepo,
  membershipRoleInviteRepo,
  departmentRepo,
  roleRepo,
  staffAssignmentRepo,
  staffCredentialRepo,
  ticketRepo,
  staffProfileRepo,
  patientRepo,
  emergencyContactRepo,
  allergyRepo,
  appointmentRepo,
  encounterRepo,
  vitalSignRepo,
  diagnosesRepo,
  paymentRepo,
  paymentWebhookEventRepo,
  subscriptionRepo,
  subscriptionEntitlementServiceRepo,
  tenantSubEventRepo,
  prescriptionRepo,
  medicationRepo,
  inventoryItemRepo,
  patientAccountRepo,
  patientSessionRepo,
  patientToken,
  membershipRoleRepo,
  bedOccupancyRepo,
  admissionRepo,
  invoiceRepo,
  rotaRepo,
  shiftRepo,
  attendanceRepo,
  eodRepo,
  timesheetRepo,
};
