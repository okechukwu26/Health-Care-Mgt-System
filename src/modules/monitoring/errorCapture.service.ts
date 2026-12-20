import { Request } from "express";
import { v7 as uuidv7 } from "uuid";
import { prisma } from "../../shared/kernel/prisma";
import { AuthContext } from "../../types/express";

const PATIENT_ROUTE_PREFIXES = [
  "/api/v1/patients",
  "/api/v1/patient-auth",
  "/api/v1/encounters",
  "/api/v1/prescriptions",
  "/api/v1/vital-signs",
  "/api/v1/diagnoses",
  "/api/v1/admissions",
  "/api/v1/bed-occupancies",
  "/api/v1/allergies",
  "/api/v1/emergency-contacts",
  "/api/v1/diagnostic",
  "/api/v1/compliance",
  "/api/v1/transfers",
];

const SENSITIVE_KEYS = new Set([
  "password",
  "oldpassword",
  "newpassword",
  "token",
  "refreshtoken",
  "accesstoken",
  "authorization",
  "secret",
  "mfacode",
  "code",
  "nin",
  "bvn",
  "ssn",
  "phone",
  "email",
]);

export function isPatientRoute(url: string): boolean {
  const lower = url.toLowerCase();
  return PATIENT_ROUTE_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

export function sanitizePayload(value: unknown, depth = 0): unknown {
  if (value === null || value === undefined) return undefined;
  if (depth > 4) return "[Truncated]";
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => sanitizePayload(item, depth + 1));
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEYS.has(k.toLowerCase())) {
        out[k] = "[REDACTED]";
      } else {
        out[k] = sanitizePayload(v, depth + 1);
      }
    }
    return out;
  }
  if (typeof value === "string" && value.length > 500) {
    return `${value.slice(0, 500)}...[truncated]`;
  }
  return value;
}

export async function captureErrorLog(
  err: Error,
  req: Request,
  statusCode: number,
): Promise<void> {
  if (statusCode < 500) return;

  try {
    const auth = req.auth as AuthContext | undefined;
    const route = (req.originalUrl || req.path || "/").split("?")[0]?.slice(0, 512) ?? "/";
    const sanitizedBody = isPatientRoute(route)
      ? null
      : (sanitizePayload(req.body) as object | undefined) ?? null;

    await prisma.errorLog.create({
      data: {
        id: uuidv7(),
        tenantId: auth?.tenantId ?? null,
        userId: req.platformAdmin ? null : (auth?.userId ?? null),
        method: req.method.toUpperCase().slice(0, 16),
        route,
        statusCode,
        message: (err.message || "Internal server error").slice(0, 4000),
        stack: err.stack ? err.stack.slice(0, 16000) : null,
        ...(sanitizedBody ? { sanitizedBody } : {}),
        requestId: (req.headers["x-request-id"] as string | undefined)?.slice(0, 64) ?? null,
      },
    });
  } catch {
    // Never mask original error response if ErrorLog insert fails
  }
}
