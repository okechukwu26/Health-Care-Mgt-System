import { MembershipType } from "../../../generated/prisma/enums";

import { v7 as uuidv7 } from "uuid";
import { MembershipSuspendedError } from "./membership.errors";
export type MembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";

export interface MembershipProps {
  id: string;
  userId: string;
  tenantId: string;

  status: MembershipStatus;
  createdAt: Date;
  updatedAt: Date;
  inviteId?: string;
  type: MembershipType;
}

export class Membership {
  private constructor(private props: MembershipProps) {}

  static create(input: {
    userId: string;
    tenantId: string;

    status?: MembershipStatus;
    inviteId?: string;
    type: MembershipType;
  }): Membership {
    const now = new Date();
    return new Membership({
      id: uuidv7(),
      userId: input.userId,
      tenantId: input.tenantId,

      status: input.status ?? "ACTIVE",
      type: input.type,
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

  get type(): MembershipType {
    return this.props.type;
  }
  get status(): MembershipStatus {
    return this.props.status;
  }
  toProps(): Readonly<MembershipProps> {
    return this.props;
  }
}
