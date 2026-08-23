import { departmentProps } from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";
interface departmentQuery {
    page?: number;
    limit?: number;
    search: string;
    active?: string;
    locationId?: string;
    tenantId: string;
}
export declare class GetDepartmentUseCase {
    private departmentRepo;
    constructor(departmentRepo: DepartmentRepository);
    getAllDepartments(payload: departmentQuery): Promise<departmentProps[] | import("../../../shared/pagination").PaginatedResult<import("../domain/department.entity").DepartmentEntity[] | []>>;
    getDepartment(id: string, tenantId: string): Promise<departmentProps>;
}
export {};
//# sourceMappingURL=getDepartment.d.ts.map