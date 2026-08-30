import { SessionRevokedReason } from "../../../generated/prisma/enums";

export interface PatientSessionProps {
  id: string;
  jti: string;
  currentTokenHash: string;
  patientAccountId: string;
  userAgent?: string | null;
  ipAddress?: string | null;
  createdAt: Date;
  lastUsedAt: Date;
  expiresAt: Date;
  revokedAt?: Date | null;
  revokedReason: SessionRevokedReason | null;
}

export class PatientSession {
  private constructor(private props: PatientSessionProps) {}

  static reconstitute(props: PatientSessionProps): PatientSession {
    return new PatientSession(props);
  }

  isValid(now: Date): boolean {
    return !this.props.revokedAt && this.props.expiresAt > now;
  }

  matchesTokenHash(hash: string): boolean {
    return this.props.currentTokenHash === hash;
  }

  get id() {
    return this.props.id;
  }
  get jti() {
    return this.props.jti;
  }
  get patientAccountId() {
    return this.props.patientAccountId;
  }
  get currentTokenHash() {
    return this.props.currentTokenHash;
  }
  get isActive() {
    return !this.props.revokedAt && this.props.expiresAt > new Date();
  }
  get revokedReason(): SessionRevokedReason | null {
    return this.props.revokedReason;
  }

  toProps(): PatientSessionProps {
    return { ...this.props };
  }
}
