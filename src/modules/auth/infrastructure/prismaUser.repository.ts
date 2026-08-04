import { Prisma } from "@prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { User, UserProps } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { DuplicateEmailError } from "../domain/user.errors";

export class PrismaUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const row = await db().user.findFirst({ where: { id, deletedAt: null } });
    return row ? this.toDomain(row) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await db().user.findFirst({
      where: { email: email.toLowerCase(), deletedAt: null },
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
          lastName: props.lastName,
          email: props.email,
          passwordHash: props.passwordHash,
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
      // P2002 = unique constraint violation on email (@@unique([email])).
      // The find-then-create in RegisterUserUseCase is a friendly early
      // check; this catch is what actually closes the race between two
      // concurrent registrations with the same email.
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
      status: row.status,
      lastLoginAt: row.lastLoginAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
    return User.reconstitute(props);
  }
}
