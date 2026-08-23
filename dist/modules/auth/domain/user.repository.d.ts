import { User, UserProps } from "./user.entity";
export interface UserRepository {
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    save(user: User): Promise<void>;
    update(id: string, data: Partial<Pick<UserProps, "firstName" | "lastName" | "passwordHash" | "hasPassword" | "status" | "lastLoginAt">>): Promise<void>;
}
//# sourceMappingURL=user.repository.d.ts.map