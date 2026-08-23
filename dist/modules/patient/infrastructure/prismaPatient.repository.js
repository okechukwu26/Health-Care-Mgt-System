import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate } from "../../../shared/pagination";
import { Patient } from "../domain/patient.entity";
import { DuplicateMrnError } from "../domain/patient.errors";
export class PrismaPatientRepository {
    async save(patient) {
        const props = patient.toProps();
        try {
            const row = await db().patient.upsert({
                where: { id: props.id },
                create: {
                    id: props.id,
                    tenantId: props.tenantId,
                    medicalRecordNo: props.medicalRecordNo,
                    firstName: props.firstName,
                    lastName: props.lastName,
                    otherNames: props.otherNames,
                    nationality: props.nationality,
                    religion: props.religion,
                    language: props.language,
                    maritalStatus: props.maritalStatus ?? null,
                    dateOfBirth: props.dateOfBirth,
                    gender: props.gender,
                    bloodGroup: props.bloodGroup,
                    phone: props.phone,
                    email: props.email,
                    address: props.address,
                    genotype: props.genotype ?? null,
                    city: props.city,
                    stateProvince: props.stateProvince,
                    postalCode: props.postalCode,
                    country: props.country,
                    primaryLocationId: props.primaryLocationId,
                    registeredByMembershipId: props.registeredByMembershipId,
                    status: props.status,
                },
                update: {
                    firstName: props.firstName,
                    lastName: props.lastName,
                    otherNames: props.otherNames,
                    nationality: props.nationality,
                    religion: props.religion,
                    language: props.language,
                    maritalStatus: props.maritalStatus ?? null,
                    dateOfBirth: props.dateOfBirth,
                    gender: props.gender,
                    bloodGroup: props.bloodGroup,
                    phone: props.phone,
                    email: props.email,
                    address: props.address,
                    genotype: props.genotype ?? null,
                    city: props.city,
                    stateProvince: props.stateProvince,
                    postalCode: props.postalCode,
                    country: props.country,
                    primaryLocationId: props.primaryLocationId,
                    status: props.status,
                    deletedAt: props.deletedAt,
                    updatedAt: props.updatedAt,
                },
            });
            return this.toDomain(row);
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === "P2002") {
                throw new DuplicateMrnError();
            }
            throw err;
        }
    }
    async findByEmail(email, tenantId) {
        const row = await db().patient.findFirst({
            where: { email, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async findById(id, tenantId) {
        const row = await db().patient.findFirst({
            where: { id, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async find(id, tenantId) {
        const row = await db().patient.findFirst({
            where: { id, tenantId, deletedAt: null },
            include: {
                registeredByMembership: {
                    select: {
                        user: {
                            select: {
                                firstName: true,
                                lastName: true,
                                email: true,
                            },
                        },
                    },
                },
                primaryLocation: true,
            },
        });
        return row ? this.toDomain(row).toProps() : null;
    }
    async findByMedicalRecordNo(mrn, tenantId) {
        const row = await db().patient.findFirst({
            where: { medicalRecordNo: mrn, tenantId, deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async getPaginatedTenantPatients(page, limit, where, include) {
        return paginate("patient", {
            page,
            limit,
            include,
            where: { ...where },
            orderBy: { createdAt: "desc" },
        });
    }
    async getTenantPatients(where, include) {
        const row = await db().patient.findMany({
            where,
            include,
        });
        return row.length ? row.map((item) => this.toDomain(item).toProps()) : [];
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            medicalRecordNo: row.medicalRecordNo,
            firstName: row.firstName,
            lastName: row.lastName,
            dateOfBirth: row.dateOfBirth,
            gender: row.gender,
            bloodGroup: row.bloodGroup,
            phone: row.phone,
            email: row.email,
            address: row.address,
            city: row.city,
            stateProvince: row.stateProvince,
            postalCode: row.postalCode,
            country: row.country,
            otherNames: row.otherNames,
            language: row.language,
            nationality: row.nationality,
            religion: row.religion,
            primaryLocationId: row.primaryLocationId,
            primaryLocation: row.primaryLocation,
            registeredByMembershipId: row.registeredByMembershipId,
            registerByMembership: row.registeredByMembership,
            status: row.status,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
        };
        return Patient.reconstitute(props);
    }
}
//# sourceMappingURL=prismaPatient.repository.js.map