import { Membership, MembershipProps } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
export declare class PrismaMembershipRepository implements MembershipRepository {
    findByUserAndTenant(userId: string, tenantId: string): Promise<Membership | null>;
    findMemberByUserId(userId: string, tenantId: string): Promise<Readonly<MembershipProps> | null>;
    findTenantMember(id: string, tenantId: string): Promise<Readonly<MembershipProps> | null>;
    findUserById(id: string): Promise<Readonly<MembershipProps> | null>;
    getAllMyMembers(userId: string): Promise<Readonly<MembershipProps>[]>;
    save(membership: Membership): Promise<Membership>;
    findAllPaginationMembers(page: number, limit: number, where: Prisma.MembershipWhereInput, select: Prisma.MembershipSelect): Promise<PaginatedResult<Membership[] | []>>;
    private toDomain;
}
//# sourceMappingURL=prismaMembership.repository.d.ts.map