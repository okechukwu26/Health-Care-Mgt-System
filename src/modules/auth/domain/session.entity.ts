import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { v7 as uuidv7 } from "uuid";
import { hashToken } from "../../../shared/kernel/hashToken";
export interface SessionProps {
  id: string;
  jti: string;
  currentTokenHash: string;
  userId: string;
  membershipId: string;

  userAgent?: string | null;
  ipAddress?: string | null;
  createdAt: Date;
  lastUsedAt: Date;
  expiresAt: Date;
  revokedAt?: Date | null;
  revokedReason: SessionRevokedReason | null;
}

export class Session {
  private constructor(private props: SessionProps) {}

  static reconstitute(props: SessionProps): Session {
    return new Session(props);
  }
  isValid(now: Date): boolean {
    return !this.props.revokedAt && this.props.expiresAt > now;
  }
  matchesTokenHash(hash: string): boolean {
    console.log(hash, this.props.currentTokenHash);
    return this.props.currentTokenHash === hash;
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

  get membershipId() {
    return this.props.membershipId;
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

  toProps(): SessionProps {
    return { ...this.props };
  }
}
