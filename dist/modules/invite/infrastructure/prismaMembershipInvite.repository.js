import { Prisma } from "@prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { MembershipInvite, } from "../domain/membershipInvite.entity";
import { DuplicatePendingInviteError } from "../domain/membershipInvite.errors";
export class PrismaMembershipInviteRepository {
    async findByTokenHash(tokenHash) {
        const row = await db().membershipInvite.findUnique({
            where: { tokenHash },
            include: {
                roles: true,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findById(id, tenantId) {
        const row = await db().membershipInvite.findUnique({
            where: {
                id,
                tenantId,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findPendingByEmailAndTenant(email, tenantId) {
        const row = await db().membershipInvite.findFirst({
            where: {
                email: email.toLowerCase(),
                tenantId,
                status: "PENDING",
                deletedAt: null,
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findAllByTenant(tenantId, status) {
        const rows = await db().membershipInvite.findMany({
            where: {
                tenantId,
                deletedAt: null,
                ...(status ? { status } : {}),
            },
            orderBy: { createdAt: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    async findPendingByEmail(email) {
        const rows = await db().membershipInvite.findMany({
            where: {
                email: email.toLowerCase(),
                status: "PENDING",
                deletedAt: null,
            },
            orderBy: { createdAt: "desc" },
        });
        return rows.map((row) => this.toDomain(row));
    }
    async save(invite) {
        const props = invite.toProps();
        try {
            const row = await db().membershipInvite.upsert({
                where: { id: props.id },
                create: {
                    id: props.id,
                    firstName: props.firstName,
                    lastName: props.lastName,
                    tenantId: props.tenantId,
                    email: props.email,
                    type: props.type,
                    status: props.status,
                    tokenHash: props.tokenHash,
                    invitedById: props.invitedById,
                    expiresAt: props.expiresAt,
                    acceptedAt: props.acceptedAt ?? null,
                    acceptedById: props.acceptedById ?? null,
                    membershipId: props.membershipId ?? null,
                    primaryDepartmentId: props.primaryDepartmentId ?? null,
                    primaryLocationId: props.primaryLocationId ?? null,
                },
                update: {
                    status: props.status,
                    acceptedAt: props.acceptedAt ?? null,
                    acceptedById: props.acceptedById ?? null,
                    membershipId: props.membershipId ?? null,
                    updatedAt: props.updatedAt ?? null,
                    tokenHash: props.tokenHash,
                    deletedAt: props.deletedAt ?? null,
                    primaryDepartmentId: props.primaryDepartmentId ?? null,
                    primaryLocationId: props.primaryLocationId ?? null,
                },
            });
            return this.toDomain(row);
        }
        catch (err) {
            // P2002 on @@unique([tenantId, email, status]) — a PENDING invite
            // for this email at this tenant already exists. The application-level
            // findPendingByEmailAndTenant() check in the use-case is the friendly
            // early error; this catch is what closes the race under concurrency.
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === "P2002") {
                throw new DuplicatePendingInviteError(props.email);
            }
            throw err;
        }
    }
    toDomain(row) {
        const props = {
            id: row.id,
            tenantId: row.tenantId,
            email: row.email,
            type: row.type,
            roles: row.roles,
            status: row.status,
            firstName: row.firstName,
            lastName: row.lastName,
            tokenHash: row.tokenHash,
            invitedById: row.invitedById,
            expiresAt: row.expiresAt,
            acceptedAt: row.acceptedAt,
            acceptedById: row.acceptedById,
            membershipId: row.membershipId,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            deletedAt: row.deletedAt,
            primaryLocation: row.primaryLocation,
        };
        return MembershipInvite.reconstitute(props);
    }
}
//# sourceMappingURL=prismaMembershipInvite.repository.js.map