import { StaffProfileRepository } from "./staffProfile.repository";
export declare class EmployeeNoService {
    private readonly repo;
    constructor(repo: StaffProfileRepository);
    generate(tenantId: string, prefix?: string, maxAttempts?: number): Promise<string>;
}
//# sourceMappingURL=staffProfile.employeeNo.service.d.ts.map