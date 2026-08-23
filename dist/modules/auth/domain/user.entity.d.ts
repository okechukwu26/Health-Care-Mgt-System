import { LocationProps } from "../../location/domain/location.entity";
export type UserStatus = "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
export interface UserProps {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash?: string;
    status: UserStatus;
    lastLoginAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    hasPassword?: boolean;
    primaryLocationId?: string;
    primaryLocation?: LocationProps | null;
}
export declare class User {
    private props;
    private constructor();
    static create(input: {
        firstName: string;
        lastName: string;
        email: string;
        passwordHash?: string;
        status?: UserStatus;
        hasPassword?: boolean;
        locationId?: string;
    }): User;
    static reconstitute(props: UserProps): User;
    assertCanLogIn(): void;
    recordLogin(now: Date): void;
    noPassword(): void;
    get id(): string;
    get email(): string;
    get passwordHash(): string | undefined;
    get status(): UserStatus;
    get firstName(): string;
    get hasPassword(): boolean;
    get lastName(): string;
    get primaryLocation(): LocationProps | undefined | null;
    toProps(): Readonly<UserProps>;
    toPublicProps(): Readonly<Omit<UserProps, "passwordHash">>;
}
//# sourceMappingURL=user.entity.d.ts.map