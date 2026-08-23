import { PermissionCode } from "../modules/role/permission.enum";
import { RoleCode } from "../modules/role/roleEnum";
export interface RoleSeed {
    code: RoleCode;
    name: string;
    description: string;
    isSystem: boolean;
    permissions: PermissionCode[];
}
export declare const ROLES: RoleSeed[];
export declare const ROLE_MAP: Map<RoleCode, RoleSeed>;
//# sourceMappingURL=role.d.ts.map