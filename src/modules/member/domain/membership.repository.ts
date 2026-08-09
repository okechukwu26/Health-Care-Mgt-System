import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Membership } from "./membership.entity";

export interface MembershipRepository {
  findByUserAndTenant(
    userId: string,
    tenantId: string,
  ): Promise<Membership | null>;
  save(membership: Membership): Promise<Membership>;
  findMemberByUserId(userId: string): Promise<Membership | null>;
  findAllPaginationMembers(
    page: number,
    limit: number,
    where: Prisma.MembershipWhereInput,
    select: Prisma.MembershipSelect,
  ): Promise<PaginatedResult<Membership[] | []>>;
  // findTenantsByEmail(email: string): Promise<UserTenant[]>;
}
