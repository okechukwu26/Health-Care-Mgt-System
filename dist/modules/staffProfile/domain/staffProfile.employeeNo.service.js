// staffProfile.employeeNo.service.ts
import { generateEmployeeNo } from "./staffProfile.employeeNo";
export class EmployeeNoService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async generate(tenantId, prefix = "EMP", maxAttempts = 5) {
        for (let i = 0; i < maxAttempts; i++) {
            const employeeNo = generateEmployeeNo(prefix);
            const existing = await this.repo.findByEmployeeNo(tenantId, employeeNo);
            if (!existing)
                return employeeNo;
        }
        throw new Error("Failed to generate a unique employee number after max attempts");
    }
}
//# sourceMappingURL=staffProfile.employeeNo.service.js.map