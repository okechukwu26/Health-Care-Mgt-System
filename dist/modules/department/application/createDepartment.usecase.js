import { BadRequestError } from "../../../errors";
import { DepartmentEntity, } from "../domain/department.entity";
export class CreateDepartmentUsecase {
    depertmentRepo;
    constructor(depertmentRepo) {
        this.depertmentRepo = depertmentRepo;
    }
    async execute(payload) {
        const departExist = await this.depertmentRepo.findByName(payload.name, payload.locationId, payload.tenantId);
        if (departExist) {
            throw new BadRequestError(`A department with this name ${payload.name} already exist`);
        }
        const department = DepartmentEntity.create(payload);
        await this.depertmentRepo.save(department);
    }
}
//# sourceMappingURL=createDepartment.usecase.js.map