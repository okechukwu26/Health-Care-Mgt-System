import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { StaffAssignment, } from "../domain/staffAssignment.entity";
export class PrismaStaffAssignmentRepository {
    async save(assignment) {
        const props = assignment.toProps();
        const row = await db().staffAssignment.upsert({
            where: { id: props.id },
            create: {
                id: props.id,
                tenantId: props.tenantId,
                staffProfileId: props.staffProfileId,
                locationId: props.locationId,
                departmentId: props.departmentId,
                isPrimary: props.isPrimary,
                isActive: props.isActive,
                startDate: props.startDate,
                endDate: props.endDate,
            },
            update: {
                isPrimary: props.isPrimary,
                isActive: props.isActive,
                endDate: props.endDate,
                deletedAt: props.deletedAt,
                updatedAt: props.updatedAt,
            },
        });
        return this.toDomain(row);
    }
    async findById(id, tenantId) {
        const row = await db().staffAssignment.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findActiveByStaffProfileId(staffProfileId, tenantId) {
        const rows = await db().staffAssignment.findMany({
            where: { staffProfileId, tenantId, isActive: true, deletedAt: null },
            orderBy: { startDate: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    async findActivePrimary(staffProfileId, tenantId) {
        const row = await db().staffAssignment.findFirst({
            where: {
                staffProfileId,
                tenantId,
                isPrimary: true,
                isActive: true,
                deletedAt: null,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async getPaginatedTenantAssignments(page, limit, where, select) {
        return paginate("staffAssignment", {
            page,
            limit,
            where: { ...where, deletedAt: null },
            select,
            orderBy: { startDate: "desc" },
        });
    }
    async getTenantAssignments(where, select) {
        const row = await db().staffAssignment.findMany({
            where,
            select,
        });
        return row.length ? row.map((item) => this.toDomain(item).toProps()) : [];
    }
    async unsetPrimaryForStaff(staffProfileId, excludeAssignmentId) {
        await db().staffAssignment.updateMany({
            where: {
                staffProfileId,
                isPrimary: true,
                isActive: true,
                deletedAt: null,
                ...(excludeAssignmentId && { id: { not: excludeAssignmentId } }),
            },
            data: { isPrimary: false },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            staffProfileId: row.staffProfileId,
            locationId: row.locationId,
            departmentId: row.departmentId,
            isPrimary: row.isPrimary,
            isActive: row.isActive,
            startDate: row.startDate,
            endDate: row.endDate,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
            location: row.location,
            department: row.department,
            membership: row.membership,
            staffProfile: row.staffProfile,
        };
        return StaffAssignment.reconstitute(props);
    }
}
//# sourceMappingURL=staffAssignment.repository.prisma.js.map