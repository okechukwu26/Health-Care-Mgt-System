import { configs } from "../../../config/app.config";
import { BadRequestError } from "../../../errors";
import { LimitKey, } from "../../../generated/prisma/enums";
import { eventBus } from "../../../shared/kernel/eventBus";
import { generateInviteToken, hashToken, } from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { DuplicateMembershipError } from "../../member/domain/membership.errors";
import { MembershipInvite } from "../domain/membershipInvite.entity";
import { DuplicatePendingInviteError } from "../domain/membershipInvite.errors";
import { TenantNotFoundError } from "../../tenant/domain/tenant.errors";
import { MembershipInviteRole } from "../domain/membershipInviteRole.entity";
// sendInvite.usecase.ts
export class SendInviteUseCase {
    users;
    invites;
    memberships;
    tenantRepo;
    membershipRole;
    location;
    membershipInviteRole;
    departmentRepo;
    subscriptionEntitlementServiceRepo;
    constructor(users, invites, memberships, tenantRepo, membershipRole, location, membershipInviteRole, departmentRepo, subscriptionEntitlementServiceRepo) {
        this.users = users;
        this.invites = invites;
        this.memberships = memberships;
        this.tenantRepo = tenantRepo;
        this.membershipRole = membershipRole;
        this.location = location;
        this.membershipInviteRole = membershipInviteRole;
        this.departmentRepo = departmentRepo;
        this.subscriptionEntitlementServiceRepo = subscriptionEntitlementServiceRepo;
    }
    async execute(input) {
        await this.subscriptionEntitlementServiceRepo.check({
            tenantId: input.tenantId,
            limitKey: LimitKey.MAX_STAFF,
        });
        const existing = await this.invites.findPendingByEmailAndTenant(input.email, input.tenantId);
        if (existing)
            throw new DuplicatePendingInviteError(input.email);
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
            const existingMembership = await this.memberships.findByUserAndTenant(existingUser.id, input.tenantId);
            if (existingMembership)
                throw new DuplicateMembershipError();
        }
        const INVITE_TTL_HOURS = 24;
        const role = await this.membershipRole.findRoleById(input.roleId);
        if (!role) {
            throw new BadRequestError("role not found");
        }
        if (input.locationId) {
            const location = await this.location.findLocationById(input.locationId, input.tenantId);
            if (!location) {
                throw new BadRequestError("location not found");
            }
        }
        if (input.departmentId && input.locationId) {
            const department = await this.departmentRepo.findByLocation(input.departmentId, input.locationId, input.tenantId);
            if (!department) {
                throw new BadRequestError("department not found");
            }
        }
        const rawToken = generateInviteToken();
        const tokenHash = hashToken(rawToken);
        await runInTransaction(async () => {
            const invite = MembershipInvite.create({
                tenantId: input.tenantId,
                email: input.email,
                type: input.type,
                tokenHash,
                invitedById: input.invitedById,
                firstName: input.firstName,
                lastName: input.lastName,
                ttlHours: INVITE_TTL_HOURS,
                ...(input.locationId && {
                    primaryLocationId: input.locationId,
                }),
                ...(input.departmentId && {
                    departmentId: input.departmentId,
                }),
            });
            await this.invites.save(invite);
            const memberInviteRole = MembershipInviteRole.create({
                membershipInviteId: invite.id,
                roleId: input.roleId,
                ...(input.locationId && {
                    locationId: input.locationId,
                }),
            });
            await this.membershipInviteRole.save(memberInviteRole);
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
                type: input.type,
                role: role.name,
                expiresInHours: INVITE_TTL_HOURS,
            });
        });
    }
}
//# sourceMappingURL=sendInvite.usecase.js.map