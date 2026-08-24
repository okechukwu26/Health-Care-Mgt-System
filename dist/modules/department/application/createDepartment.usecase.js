import { BadRequestError } from "../../../errors";
import { LimitKey } from "../../../generated/prisma/enums";
import { DepartmentEntity, } from "../domain/department.entity";
export class CreateDepartmentUsecase {
    depertmentRepo;
    subscriptionEntitlementServiceRepo;
    constructor(depertmentRepo, subscriptionEntitlementServiceRepo) {
        this.depertmentRepo = depertmentRepo;
        this.subscriptionEntitlementServiceRepo = subscriptionEntitlementServiceRepo;
    }
    async execute(payload) {
        await this.subscriptionEntitlementServiceRepo.check({
            tenantId: payload.tenantId,
            limitKey: LimitKey.MAX_DEPARTMENTS,
        });
        const departExist = await this.depertmentRepo.findByName(payload.name, payload.locationId, payload.tenantId);
        if (departExist) {
            throw new BadRequestError(`A department with this name ${payload.name} already exist`);
        }
        const department = DepartmentEntity.create(payload);
        await this.depertmentRepo.save(department);
    }
}
//# sourceMappingURL=createDepartment.usecase.js.map