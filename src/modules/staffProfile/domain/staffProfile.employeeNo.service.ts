// staffProfile.employeeNo.service.ts
import { generateEmployeeNo } from "./staffProfile.employeeNo";
import { StaffProfileRepository } from "./staffProfile.repository";

export class EmployeeNoService {
  constructor(private readonly repo: StaffProfileRepository) {}

  async generate(
    tenantId: string,
    prefix = "EMP",
    maxAttempts = 5,
  ): Promise<string> {
    for (let i = 0; i < maxAttempts; i++) {
      const employeeNo = generateEmployeeNo(prefix);
      const existing = await this.repo.findByEmployeeNo(tenantId, employeeNo);
      if (!existing) return employeeNo;
    }
    throw new Error(
      "Failed to generate a unique employee number after max attempts",
    );
  }
}
