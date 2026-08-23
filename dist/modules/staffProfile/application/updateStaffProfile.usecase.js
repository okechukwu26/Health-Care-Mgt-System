import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";
export class UpdateStaffProfileUsecase {
    staffProfileRepo;
    constructor(staffProfileRepo) {
        this.staffProfileRepo = staffProfileRepo;
    }
    async execute(id, tenantId, input) {
        const profile = await this.staffProfileRepo.findById(id, tenantId);
        console.log(profile);
        if (!profile)
            throw new StaffProfileNotFoundError();
        profile.updateDetails(input);
        return this.staffProfileRepo.save(profile);
    }
}
//# sourceMappingURL=updateStaffProfile.usecase.js.map