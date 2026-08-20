import { BadRequestError } from "../../../errors";
import { Role } from "../domain/role.entity";
import { RoleRepository } from "../domain/role.repository";
interface RoleInput {
  name: string;
  code: string;
  description: string;
  tenantId: string;
}
export class createRoleUsecase {
  constructor(private roleRepo: RoleRepository) {}
  async execute(input: RoleInput) {
    const roleExist = await this.roleRepo.findByCode(
      input.code,
      input.tenantId,
    );
    if (roleExist) {
      throw new BadRequestError("this role code already exist");
    }
    const role = Role.create(input);
    await this.roleRepo.save(role);
  }
}
