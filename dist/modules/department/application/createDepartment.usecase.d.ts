import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import { createDepartmentInput } from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";
export declare class CreateDepartmentUsecase {
    private depertmentRepo;
    private subscriptionEntitlementServiceRepo;
    constructor(depertmentRepo: DepartmentRepository, subscriptionEntitlementServiceRepo: SubscriptionEntitlementService);
    execute(payload: createDepartmentInput): Promise<void>;
}
//# sourceMappingURL=createDepartment.usecase.d.ts.map