import { StaffProfileRepository } from "../domain/staffProfile.repository";
export declare class TerminateStaffProfileUsecase {
    private staffProfileRepo;
    constructor(staffProfileRepo: StaffProfileRepository);
    execute(id: string, tenantId: string, terminationDate?: Date): Promise<import("../domain/staffProfile.entity").StaffProfile>;
}
//# sourceMappingURL=terminateStaffProfile.usecase.d.ts.map