import {
  TicketPriority,
  TicketStatus,
  TicketType,
} from "../../../generated/prisma/enums";
import { TicketRepository } from "../domain/ticket.repository";

export interface GetMyTicketsInput {
  tenantId: string;
  authorId: string;
  status?: TicketStatus | undefined;
  page: number;
  limit: number;
}

export interface GetAdminTicketsInput {
  tenantId: string;
  status?: TicketStatus | undefined;
  type?: TicketType | undefined;
  priority?: TicketPriority | undefined;
  assigneeId?: string | undefined;
  search?: string | undefined;
  dateFrom?: Date | undefined;
  dateTo?: Date | undefined;
  sortBy?: "createdAt" | "updatedAt" | "priority" | "status" | undefined;
  sortOrder?: "asc" | "desc" | undefined;
  page: number;
  limit: number;
}

export class GetTicketsUseCase {
  constructor(private readonly ticketRepo: TicketRepository) {}

  async getMyTickets(input: GetMyTicketsInput) {
    return this.ticketRepo.findPaginated({
      tenantId: input.tenantId,
      authorId: input.authorId,
      status: input.status,
      sortBy: "createdAt",
      sortOrder: "desc",
      page: input.page,
      limit: input.limit,
    });
  }

  async getAdminTickets(input: GetAdminTicketsInput) {
    return this.ticketRepo.findPaginated({
      tenantId: input.tenantId,
      status: input.status,
      type: input.type,
      priority: input.priority,
      assigneeId: input.assigneeId,
      search: input.search,
      dateFrom: input.dateFrom,
      dateTo: input.dateTo,
      sortBy: input.sortBy,
      sortOrder: input.sortOrder,
      page: input.page,
      limit: input.limit,
    });
  }
}
