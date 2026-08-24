import { BadRequestError } from "../../../errors";
import { FeatureKey, LimitKey } from "../../../generated/prisma/enums";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import {
  createDepartmentInput,
  DepartmentEntity,
} from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";

export class CreateDepartmentUsecase {
  constructor(
    private depertmentRepo: DepartmentRepository,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
  ) {}

  async execute(payload: createDepartmentInput) {
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: payload.tenantId,
      limitKey: LimitKey.MAX_DEPARTMENTS,
    });
    const departExist = await this.depertmentRepo.findByName(
      payload.name,
      payload.locationId,
      payload.tenantId,
    );
    if (departExist) {
      throw new BadRequestError(
        `A department with this name ${payload.name} already exist`,
      );
    }
    const department = DepartmentEntity.create(payload);
    await this.depertmentRepo.save(department);
  }
}
