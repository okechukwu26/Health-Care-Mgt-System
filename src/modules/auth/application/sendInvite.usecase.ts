import { configs } from "../../../config/app.config";
import { BadRequestError } from "../../../errors";
import { MembershipRole } from "../../../generated/prisma/enums";
import { eventBus } from "../../../shared/kernel/eventBus";
import {
  generateInviteToken,
  hashToken,
} from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { TenantNotFoundError } from "../../tenant/domain/tenant.errors";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { DuplicateMembershipError } from "../domain/membership.errors";
import { MembershipRepository } from "../domain/membership.repository";
import { MembershipInvite } from "../domain/membershipInvite.entity";
import { DuplicatePendingInviteError } from "../domain/membershipInvite.errors";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { UserRepository } from "../domain/user.repository";

export interface SendInviteInput {
  email: string;
  tenantId: string;
  role: MembershipRole;
  invitedById: string;
  firstName: string;
  lastName: string;
}

// sendInvite.usecase.ts
export class SendInviteUseCase {
  constructor(
    private users: UserRepository,
    private invites: MembershipInviteRepository,
    private memberships: MembershipRepository,
    private tenantRepo: TenantRepository,
  ) {}

  async execute(input: SendInviteInput): Promise<void> {
    const existing = await this.invites.findPendingByEmailAndTenant(
      input.email,
      input.tenantId,
    );
    if (existing) throw new DuplicatePendingInviteError(input.email);
    const tenant = await this.tenantRepo.findById(input.tenantId);
    if (!tenant) {
      throw new TenantNotFoundError(input.tenantId);
    }
    const user = await this.users.findById(input.invitedById);
    if (!user) {
      throw new BadRequestError("invited user not found");
    }

    const existingUser = await this.users.findByEmail(input.email);
    if (existingUser) {
      const existingMembership = await this.memberships.findByUserAndTenant(
        existingUser.id,
        input.tenantId,
      );
      if (existingMembership) throw new DuplicateMembershipError();
    }
    const INVITE_TTL_HOURS = 24;

    const rawToken = generateInviteToken();
    const tokenHash = hashToken(rawToken);
    await runInTransaction(async () => {
      const invite = MembershipInvite.create({
        tenantId: input.tenantId,
        email: input.email,
        role: input.role ?? "MEMBER",
        tokenHash,
        invitedById: input.invitedById,
        firstName: input.firstName,
        lastName: input.lastName,
        ttlHours: INVITE_TTL_HOURS,
      });
      await this.invites.save(invite);

      return invite;
    });

    const inviteLink = `${configs.APP_URL}/invite/accept?token=${rawToken}`;
    await runWithTenantContext({ tenantId: input.tenantId }, async () => {
      eventBus.emit("invite.email", {
        tenantName: tenant.name,
        inviterName: `${user.firstName} ${user.lastName}`,
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        inviteUrl: inviteLink,
        role: input.role,
        expiresInHours: INVITE_TTL_HOURS,
      });
    });
  }
}
