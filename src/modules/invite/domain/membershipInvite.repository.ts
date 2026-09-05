import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import {
  MembershipInvite,
  MembershipInviteProps,
} from "./membershipInvite.entity";

export interface MembershipInviteRepository {
  findByTokenHash(tokenHash: string): Promise<MembershipInvite | null>;

  findPendingByEmailAndTenant(
    email: string,
    tenantId: string,
  ): Promise<MembershipInvite | null>;
  findById(id: string, tenantId: string): Promise<MembershipInvite | null>;

  findAllByTenant(
    where: Prisma.MembershipInviteWhereInput,
    select: Prisma.MembershipInviteSelect,
  ): Promise<MembershipInviteProps[] | []>;
  getPaginatedMemberInvite(
    page: number,
    limit: number,
    where: Prisma.MembershipInviteWhereInput,
    select: Prisma.MembershipInviteSelect,
  ): Promise<PaginatedResult<MembershipInvite[] | []>>;
  findPendingByEmail(email: string): Promise<MembershipInvite[]>;

  save(invite: MembershipInvite): Promise<MembershipInvite>;
}
