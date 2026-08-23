import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { DepartmentEntity, departmentProps } from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";
export declare class PrismaDepartmentRepository implements DepartmentRepository {
    save(payload: DepartmentEntity): Promise<void>;
    findById(id: string, tenantId: string): Promise<DepartmentEntity | null>;
    findByLocation(id: string, locationId: string, tenantId: string): Promise<DepartmentEntity | null>;
    findByName(name: string, locationId: string, tenantId: string): Promise<DepartmentEntity | null>;
    findDepartments(where: Prisma.DepartmentWhereInput, select: Prisma.DepartmentSelect): Promise<departmentProps[] | []>;
    getPaginatedDepartments(page: number, limit: number, where: Prisma.DepartmentWhereInput, select: Prisma.DepartmentSelect): Promise<PaginatedResult<DepartmentEntity[] | []>>;
    private toDomain;
}
//# sourceMappingURL=prismaDepartmentRepository.d.ts.map