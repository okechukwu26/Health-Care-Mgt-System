import { RbacContext } from "./rbac-policy.service";
import { PermissionCode } from "../role/permission.enum";

export function maskPhone(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const clean = phone.trim();
  if (clean.length <= 4) return "****";
  return `${"*".repeat(clean.length - 4)}${clean.slice(-4)}`;
}

export function maskEmail(email: string | null | undefined): string | null {
  if (!email) return null;
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  const prefix = local.slice(0, Math.min(2, local.length));
  return `${prefix}***@${domain}`;
}

export function maskIdentifier(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.length <= 4) return "****";
  return `${"*".repeat(value.length - 4)}${value.slice(-4)}`;
}

/**
 * Returns a field-allowlisted Patient DTO based on caller permissions and
 * whether the call is a list/search (masked by default) vs explicit view.
 */
export function toPatientDto(
  patient: any,
  ctx: RbacContext,
  options: { isList?: boolean; nationalIdPlain?: string | null } = {},
) {
  const canDemographics =
    ctx.isSuperAdmin ||
    ctx.permissions.has(PermissionCode.PatientRead) ||
    ctx.permissions.has(PermissionCode.PatientUpdate);
  const canClinical =
    ctx.isSuperAdmin ||
    ctx.permissions.has(PermissionCode.PatientMedicalRecordRead) ||
    ctx.permissions.has(PermissionCode.EncounterRead);

  const mask = Boolean(options.isList);

  const dto: Record<string, unknown> = {
    id: patient.id,
    tenantId: patient.tenantId,
    medicalRecordNo: patient.medicalRecordNo,
    firstName: patient.firstName,
    lastName: patient.lastName,
    otherNames: patient.otherNames ?? null,
    status: patient.status,
    primaryLocationId: patient.primaryLocationId ?? null,
  };

  if (canDemographics) {
    dto.dateOfBirth = patient.dateOfBirth ?? null;
    dto.sex = patient.sex;
    dto.gender = patient.gender;
    dto.phone = mask ? maskPhone(patient.phone) : (patient.phone ?? null);
    dto.email = mask ? maskEmail(patient.email) : (patient.email ?? null);
    dto.address = mask ? null : (patient.address ?? null);
    dto.city = patient.city ?? null;
    dto.stateProvince = patient.stateProvince ?? null;
    dto.country = patient.country ?? null;
    if (options.nationalIdPlain !== undefined) {
      dto.nationalId = mask
        ? maskIdentifier(options.nationalIdPlain)
        : options.nationalIdPlain;
    }
  }

  if (canClinical) {
    dto.bloodGroup = patient.bloodGroup ?? null;
    dto.genotype = patient.genotype ?? null;
  }

  return dto;
}
