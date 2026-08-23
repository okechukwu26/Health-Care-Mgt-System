export interface MembershipAccessDto {
    membershipRoleId: string;
    role: {
        id: string;
        code: string | null;
        name: string;
        isSystem: boolean;
    };
    permissions: {
        id: string;
        code: string;
        module: string;
        resource: string;
        action: string;
    }[];
}
export interface RoleSnapshot {
    id: string;
    code: string | null;
    name: string;
    description: string | null;
    isSystem: boolean;
}
export interface PermissionSnapshot {
    id: string;
    code: string;
    name: string;
    module: string;
    resource: string;
    action: string;
    group: string | null;
}
export interface MembershipRoleProps {
    id: string;
    membershipId: string;
    roleId: string;
    createdAt: Date;
    role?: RoleSnapshot;
    permissions?: PermissionSnapshot[];
}
export interface RoleWithPermissions extends RoleSnapshot {
    permissions: PermissionSnapshot[];
}
export declare class MembershipRole {
    private props;
    private constructor();
    static create(input: {
        membershipId: string;
        roleId: string;
    }): MembershipRole;
    static reconstitute(props: MembershipRoleProps): MembershipRole;
    get id(): string;
    get membershipId(): string;
    get roleId(): string;
    get createdAt(): Date;
    /** Throws if this instance wasn't hydrated with role/permission data. */
    get role(): RoleSnapshot;
    get permissions(): PermissionSnapshot[];
    hasPermission(code: string): boolean;
    toProps(): Readonly<MembershipRoleProps>;
}
//# sourceMappingURL=membershipRole.entity.d.ts.map