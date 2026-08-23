import { BadRequestError } from "../../../errors";
import { Role } from "../domain/role.entity";
export class createRoleUsecase {
    roleRepo;
    constructor(roleRepo) {
        this.roleRepo = roleRepo;
    }
    async execute(input) {
        const roleExist = await this.roleRepo.findByCode(input.code, input.tenantId);
        if (roleExist) {
            throw new BadRequestError("this role code already exist");
        }
        const role = Role.create(input);
        await this.roleRepo.save(role);
    }
}
//# sourceMappingURL=createRole.usecase.js.map