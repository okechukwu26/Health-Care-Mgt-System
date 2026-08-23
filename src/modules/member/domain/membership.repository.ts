import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Membership, MembershipProps } from "./membership.entity";

export interface MembershipRepository {
  findByUserAndTenant(
    userId: string,
    tenantId: string,
  ): Promise<Membership | null>;
  save(membership: Membership): Promise<Membership>;
  findMemberByUserId(
    userId: string,
    tenantId: string,
  ): Promise<MembershipProps | null>;
  findUserById(userId: string): Promise<MembershipProps | null>;
  findTenantMember(
    id: string,
    tenantId: string,
  ): Promise<MembershipProps | null>;
  getAllMyMembers(id: string): Promise<MembershipProps[] | []>;
  findAllPaginationMembers(
    page: number,
    limit: number,
    where: Prisma.MembershipWhereInput,
    select: Prisma.MembershipSelect,
  ): Promise<PaginatedResult<Membership[] | []>>;
  // findTenantsByEmail(email: string): Promise<UserTenant[]>;
}
