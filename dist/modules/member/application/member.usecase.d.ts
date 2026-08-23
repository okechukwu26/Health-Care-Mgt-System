import { MembershipStatus } from "../../../generated/prisma/enums";
import { MembershipRepository } from "../domain/membership.repository";
export interface MemberQuery {
    page: number;
    limit: number;
    search: string;
    status: MembershipStatus;
    tenantId: string;
}
export declare class MembershipUsecase {
    private membership;
    constructor(membership: MembershipRepository);
    getAllPaginatedMembership(payload: MemberQuery): Promise<import("../../../shared/pagination").PaginatedResult<import("../domain/membership.entity").Membership[] | []>>;
    getMemberById(id: string, tenantId: string): Promise<import("../domain/membership.entity").MembershipProps>;
    getMyMember(userId: string, tenantId: string): Promise<import("../domain/membership.entity").MembershipProps>;
    getAllMyMembers(userId: string): Promise<import("../domain/membership.entity").MembershipProps[] | []>;
}
//# sourceMappingURL=member.usecase.d.ts.map