import { User, UserProps } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
export declare class PrismaUserRepository implements UserRepository {
    findById(id: string): Promise<User | null>;
    update(id: string, data: Partial<Pick<UserProps, "firstName" | "lastName" | "passwordHash" | "hasPassword" | "status" | "lastLoginAt">>): Promise<void>;
    findByEmail(email: string): Promise<User | null>;
    save(user: User): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=prismaUser.repository.d.ts.map