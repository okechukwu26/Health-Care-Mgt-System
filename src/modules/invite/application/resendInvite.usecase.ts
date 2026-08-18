import { configs } from "../../../config/app.config";
import { BadRequestError } from "../../../errors";
import { eventBus } from "../../../shared/kernel/eventBus";
import {
  generateInviteToken,
  hashToken,
} from "../../../shared/kernel/hashToken";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { UserRepository } from "../../auth/domain/user.repository";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { MembershipInviteRole } from "../domain/membershipInviteRole.entity";
import { membershipInviteRoleRepository } from "../domain/membershipInviteRole.respository";

export interface ResendInviteInput {
  inviteId: string;
  tenantId: string; // for tenant-scoping the lookup, don't trust a bare id
  requestedById: string;
}

export class ResendInviteUseCase {
  constructor(
    private invites: MembershipInviteRepository,
    private membershipInviteRole: membershipInviteRoleRepository,
    private tenantRepo: TenantRepository,
    private users: UserRepository,
  ) {}

  async execute(input: ResendInviteInput): Promise<void> {
    const invite = await this.invites.findById(input.inviteId, input.tenantId); // add this if you don't have it
    if (!invite || invite.tenantId !== input.tenantId) {
      throw new BadRequestError("invite not found");
    }
    const inviteRole = await this.membershipInviteRole.findByInviteId(
      invite.id,
    );
    if (!inviteRole?.length) {
      throw new BadRequestError("invite role is required");
    }

    const INVITE_TTL_HOURS = 24;
    const rawToken = generateInviteToken();
    console.log({ rawToken });
    const tokenHash = hashToken(rawToken);

    invite.resend(tokenHash, INVITE_TTL_HOURS); // throws if not PENDING
    await this.invites.save(invite);

    const tenant = await this.tenantRepo.findById(input.tenantId);
    const requester = await this.users.findById(input.requestedById);

    const inviteLink = `${configs.APP_URL}/invite/accept?token=${rawToken}`;

    await runWithTenantContext({ tenantId: input.tenantId }, async () => {
      eventBus.emit("invite.email", {
        tenantName: tenant!.name,
        inviterName: `${requester!.firstName} ${requester!.lastName}`,
        email: invite.email,
        firstName: invite.firstName,
        lastName: invite.lastName,
        inviteUrl: inviteLink,
        type: invite.type,
        role: inviteRole?.[0]?.role.name!,
        expiresInHours: INVITE_TTL_HOURS,
      });
    });
  }
}
