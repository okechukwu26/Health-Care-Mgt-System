import { PermissionCode } from "../modules/role/permission.enum";
export interface PermissionSeed {
    code: PermissionCode;
    name: string;
    description: string;
    module: string;
    resource: string;
    action: string;
    group: string;
}
export declare const PERMISSIONS: PermissionSeed[];
export declare const PERMISSION_MAP: Map<PermissionCode, PermissionSeed>;
//# sourceMappingURL=permission.d.ts.map