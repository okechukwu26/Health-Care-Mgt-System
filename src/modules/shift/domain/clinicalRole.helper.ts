// src/modules/shift/domain/clinicalRole.helper.ts

export const CLINICAL_KEYWORDS_REGEX =
  /doctor|physician|surgeon|consultant|specialist|resident|medical|medic\b|nurse|matron|midwife|pharmacist|pharmacy|lab\b|laboratory|pathologist|radiolog|radiograph|sonograph|anesthet|therapist|physiotherapist|clinical|triage|paramedic|hca\b|healthcare\s*assistant/i;

export const ADMIN_KEYWORDS_REGEX =
  /super\s*admin|administrator|admin\b|billing|cashier|accountant|receptionist|human\s*resource|hr\s*manager|it\s*support|maintenance|security|housekeeping|inventory/i;

export interface ResolvedClinicalInfo {
  isEligibleForShift: boolean;
  isClinicianForPatient: boolean;
  isDoctor: boolean;
  clinicalRole: string;
}

/**
 * Evaluates whether a facility membership is clinical staff (Doctor, Nurse, etc.)
 * and determines their proper clinical role for shift assignments and clinician assignments.
 * Pure administrators (SUPERADMIN, ADMIN, etc.) are excluded unless they also possess
 * a medical/clinical role, title, or specialty (e.g. a Doctor who is also Super Admin).
 */
export function resolveStaffClinicalInfo(membership: any): ResolvedClinicalInfo {
  if (!membership) {
    return {
      isEligibleForShift: false,
      isClinicianForPatient: false,
      isDoctor: false,
      clinicalRole: "Clinical Staff",
    };
  }

  const roles: Array<{ code?: string | null; name: string }> =
    membership.roles?.map((r: any) => r.role).filter(Boolean) || [];

  const roleCodes = roles.map((r) => (r.code || "").toUpperCase());
  const roleNames = roles.map((r) => r.name);
  const jobTitle = (membership.staffProfile?.jobTitle || "").trim();
  const specialty = (membership.staffProfile?.specialty || "").trim();
  const licenseNumber = (membership.staffProfile?.licenseNumber || "").trim();

  const combinedTitleAndSpecialty = `${jobTitle} ${specialty}`.trim();
  const allText = `${roleCodes.join(" ")} ${roleNames.join(" ")} ${combinedTitleAndSpecialty}`.trim();

  // Find any clinical role among their assigned roles
  const clinicalRoleObj = roles.find((r) => {
    const code = (r.code || "").toUpperCase();
    const name = r.name.toLowerCase();
    if (
      [
        "DOCTOR",
        "NURSE",
        "WARD_NURSE",
        "THEATRE_NURSE",
        "PHARMACIST",
        "LAB_TECH",
        "LAB_MANAGER",
        "RADIOLOGIST",
        "BLOOD_BANK_OFFICER",
      ].includes(code)
    ) {
      return true;
    }
    return CLINICAL_KEYWORDS_REGEX.test(name);
  });

  const hasClinicalRole = Boolean(clinicalRoleObj);
  const hasClinicalTitleOrSpecialty =
    CLINICAL_KEYWORDS_REGEX.test(combinedTitleAndSpecialty) ||
    Boolean(licenseNumber);

  const isDoctor =
    roleCodes.includes("DOCTOR") ||
    roles.some((r) =>
      /doctor|physician|surgeon|consultant|specialist|pediatrician|cardiologist|gynecologist|obstetrician|oncologist|orthopedic|neurologist|psychiatrist|dermatologist|pathologist|gp\b|general\s*practitioner|resident\b/i.test(
        r.name,
      ),
    ) ||
    /doctor|physician|surgeon|consultant|specialist|pediatrician|cardiologist|gynecologist|obstetrician|oncologist|orthopedic|neurologist|psychiatrist|dermatologist|pathologist|gp\b|general\s*practitioner|resident\b/i.test(
      combinedTitleAndSpecialty,
    );

  const isEligibleForShift =
    hasClinicalRole || hasClinicalTitleOrSpecialty || isDoctor;

  const isClinicianForPatient =
    isDoctor ||
    (isEligibleForShift &&
      /nurse|clinical\s*officer|practitioner|matron|midwife/i.test(
        allText,
      ));

  // Determine what role string to display:
  // If they are a doctor or clinical staff, show their clinical role/job title, NEVER "Super Admin" or "Admin"
  let displayRole = "Clinical Staff";
  if (isDoctor) {
    if (jobTitle && CLINICAL_KEYWORDS_REGEX.test(jobTitle)) {
      displayRole = jobTitle;
    } else if (specialty) {
      displayRole = `Doctor (${specialty})`;
    } else {
      displayRole = clinicalRoleObj?.name || "Doctor";
    }
  } else if (clinicalRoleObj) {
    displayRole = clinicalRoleObj.name;
  } else if (jobTitle && CLINICAL_KEYWORDS_REGEX.test(jobTitle)) {
    displayRole = jobTitle;
  } else if (specialty) {
    displayRole = specialty;
  }

  return {
    isEligibleForShift,
    isClinicianForPatient,
    isDoctor,
    clinicalRole: displayRole,
  };
}
