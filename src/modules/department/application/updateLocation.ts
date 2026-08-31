// application/department/updateDepartment.usecase.ts

import { NotFoundError } from "../../../errors";
import { DepartmentRepository } from "../domain/department.repository";

export interface UpdateDepartmentInput {
  departmentId: string;
  tenantId: string;
  name?: string;

  description?: string | null;
  locationId?: string;
  isActive?: boolean;
}

export class UpdateDepartmentUseCase {
  constructor(private readonly departmentRepo: DepartmentRepository) {}

  async execute(input: UpdateDepartmentInput) {
    const department = await this.departmentRepo.findById(
      input.departmentId,
      input.tenantId,
    );

    if (!department) {
      throw new NotFoundError("Department not found.");
    }

    department.update({
      name: input.name!,

      description: input.description!,
      locationId: input.locationId!,
      isActive: input.isActive!,
    });

    await this.departmentRepo.save(department);

    return department.toProps();
  }
}
