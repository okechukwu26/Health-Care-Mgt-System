// modules/auth/application/cloneSystemRoles.service.ts
import { v7 as uuidv7 } from "uuid";
import { db } from "../../../shared/kernel/prisma"; // ambient tx-aware client
import { ROLES } from "../../../constants/role";
export class CloneSystemRolesService {
    async execute(tenantId) {
        const permissions = await db().permission.findMany({
            select: { id: true, code: true },
        });
        const permissionIdByCode = new Map(permissions.map((p) => [p.code, p.id]));
        const roleIdByCode = {};
        const roleRows = ROLES.map((role) => {
            const id = uuidv7();
            roleIdByCode[role.code] = id;
            return {
                id,
                tenantId,
                code: role.code,
                name: role.name,
                description: role.description,
                isSystem: true,
                isEditable: false, // system roles shouldn't be tenant-editable
                isDeletable: false,
            };
        });
        const rolePermissionRows = ROLES.flatMap((role) => role.permissions.map((code) => {
            const permissionId = permissionIdByCode.get(code);
            if (!permissionId) {
                throw new Error(`Seed error: role "${role.code}" references unknown permission "${code}"`);
            }
            return {
                id: uuidv7(),
                roleId: roleIdByCode[role.code],
                permissionId,
            };
        }));
        await db().role.createMany({ data: roleRows, skipDuplicates: true });
        await db().rolePermission.createMany({
            data: rolePermissionRows,
            skipDuplicates: true,
        });
        return roleIdByCode;
    }
}
//# sourceMappingURL=cloneSystemRoles.service.js.map