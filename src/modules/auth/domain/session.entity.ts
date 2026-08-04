import { SessionRevokedReason } from "../../../generated/prisma/enums";

export interface SessionProps {
  id: string;
  jti: string;
  currentTokenHash: string;
  userId: string;
  tenantId: string;
  userAgent?: string | null;
  ipAddress?: string | null;
  createdAt: Date;
  lastUsedAt: Date;
  expiresAt: Date;
  revokedAt?: Date | null;
  revokedReason?: SessionRevokedReason | null;
}

export class Session {
  private constructor(private props: SessionProps) {}

  static reconstitute(props: SessionProps): Session {
    return new Session(props);
  }

  get id() {
    return this.props.id;
  }
  get jti() {
    return this.props.jti;
  }
  get userId() {
    return this.props.userId;
  }
  get tenantId() {
    return this.props.tenantId;
  }
  get currentTokenHash() {
    return this.props.currentTokenHash;
  }
  get isActive() {
    return !this.props.revokedAt && this.props.expiresAt > new Date();
  }

  toProps(): SessionProps {
    return { ...this.props };
  }
}
