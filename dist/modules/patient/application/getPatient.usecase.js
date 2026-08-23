import { PatientNotFoundError } from "../domain/patient.errors";
export class GetPatientUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(id, tenanntId) {
        const patient = await this.repo.find(id, tenanntId);
        if (!patient)
            throw new PatientNotFoundError();
        return patient;
    }
    async getAllPatientTenant(input) {
        const { tenantId, page, limit, search, status, gender, locationId, createdById, } = input;
        let where = {
            deletedAt: null,
            tenantId,
        };
        if (search) {
            where.OR = [
                {
                    medicalRecordNo: {
                        contains: search,
                    },
                },
                {
                    firstName: {
                        contains: search,
                    },
                },
                {
                    lastName: {
                        contains: search,
                    },
                },
                {
                    nationality: {
                        contains: search,
                    },
                },
                {
                    religion: {
                        contains: search,
                    },
                },
                {
                    bloodGroup: {
                        contains: search,
                    },
                },
                {
                    country: {
                        contains: search,
                    },
                },
                {
                    city: {
                        contains: search,
                    },
                },
                {
                    email: {
                        contains: search,
                    },
                },
                {
                    stateProvince: {
                        contains: search,
                    },
                },
                {
                    maritalStatus: {
                        contains: search,
                    },
                },
                {
                    genotype: {
                        contains: search,
                    },
                },
                {
                    language: {
                        contains: search,
                    },
                },
                {
                    registeredByMembership: {
                        user: {
                            firstName: {
                                contains: search,
                            },
                        },
                    },
                },
                {
                    registeredByMembership: {
                        user: {
                            lastName: {
                                contains: search,
                            },
                        },
                    },
                },
            ];
        }
        if (status) {
            where.status = status;
        }
        if (gender) {
            where.gender = gender;
        }
        if (locationId) {
            where.primaryLocationId = locationId;
        }
        if (createdById) {
            where.registeredByMembershipId = createdById;
        }
        const include = {
            registeredByMembership: {
                select: {
                    id: true,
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
            primaryLocation: {
                select: {
                    id: true,
                    name: true,
                    code: true,
                    country: true,
                    city: true,
                    stateProvince: true,
                    addressLine1: true,
                    addressLine2: true,
                    email: true,
                },
            },
        };
        if (!page || !limit) {
            return this.repo.getTenantPatients(where, include);
        }
        return this.repo.getPaginatedTenantPatients(Number(page), Number(limit), where, include);
    }
}
//# sourceMappingURL=getPatient.usecase.js.map