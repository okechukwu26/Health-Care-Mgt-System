import { MembershipNotFoundError } from "../domain/membership.errors";
export class MembershipUsecase {
    membership;
    constructor(membership) {
        this.membership = membership;
    }
    async getAllPaginatedMembership(payload) {
        const { tenantId, page, limit, search, status } = payload;
        const where = {
            tenantId: tenantId,
            OR: [
                {
                    user: {
                        firstName: {
                            contains: search,
                        },
                    },
                },
                {
                    user: {
                        lastName: {
                            contains: search,
                        },
                    },
                },
                {
                    roles: {
                        some: {
                            role: {
                                name: {
                                    contains: search,
                                },
                            },
                        },
                    },
                },
            ],
        };
        const select = {
            id: true,
            user: {
                select: {
                    firstName: true,
                    lastName: true,
                    email: true,
                },
            },
            primaryLocation: {
                select: {
                    id: true,
                    city: true,
                    addressLine1: true,
                    addressLine2: true,
                    code: true,
                    country: true,
                    isOperational: true,
                },
            },
            primaryDepartment: {
                select: {
                    id: true,
                    code: true,
                    name: true,
                    isActive: true,
                },
            },
            roles: {
                select: {
                    id: true,
                    role: {
                        select: {
                            name: true,
                            code: true,
                            isSystem: true,
                            isEditable: true,
                            isDeletable: true,
                            rolePermissions: {
                                select: {
                                    id: true,
                                    permission: {
                                        select: {
                                            action: true,
                                            code: true,
                                            group: true,
                                            id: true,
                                            module: true,
                                            name: true,
                                            description: true,
                                            resource: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        };
        return await this.membership.findAllPaginationMembers(Number(page), Number(limit), where, select);
    }
    async getMemberById(id, tenantId) {
        const member = await this.membership.findTenantMember(id, tenantId);
        if (!member) {
            throw new MembershipNotFoundError();
        }
        return member;
    }
    async getMyMember(userId, tenantId) {
        const member = await this.membership.findMemberByUserId(userId, tenantId);
        if (!member) {
            throw new MembershipNotFoundError();
        }
        return member;
    }
    async getAllMyMembers(userId) {
        return await this.membership.getAllMyMembers(userId);
    }
}
//# sourceMappingURL=member.usecase.js.map