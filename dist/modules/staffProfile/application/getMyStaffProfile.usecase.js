import { NotFoundError } from "../../../errors";
// Only routes that need a staff context check for it
export class GetMyStaffProfileUseCase {
    staffRepo;
    constructor(staffRepo) {
        this.staffRepo = staffRepo;
    }
    async execute(membershipId, tenantId) {
        const profile = await this.staffRepo.findByMembershipId(membershipId, tenantId);
        if (!profile) {
            throw new NotFoundError("No staff profile associated with your account.");
        }
        return profile;
    }
}
//# sourceMappingURL=getMyStaffProfile.usecase.js.map