import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { StaffProfile } from "../domain/staffProfile.entity";
import { DuplicateEmployeeNoError, StaffProfileAlreadyExistsError, } from "../domain/staffProfile.errors";
export class PrismaStaffProfileRepository {
    async save(profile) {
        const props = profile.toProps();
        try {
            const row = await db().staffProfile.upsert({
                where: { id: props.id },
                create: {
                    id: props.id,
                    tenantId: props.tenantId,
                    membershipId: props.membershipId,
                    employeeNo: props.employeeNo,
                    locationId: props.locationId,
                    departmentId: props.departmentId,
                    jobTitle: props.jobTitle,
                    specialty: props.specialty,
                    licenseNumber: props.licenseNumber,
                    employmentType: props.employmentType,
                    hireDate: props.hireDate,
                    terminationDate: props.terminationDate,
                    isActive: props.isActive,
                },
                update: {
                    locationId: props.locationId,
                    departmentId: props.departmentId,
                    jobTitle: props.jobTitle,
                    specialty: props.specialty,
                    licenseNumber: props.licenseNumber,
                    employmentType: props.employmentType,
                    isActive: props.isActive,
                    terminationDate: props.terminationDate,
                    deletedAt: props.deletedAt,
                    updatedAt: props.updatedAt,
                },
            });
            return this.toDomain(row);
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === "P2002") {
                const target = err.meta?.target ?? [];
                if (target.includes("membershipId")) {
                    throw new StaffProfileAlreadyExistsError();
                }
                throw new DuplicateEmployeeNoError();
            }
            throw err;
        }
    }
    async findById(id, tenantId) {
        const row = await db().staffProfile.findFirst({
            where: { id, tenantId, deletedAt: null },
            select: {
                id: true,
                tenantId: true,
                membershipId: true,
                employeeNo: true,
                locationId: true,
                departmentId: true,
                jobTitle: true,
                specialty: true,
                licenseNumber: true,
                employmentType: true,
                hireDate: true,
                terminationDate: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
                deletedAt: true,
                location: true,
                department: true,
                membership: { select: { id: true, type: true, user: true } },
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByMembershipId(membershipId, tenantId) {
        const row = await db().staffProfile.findFirst({
            where: { membershipId, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByEmployeeNo(employeeNo, tenantId) {
        const row = await db().staffProfile.findFirst({
            where: { employeeNo, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async getPaginatedTenantStaff(page, limit, where, select) {
        return paginate("staffProfile", {
            page,
            limit,
            select,
            where: { ...where },
            orderBy: { createdAt: "desc" },
        });
    }
    async getTenantStaff(where, select) {
        const row = await db().staffProfile.findMany({
            where,
            select,
        });
        return row ? row.map((item) => this.toDomain(item).toProps()) : [];
    }
    async update(id, data) {
        await db().staffProfile.update({
            where: { id },
            data,
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            membershipId: row.membershipId,
            employeeNo: row.employeeNo,
            locationId: row.locationId,
            departmentId: row.departmentId,
            jobTitle: row.jobTitle,
            specialty: row.specialty,
            licenseNumber: row.licenseNumber,
            employmentType: row.employmentType,
            hireDate: row.hireDate,
            terminationDate: row.terminationDate,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
            location: row.location,
            department: row.department,
            membership: row.membership,
        };
        return StaffProfile.reconstitute(props);
    }
}
//# sourceMappingURL=staffProfile.repository.prisma.js.map