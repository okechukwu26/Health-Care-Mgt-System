import { InvalidOtpDataError } from "./otp.errors";
import { OtpUser } from "./otp.userSnapshot";
import { User } from "./user.entity";

export type OtpPurpose = "EMAIL_VERIFICATION" | "LOGIN_2FA" | "PASSWORD_RESET";

export interface OtpProps {
  id: string;
  userId: string;
  tenantId: string;
  purpose: OtpPurpose;
  codeHash: string;
  attempts: number;
  maxAttempts: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
  consumedAt: Date | null;
  user: OtpUser | null;
}

const DEFAULT_MAX_ATTEMPTS = 5;
const DEFAULT_EXPIRY_MINUTES = 10;

export class Otp {
  private constructor(private props: OtpProps) {}

  static create(input: {
    userId: string;
    tenantId: string;
    purpose: OtpPurpose;
    codeHash: string;
    expiryMinutes?: number;
    maxAttempts?: number;
  }): Otp {
    if (!input.codeHash) {
      throw new InvalidOtpDataError("codeHash is required");
    }

    const now = new Date();
    return new Otp({
      id: crypto.randomUUID(),
      userId: input.userId,
      tenantId: input.tenantId,
      purpose: input.purpose,
      codeHash: input.codeHash,
      attempts: 0,
      maxAttempts: input.maxAttempts ?? DEFAULT_MAX_ATTEMPTS,
      createdAt: now,
      updatedAt: now,
      expiresAt: new Date(
        now.getTime() +
          (input.expiryMinutes ?? DEFAULT_EXPIRY_MINUTES) * 60_000,
      ),
      consumedAt: null,
      user: null,
    });
  }

  static reconstitute(props: OtpProps): Otp {
    return new Otp(props);
  }

  get id() {
    return this.props.id;
  }
  get userId() {
    return this.props.userId;
  }
  get tenantId() {
    return this.props.tenantId;
  }
  get purpose() {
    return this.props.purpose;
  }
  get codeHash() {
    return this.props.codeHash;
  }
  get attempts() {
    return this.props.attempts;
  }
  get maxAttempts() {
    return this.props.maxAttempts;
  }

  get isExpired(): boolean {
    return this.props.expiresAt <= new Date();
  }

  get isConsumed(): boolean {
    return this.props.consumedAt !== null;
  }
  get user() {
    return this.props.user;
  }

  get isLockedOut(): boolean {
    return this.props.attempts >= this.props.maxAttempts;
  }

  get isActive(): boolean {
    return !this.isExpired && !this.isConsumed && !this.isLockedOut;
  }

  recordFailedAttempt(): void {
    if (this.isConsumed) return;
    this.props.attempts += 1;
    this.props.updatedAt = new Date();
  }

  consume(): void {
    this.props.consumedAt = new Date();
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<OtpProps> {
    return this.props;
  }
}
