export interface PatientAuthTokenPayload {
  type: "patient";
  tokenType: "access" | "refresh";
  tenantId: string;
  patientAccountId: string;
  patientId: string;
  jti: string;
}

export interface PatientTokenService {
  signAccess(payload: Omit<PatientAuthTokenPayload, "tokenType">): string;
  signRefresh(payload: Omit<PatientAuthTokenPayload, "tokenType">): string;
  verifyAccess(token: string): PatientAuthTokenPayload;
  verifyRefresh(token: string): PatientAuthTokenPayload;
  getRefreshExpiry(): Date;
}
