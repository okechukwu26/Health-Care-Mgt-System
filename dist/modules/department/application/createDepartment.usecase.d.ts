import { createDepartmentInput } from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";
export declare class CreateDepartmentUsecase {
    private depertmentRepo;
    constructor(depertmentRepo: DepartmentRepository);
    execute(payload: createDepartmentInput): Promise<void>;
}
//# sourceMappingURL=createDepartment.usecase.d.ts.map