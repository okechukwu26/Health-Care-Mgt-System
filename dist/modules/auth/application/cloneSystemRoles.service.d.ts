import { RoleCode } from "../../role/roleEnum";
export type ClonedRoleMap = Partial<Record<RoleCode, string>>;
export declare class CloneSystemRolesService {
    execute(tenantId: string): Promise<ClonedRoleMap>;
}
//# sourceMappingURL=cloneSystemRoles.service.d.ts.map