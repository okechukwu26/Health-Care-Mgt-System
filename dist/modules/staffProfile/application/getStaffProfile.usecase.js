import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";
export class GetStaffProfileUsecase {
    staffProfileRepo;
    constructor(staffProfileRepo) {
        this.staffProfileRepo = staffProfileRepo;
    }
    async getById(id, tenantId) {
        const profile = await this.staffProfileRepo.findById(id, tenantId);
        if (!profile)
            throw new StaffProfileNotFoundError();
        return profile;
    }
    async getAllTenantStaff(input) {
        let where = {
            tenantId: input.tenantId,
            deletedAt: null,
        };
        if (input.isActive !== undefined) {
            where.isActive = input.isActive === "true";
        }
        if (input.locationId) {
            where.locationId = input.locationId;
        }
        if (input.departmentId) {
            where.departmentId = input.departmentId;
        }
        const select = {
            id: true,
            department: true,
            membership: {
                select: {
                    id: true,
                    type: true,
                    user: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true,
                        },
                    },
                },
            },
            location: true,
            jobTitle: true,
            employeeNo: true,
            employmentType: true,
            hireDate: true,
            specialty: true,
            isActive: true,
            licenseNumber: true,
            terminationDate: true,
        };
        if (!input.page || !input.limit) {
            return this.staffProfileRepo.getTenantStaff(where, select);
        }
        console.log("got here", input);
        return this.staffProfileRepo.getPaginatedTenantStaff(input.page, input.limit, where, select);
    }
}
//# sourceMappingURL=getStaffProfile.usecase.js.map