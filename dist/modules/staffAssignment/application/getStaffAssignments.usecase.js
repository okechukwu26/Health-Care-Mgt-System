export class GetStaffAssignmentsUsecase {
    assignmentRepo;
    constructor(assignmentRepo) {
        this.assignmentRepo = assignmentRepo;
    }
    async getActiveForStaff(staffProfileId, tenantId) {
        return this.assignmentRepo.findActiveByStaffProfileId(staffProfileId, tenantId);
    }
    async getAllTenantAssignments(input) {
        let where = {
            tenantId: input.tenantId,
            deletedAt: null,
        };
        if (input.locationId)
            where.locationId = input.locationId;
        if (input.departmentId)
            where.departmentId = input.departmentId;
        if (input.isActive !== undefined) {
            where.isActive = input.isActive === "true";
        }
        if (input.isPrimary !== undefined) {
            where.isPrimary = input.isPrimary === "true";
        }
        const select = {
            id: true,
            isPrimary: true,
            isActive: true,
            startDate: true,
            endDate: true,
            staffProfile: {
                select: {
                    id: true,
                    membership: {
                        select: {
                            id: true,
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                    email: true,
                                },
                            },
                        },
                    },
                },
            },
            location: {
                select: {
                    id: true,
                    name: true,
                    city: true,
                    code: true,
                    country: true,
                    stateProvince: true,
                },
            },
            department: {
                select: {
                    id: true,
                    code: true,
                    name: true,
                    description: true,
                },
            },
        };
        if (!input.page || !input.limit) {
            return this.assignmentRepo.getTenantAssignments(where, select);
        }
        return this.assignmentRepo.getPaginatedTenantAssignments(input.page, input.limit, where, select);
    }
}
//# sourceMappingURL=getStaffAssignments.usecase.js.map