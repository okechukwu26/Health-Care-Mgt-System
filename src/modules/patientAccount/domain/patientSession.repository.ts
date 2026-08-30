import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { PatientSession } from "./patientSession.entity";

export interface CreatePatientSessionWithEvictionInput {
  patientAccountId: string;
  jti: string;
  currentTokenHash: string;
  expiresAt: Date;
  userAgent?: string;
  ipAddress?: string;
  maxConcurrent: number;
}

export interface RotatePatientSessionInput {
  sessionId: string;
  newJti: string;
  newTokenHash: string;
  newExpiresAt: Date;
}

export interface PatientSessionRepository {
  findById(id: string): Promise<PatientSession | null>;
  findByJti(jti: string): Promise<PatientSession | null>;
  createWithEviction(
    input: CreatePatientSessionWithEvictionInput,
  ): Promise<PatientSession>;
  rotate(input: RotatePatientSessionInput): Promise<PatientSession>;
  revoke(sessionId: string, reason: SessionRevokedReason): Promise<void>;
  revokeAllForAccount(
    patientAccountId: string,
    reason: SessionRevokedReason,
  ): Promise<void>;
  touchLastUsed(sessionId: string): Promise<void>;
}
