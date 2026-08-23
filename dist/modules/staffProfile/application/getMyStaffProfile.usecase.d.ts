import { StaffProfileRepository } from "../domain/staffProfile.repository";
export declare class GetMyStaffProfileUseCase {
    private staffRepo;
    constructor(staffRepo: StaffProfileRepository);
    execute(membershipId: string, tenantId: string): Promise<import("../domain/staffProfile.entity").StaffProfile>;
}
//# sourceMappingURL=getMyStaffProfile.usecase.d.ts.map