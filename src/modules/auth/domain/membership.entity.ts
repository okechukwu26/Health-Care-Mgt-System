import { MembershipSuspendedError } from "./membership.errors";
import { v7 as uuidv7 } from "uuid";
export type MembershipRole = "OWNER" | "ADMIN" | "MEMBER";
export type MembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";

export interface MembershipProps {
  id: string;
  userId: string;
  tenantId: string;
  role: MembershipRole;
  status: MembershipStatus;
  createdAt: Date;
  updatedAt: Date;
  inviteId?: string;
}

export class Membership {
  private constructor(private props: MembershipProps) {}

  static create(input: {
    userId: string;
    tenantId: string;
    role?: MembershipRole;
    status?: MembershipStatus;
    inviteId?: string;
  }): Membership {
    const now = new Date();
    return new Membership({
      id: uuidv7(),
      userId: input.userId,
      tenantId: input.tenantId,
      role: input.role ?? "MEMBER",
      status: input.status ?? "ACTIVE",
      createdAt: now,
      updatedAt: now,
      ...(input.inviteId && {
        inviteId: input.inviteId,
      }),
    });
  }

  static reconstitute(props: MembershipProps): Membership {
    return new Membership(props);
  }

  assertActive(): void {
    if (this.props.status === "SUSPENDED") {
      throw new MembershipSuspendedError();
    }
  }

  activate(): void {
    this.props.status = "ACTIVE";
    this.props.updatedAt = new Date();
  }

  suspend(): void {
    this.props.status = "SUSPENDED";
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }
  get userId(): string {
    return this.props.userId;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get inviteId(): string | undefined {
    return this.props.inviteId;
  }
  get role(): MembershipRole {
    return this.props.role;
  }
  get status(): MembershipStatus {
    return this.props.status;
  }
  toProps(): Readonly<MembershipProps> {
    return this.props;
  }
}
