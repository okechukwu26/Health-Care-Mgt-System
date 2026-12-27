import { PrismaClient, Prisma } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { AsyncLocalStorage } from "node:async_hooks";
import { currentTenantIdOrUndefined } from "./tenantContext";
import { ForbiddenError } from "../../errors";

const dbUrl = new URL(
  process.env.DATABASE_URL || "mysql://localhost:3306/healthcare_mgt_system",
);
const isLocal = ["localhost", "127.0.0.1"].includes(dbUrl.hostname);

const allowPublicKeyRetrieval =
  isLocal || dbUrl.searchParams.get("allowPublicKeyRetrieval") === "true";

const adapter = new PrismaMariaDb({
  host: dbUrl.hostname,
  port: Number(dbUrl.port || 3306),
  user: decodeURIComponent(dbUrl.username),
  password: decodeURIComponent(dbUrl.password),
  database: dbUrl.pathname.slice(1),
  ...(isLocal ? { ssl: false } : { ssl: { rejectUnauthorized: true } }),
  allowPublicKeyRetrieval,
  connectTimeout: 10_000,
  connectionLimit: 10,
});

const basePrisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});

/**
 * Models that carry a mandatory `tenantId` column and are automatically
 * scoped whenever `tenantScope` AsyncLocalStorage context is active.
 */
export const TENANT_SCOPED_MODELS = new Set<string>([
  "Patient",
  "PatientAccount",
  "EmergencyContact",
  "Allergy",
  "InsurancePolicy",
  "Encounter",
  "VitalSign",
  "Diagnoses",
  "Prescription",
  "PrescriptionItem",
  "DispenseRecord",
  "DispenseItem",
  "Appointment",
  "AppointmentChangeRequest",
  "Admission",
  "BedOccupancy",
  "Invoice",
  "InvoiceItem",
  "Payment",
  "LabOrder",
  "LabOrderItem",
  "RadiologyOrder",
  "RadiologyOrderItem",
  "StaffProfile",
  "StaffAssignment",
  "StaffCredential",
  "Location",
  "Department",
  "Ward",
  "Room",
  "Bed",
  "Role",
  "AuditLog",
  "Notification",
  "FileAttachment",
  "BreakGlassAccess",
  "TenantEncryptionKey",
  "PatientConsent",
  "DataSubjectRequest",
  "RetentionPolicy",
  "DataBreachIncident",
  "Ticket",
  "TicketComment",
  "TicketAttachment",
  "TicketTag",
  "TicketTagAssignment",
  "StaffCompensation",
  "PayrollCycle",
  "PayrollEntry",
]);

export function applyTenantFilterToArgs(
  model: string,
  operation: string,
  args: any,
  tenantId: string,
): any {
  if (!TENANT_SCOPED_MODELS.has(model)) return args;

  const nextArgs = args ? { ...args } : {};

  if (
    operation === "findMany" ||
    operation === "findFirst" ||
    operation === "findFirstOrThrow" ||
    operation === "count" ||
    operation === "aggregate" ||
    operation === "groupBy" ||
    operation === "updateMany" ||
    operation === "deleteMany"
  ) {
    const where = { ...(nextArgs.where ?? {}) };
    if (where.tenantId && where.tenantId !== tenantId) {
      throw new ForbiddenError(`Cross-tenant access denied for ${model}`);
    }
    where.tenantId = tenantId;
    nextArgs.where = where;
  } else if (operation === "create") {
    const data = { ...(nextArgs.data ?? {}) };
    if (data.tenantId && data.tenantId !== tenantId) {
      throw new ForbiddenError(`Cross-tenant write denied for ${model}`);
    }
    data.tenantId = tenantId;
    nextArgs.data = data;
  } else if (operation === "createMany") {
    if (Array.isArray(nextArgs.data)) {
      nextArgs.data = nextArgs.data.map((row: any) => {
        if (row.tenantId && row.tenantId !== tenantId) {
          throw new ForbiddenError(`Cross-tenant write denied for ${model}`);
        }
        return { ...row, tenantId };
      });
    }
  } else if (operation === "update" || operation === "delete") {
    const where = { ...(nextArgs.where ?? {}) };
    if (where.tenantId && where.tenantId !== tenantId) {
      throw new ForbiddenError(`Cross-tenant mutation denied for ${model}`);
    }
    nextArgs.where = { ...where, tenantId };
  }

  return nextArgs;
}

const extendedPrisma = basePrisma.$extends({
  query: {
    $allModels: {
      async $allOperations({ model, operation, args, query }) {
        if (process.env.ENABLE_CENTRAL_TENANT_SCOPING === "false") {
          return query(args);
        }
        const tenantId = currentTenantIdOrUndefined();
        if (!tenantId || !model) {
          return query(args);
        }
        const scopedArgs = applyTenantFilterToArgs(
          model,
          operation,
          args,
          tenantId,
        );
        return query(scopedArgs);
      },
    },
  },
});

export const prisma = extendedPrisma as unknown as PrismaClient;

type Executor = PrismaClient | Prisma.TransactionClient;
const txStorage = new AsyncLocalStorage<Executor>();

export function db(): Executor {
  return txStorage.getStore() ?? prisma;
}

export async function runInTransaction<T>(work: () => Promise<T>): Promise<T> {
  return prisma.$transaction((tx) => txStorage.run(tx, work), {
    timeout: 60000,
  });
}

export async function disconnectPrisma(): Promise<void> {
  await basePrisma.$disconnect();
}
