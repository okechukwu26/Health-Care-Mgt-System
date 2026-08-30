export interface PatientAuthTokenPayload {
  type: "patient";
  tenantId: string;
  patientAccountId: string;
  patientId: string;
  jti: string;
}

export interface PatientTokenService {
  signAccess(payload: PatientAuthTokenPayload): string;
  signRefresh(payload: PatientAuthTokenPayload): string;
  verify(token: string): PatientAuthTokenPayload;
  getRefreshExpiry(): Date;
}
