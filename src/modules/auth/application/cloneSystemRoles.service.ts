// modules/auth/application/cloneSystemRoles.service.ts
import { v7 as uuidv7 } from "uuid";
import { db, prisma, runInTransaction } from "../../../shared/kernel/prisma"; // ambient tx-aware client
import { ROLES } from "../../../constants/role";
import { RoleCode } from "../../role/roleEnum";

export type ClonedRoleMap = Partial<Record<RoleCode, string>>;

export class CloneSystemRolesService {
  async execute(tenantId: string): Promise<ClonedRoleMap> {
    const permissions = await db().permission.findMany({
      select: { id: true, code: true },
    });
    const permissionIdByCode = new Map(permissions.map((p) => [p.code, p.id]));

    const roleIdByCode: ClonedRoleMap = {};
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

    const rolePermissionRows = ROLES.flatMap((role) =>
      role.permissions.map((code) => {
        const permissionId = permissionIdByCode.get(code);
        if (!permissionId) {
          throw new Error(
            `Seed error: role "${role.code}" references unknown permission "${code}"`,
          );
        }
        return {
          id: uuidv7(),
          roleId: roleIdByCode[role.code]!,
          permissionId,
        };
      }),
    );
    runInTransaction(async () => {
      await db().role.createMany({ data: roleRows, skipDuplicates: true });
      await db().rolePermission.createMany({
        data: rolePermissionRows,
        skipDuplicates: true,
      });
    });

    return roleIdByCode;
  }
}
