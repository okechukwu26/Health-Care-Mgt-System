import { StaffProfile } from "../domain/staffProfile.entity";
import { StaffProfileAlreadyExistsError } from "../domain/staffProfile.errors";
import { BadRequestError } from "../../../errors";
export class CreateStaffProfileUsecase {
    staffProfileRepo;
    employeeNoService;
    locationRepo;
    departmentRepo;
    constructor(staffProfileRepo, employeeNoService, locationRepo, departmentRepo) {
        this.staffProfileRepo = staffProfileRepo;
        this.employeeNoService = employeeNoService;
        this.locationRepo = locationRepo;
        this.departmentRepo = departmentRepo;
    }
    async execute(input) {
        if (input.locationId) {
            const location = await this.locationRepo.findLocationById(input.locationId, input.tenantId);
            if (!location) {
                throw new BadRequestError("location not found");
            }
        }
        if (input.departmentId && input.locationId) {
            const department = await this.departmentRepo.findByLocation(input.departmentId, input.locationId, input.tenantId);
            if (!department) {
                throw new BadRequestError("department not found");
            }
        }
        const existing = await this.staffProfileRepo.findByMembershipId(input.membershipId, input.tenantId);
        if (existing)
            throw new StaffProfileAlreadyExistsError();
        const employeeNo = await this.employeeNoService.generate(input.tenantId);
        const profile = StaffProfile.create({ ...input, employeeNo });
        return this.staffProfileRepo.save(profile);
    }
}
//# sourceMappingURL=createStaffProfile.usecase.js.map