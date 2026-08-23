import { BadRequestError } from "../../../errors";
export class GetDepartmentUseCase {
    departmentRepo;
    constructor(departmentRepo) {
        this.departmentRepo = departmentRepo;
    }
    async getAllDepartments(payload) {
        const { tenantId, page, limit, search, locationId, active } = payload;
        const isActive = Boolean(active && active === "true");
        const where = {
            tenantId,
        };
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
            ];
        }
        if (active) {
            where.isActive = isActive;
        }
        if (locationId) {
            where.locationId = locationId;
        }
        const select = {
            id: true,
            code: true,
            name: true,
            description: true,
            location: true,
            locationId: true,
            tenant: true,
            tenantId: true,
            isActive: true,
        };
        if (!page || !limit) {
            return await this.departmentRepo.findDepartments(where, select);
        }
        return await this.departmentRepo.getPaginatedDepartments(Number(page), Number(limit), where, select);
    }
    async getDepartment(id, tenantId) {
        const department = await this.departmentRepo.findById(id, tenantId);
        if (!department) {
            throw new BadRequestError("department not found");
        }
        return department.toProps();
    }
}
//# sourceMappingURL=getDepartment.js.map