export class GetRoles {
    roleRepo;
    constructor(roleRepo) {
        this.roleRepo = roleRepo;
    }
    async getAllRoles(input) {
        const { page, limit, search, isSystem, tenantId } = input;
        const system = Boolean(isSystem === "true");
        let where = {
            tenantId: tenantId,
        };
        if (isSystem) {
            where.isSystem = system;
        }
        if (search) {
            where.OR = [
                {
                    name: {
                        contains: search,
                    },
                },
                {
                    code: {
                        contains: search,
                    },
                },
                {
                    rolePermissions: {
                        some: {
                            permission: {
                                group: {
                                    contains: search,
                                },
                            },
                        },
                    },
                },
                {
                    rolePermissions: {
                        some: {
                            permission: {
                                module: {
                                    contains: search,
                                },
                            },
                        },
                    },
                },
                {
                    rolePermissions: {
                        some: {
                            permission: {
                                action: {
                                    contains: search,
                                },
                            },
                        },
                    },
                },
                {
                    rolePermissions: {
                        some: {
                            permission: {
                                name: {
                                    contains: search,
                                },
                            },
                        },
                    },
                },
            ];
        }
        const select = {
            id: true,
            name: true,
            code: true,
            description: true,
            rolePermissions: {
                select: {
                    id: true,
                    permission: {
                        select: {
                            id: true,
                            action: true,
                            group: true,
                            description: true,
                            name: true,
                            resource: true,
                            module: true,
                        },
                    },
                },
            },
        };
        if (!page || !limit) {
            return await this.roleRepo.getTenantRoles(where, select);
        }
        return await this.roleRepo.getPaginatedTenantRoles(Number(page), Number(limit), where, select);
    }
}
//# sourceMappingURL=getRole.js.map