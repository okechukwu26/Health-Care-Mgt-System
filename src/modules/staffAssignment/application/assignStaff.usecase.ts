import { StaffAssignmentRepository } from "../domain/staffAssignment.repository";
import { StaffAssignment } from "../domain/staffAssignment.entity";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { StaffAssignmentNotFoundError } from "../domain/staffAssignment.errors";
import { BadRequestError, NotFoundError } from "../../../errors";

export class AssignStaffUsecase {
  constructor(private assignmentRepo: StaffAssignmentRepository) {}

  async execute(input: {
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId?: string;
    isPrimary?: boolean;
    startDate?: Date;
  }) {
    const [staffProfile, location] = await Promise.all([
      db().staffProfile.findFirst({
        where: { id: input.staffProfileId, tenantId: input.tenantId, deletedAt: null },
        select: { id: true, membershipId: true },
      }),
      db().location.findFirst({
        where: { id: input.locationId, tenantId: input.tenantId, deletedAt: null },
        select: { id: true },
      }),
    ]);

    if (!staffProfile) {
      throw new NotFoundError("Staff profile not found");
    }
    if (!location) {
      throw new NotFoundError("Location not found");
    }

    if (input.departmentId) {
      const department = await db().department.findFirst({
        where: {
          id: input.departmentId,
          tenantId: input.tenantId,
          locationId: input.locationId,
          deletedAt: null,
        },
        select: { id: true },
      });
      if (!department) {
        throw new NotFoundError("Department not found at selected location");
      }
    }

    const existing = await this.assignmentRepo.findDuplicateActive(
      input.staffProfileId,
      input.locationId,
      input.departmentId ?? null,
      input.tenantId,
    );
    if (existing) {
      throw new BadRequestError(
        "Staff member already has an active assignment at this location and department",
      );
    }

    const assignment = StaffAssignment.create(input);

    const saved = await runInTransaction(async () => {
      if (input.isPrimary) {
        await this.assignmentRepo.unsetPrimaryForStaff(input.staffProfileId);
        await db().staffProfile.update({
          where: { id: input.staffProfileId },
          data: {
            locationId: input.locationId,
            departmentId: input.departmentId ?? null,
          },
        });
      }
      return this.assignmentRepo.save(assignment);
    });

    return saved.toProps();
  }

  async makePrimary(id: string, tenantId: string) {
    const assignment = await this.assignmentRepo.findById(id, tenantId);
    if (!assignment) {
      throw new StaffAssignmentNotFoundError();
    }
    if (!assignment.isActive) {
      throw new BadRequestError("Cannot set an ended assignment as primary");
    }
    if (assignment.isPrimary) {
      throw new BadRequestError("Assignment is already a primary assignment");
    }

    const saved = await runInTransaction(async () => {
      await this.assignmentRepo.unsetPrimaryForStaff(
        assignment.staffProfileId,
        assignment.id,
      );
      assignment.makePrimary();
      await db().staffProfile.update({
        where: { id: assignment.staffProfileId },
        data: {
          locationId: assignment.locationId,
          departmentId: assignment.departmentId,
        },
      });
      return this.assignmentRepo.save(assignment);
    });

    return saved.toProps();
  }

  async makeSecondary(id: string, tenantId: string) {
    const assignment = await this.assignmentRepo.findById(id, tenantId);
    if (!assignment) {
      throw new StaffAssignmentNotFoundError();
    }
    if (!assignment.isActive) {
      throw new BadRequestError("Cannot modify an ended assignment");
    }
    if (!assignment.isPrimary) {
      throw new BadRequestError("Assignment is already a secondary assignment");
    }
    assignment.makeSecondary();
    const saved = await this.assignmentRepo.save(assignment);
    return saved.toProps();
  }
}
