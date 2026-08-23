export interface RoleProps {
    id: string;
    code: string | null;
    tenantId: string;
    name: string;
    isSystem: boolean;
    isEditable: boolean;
    description: string | null;
    rolePermission: rolePermission[] | null;
}
export interface rolePermission {
    roleId: string;
    permissionId: string;
    permission: Permission[];
}
export interface Permission {
    id: string;
    code: string;
    name: string;
    module: string;
    action: string;
    group: string;
}
export declare class Role {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        name: string;
        code: string;
        description?: string;
    }): Role;
    static reconstitute(props: RoleProps): Role;
    get id(): string;
    get code(): string | null;
    get tenantId(): string;
    get name(): string;
    get isSystem(): boolean;
    get isEditable(): boolean;
    get description(): string | null;
    get rolePermission(): rolePermission[] | null;
    assertEditable(): void;
    hasPermission(permissionId: string): boolean;
    /** Returns only the permissionIds from the input NOT already assigned to this role. */
    filterUnassigned(permissionIds: string[]): string[];
    /** Returns only the permissionIds from the input that ARE currently assigned to this role. */
    filterAssigned(permissionIds: string[]): string[];
    toProps(): Readonly<RoleProps>;
}
//# sourceMappingURL=role.entity.d.ts.map