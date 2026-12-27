import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { User, UserProps } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { DuplicateEmailError } from "../domain/user.errors";

export class PrismaUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const row = await db().user.findFirst({ where: { id, deletedAt: null } });
    return row ? this.toDomain(row) : null;
  }
  async update(
    id: string,
    data: Partial<
      Pick<
        UserProps,
        | "firstName"
        | "lastName"
        | "passwordHash"
        | "hasPassword"
        | "status"
        | "lastLoginAt"
        | "hasChangePassword"
        | "profileUrl"
      >
    >,
  ): Promise<void> {
    await db().user.update({
      where: { id },
      data: {
        ...(data.firstName !== undefined && { firstName: data.firstName }),
        ...(data.lastName !== undefined && { lastName: data.lastName }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.hasChangePassword !== undefined && {
          hasChangePassword: data.hasChangePassword,
        }),
        ...(data.profileUrl !== undefined && {
          profileUrl: data.profileUrl,
        }),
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

  async findByEmail(email: string): Promise<User | null> {
    const row = await db().user.findFirst({
      where: { email: email.toLowerCase() },
    });
    return row ? this.toDomain(row) : null;
  }

  async save(user: User): Promise<void> {
    const props = user.toProps();
    try {
      await db().user.upsert({
        where: { id: props.id },
        create: {
          id: props.id,
          firstName: props.firstName,
          hasChangePassword: props.hasChangePassword,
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
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        throw new DuplicateEmailError(props.email);
      }
      throw err;
    }
  }

  private toDomain(row: any): User {
    const props: UserProps = {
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
      hasChangePassword: row.hasChangePassword,
      profileUrl: row.profileUrl ?? null,
    };
    return User.reconstitute(props);
  }
}
