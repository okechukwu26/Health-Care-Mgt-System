import { Prisma } from "@prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { User } from "../domain/user.entity";
import { DuplicateEmailError } from "../domain/user.errors";
export class PrismaUserRepository {
    async findById(id) {
        const row = await db().user.findFirst({ where: { id, deletedAt: null } });
        return row ? this.toDomain(row) : null;
    }
    async update(id, data) {
        await db().user.update({
            where: { id },
            data: {
                ...(data.firstName !== undefined && { firstName: data.firstName }),
                ...(data.lastName !== undefined && { lastName: data.lastName }),
                ...(data.status !== undefined && { status: data.status }),
                ...(data.lastLoginAt !== undefined && {
                    lastLoginAt: data.lastLoginAt,
                }),
                ...(data.passwordHash !== undefined && {
                    passwordHash: data.passwordHash,
                    hasPassword: data.hasPassword ?? true,
                }),
                updatedAt: new Date(),
            },
        });
    }
    async findByEmail(email) {
        const row = await db().user.findFirst({
            where: { email: email.toLowerCase(), deletedAt: null },
        });
        return row ? this.toDomain(row) : null;
    }
    async save(user) {
        const props = user.toProps();
        try {
            await db().user.upsert({
                where: { id: props.id },
                create: {
                    id: props.id,
                    firstName: props.firstName,
                    lastName: props.lastName,
                    email: props.email,
                    ...(props.hasPassword && {
                        passwordHash: props.passwordHash,
                        hasPassword: true,
                    }),
                    status: props.status,
                    lastLoginAt: props.lastLoginAt ?? null,
                },
                update: {
                    firstName: props.firstName,
                    lastName: props.lastName,
                    status: props.status,
                    lastLoginAt: props.lastLoginAt ?? null,
                    updatedAt: props.updatedAt,
                },
            });
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === "P2002") {
                throw new DuplicateEmailError(props.email);
            }
            throw err;
        }
    }
    toDomain(row) {
        const props = {
            id: row.id,
            firstName: row.firstName,
            lastName: row.lastName,
            email: row.email,
            passwordHash: row.passwordHash ?? "",
            hasPassword: row.hasPassword,
            status: row.status,
            lastLoginAt: row.lastLoginAt,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        };
        return User.reconstitute(props);
    }
}
//# sourceMappingURL=prismaUser.repository.js.map