import { BadRequestError } from "../../../errors";
import {
  createDepartmentInput,
  DepartmentEntity,
} from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";

export class CreateDepartmentUsecase {
  constructor(private depertmentRepo: DepartmentRepository) {}

  async execute(payload: createDepartmentInput) {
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
