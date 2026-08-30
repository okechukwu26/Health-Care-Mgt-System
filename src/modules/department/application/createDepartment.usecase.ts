import { BadRequestError } from "../../../errors";
import { FeatureKey, LimitKey } from "../../../generated/prisma/enums";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import {
  createDepartmentInput,
  DepartmentEntity,
} from "../domain/department.entity";
import { DepartmentRepository } from "../domain/department.repository";
interface DepartmentImageInput {
  url: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
}
export interface CreateDepartmentInput extends Omit<
  createDepartmentInput,
  "images"
> {
  images?: DepartmentImageInput[];
}

function generateDepartmentCode(name: string): string {
  const nameSlug = name
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .map((word) => word.slice(0, 4))
    .slice(0, 2)
    .join("-");

  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `DEPT-${nameSlug}-${suffix}`;
}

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

    const code = await this.generateUniqueCode(payload.name, payload.tenantId);

    const department = DepartmentEntity.create({
      ...payload,
      code,
      ...(payload.departmentImages?.length && {
        departmentImages: payload.departmentImages.map((img, index) => ({
          url: img.url,
          fileName: img.fileName!,
          mimeType: img.mimeType!,
          size: img.size!,
          sortOrder: index,
          isPrimary: index === 0,
        })),
      }),
    });
    console.log(department);

    return this.depertmentRepo.save(department);
  }
  private async generateUniqueCode(
    name: string,
    tenantId: string,
  ): Promise<string> {
    const MAX_ATTEMPTS = 5;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const code = generateDepartmentCode(name);
      const existing = await this.depertmentRepo.findByCode(code, tenantId);
      if (!existing) return code;
    }

    throw new BadRequestError(
      "Failed to generate a unique department code. Please try again.",
    );
  }
}
