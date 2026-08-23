import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";
export class TerminateStaffProfileUsecase {
    staffProfileRepo;
    constructor(staffProfileRepo) {
        this.staffProfileRepo = staffProfileRepo;
    }
    async execute(id, tenantId, terminationDate) {
        const profile = await this.staffProfileRepo.findById(id, tenantId);
        if (!profile)
            throw new StaffProfileNotFoundError();
        profile.terminate(terminationDate);
        return this.staffProfileRepo.save(profile);
    }
}
//# sourceMappingURL=terminateStaffProfile.usecase.js.map