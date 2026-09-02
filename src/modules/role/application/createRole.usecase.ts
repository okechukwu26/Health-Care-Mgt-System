import { BadRequestError } from "../../../errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { Role } from "../domain/role.entity";
import { RoleRepository } from "../domain/role.repository";
interface RoleInput {
  name: string;
  permissionIds: string[];
  description: string;
  tenantId: string;
}
const MAX_CODE_SUFFIX_ATTEMPTS = 50;

export class createRoleUsecase {
  constructor(private roleRepo: RoleRepository) {}
  async execute(input: RoleInput) {
    const name = input.name?.trim();

    const roleExist = await this.roleRepo.findByName(name, input.tenantId);

    if (roleExist) {
      throw new BadRequestError("this role name already exist");
    }
    const permissionIds = input.permissionIds ?? [];

    if (permissionIds.length) {
      const unique = [...new Set(permissionIds)];

      const permissions = await this.roleRepo.findPermissionByIds(unique);

      if (permissions.length !== unique.length) {
        throw new BadRequestError("one or more permission ids are invalid");
      }
    }

    const code = await this.generateUniqueCode(name, input.tenantId);

    const role = Role.create({
      name,
      code,
      description: input.description,
      tenantId: input.tenantId,
    });

    await runInTransaction(async () => {
      await this.roleRepo.save(role);
      if (permissionIds.length) {
        await this.roleRepo.assignPermissions(role.id, permissionIds);
      }
    });
  }
  private slugify(name: string): string {
    return name
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  private async generateUniqueCode(
    name: string,
    tenantId: string,
  ): Promise<string> {
    const baseCode = this.slugify(name);

    if (!baseCode) {
      throw new BadRequestError(
        "could not generate a role code from the given name",
      );
    }

    let candidate = baseCode;
    let attempt = 1;

    while (await this.roleRepo.findByCode(candidate, tenantId)) {
      attempt += 1;
      if (attempt > MAX_CODE_SUFFIX_ATTEMPTS) {
        throw new BadRequestError(
          "unable to generate a unique role code, please choose a different name",
        );
      }
      candidate = `${baseCode}_${attempt}`;
    }

    return candidate;
  }
}
