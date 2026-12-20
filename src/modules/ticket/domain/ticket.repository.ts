import {
  TicketPriority,
  TicketStatus,
  TicketType,
} from "../../../generated/prisma/enums";
import { PaginatedResult } from "../../../shared/pagination";
import { Ticket, TicketAttachmentInput } from "./ticket.entity";

export interface TicketListFilter {
  tenantId: string;
  authorId?: string | undefined;
  assigneeId?: string | undefined;
  status?: TicketStatus | undefined;
  type?: TicketType | undefined;
  priority?: TicketPriority | undefined;
  search?: string | undefined;
  dateFrom?: Date | undefined;
  dateTo?: Date | undefined;
  sortBy?: "createdAt" | "updatedAt" | "priority" | "status" | undefined;
  sortOrder?: "asc" | "desc" | undefined;
  page: number;
  limit: number;
}

export interface TicketUserSummary {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileUrl: string | null;
}

export interface TicketDetailView {
  id: string;
  tenantId: string;
  ticketNo: string;
  authorId: string;
  assigneeId: string | null;
  title: string;
  description: string;
  type: TicketType;
  priority: TicketPriority;
  status: TicketStatus;
  containsPotentialPii: boolean;
  piiFlagReason: string | null;
  firstRespondedAt: Date | null;
  resolvedAt: Date | null;
  closedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  author: TicketUserSummary;
  assignee: TicketUserSummary | null;
  attachments: Array<{
    id: string;
    fileName: string;
    mimeType: string;
    sizeBytes: number;
    url: string;
    createdAt: Date;
  }>;
  comments: Array<{
    id: string;
    body: string;
    isInternal: boolean;
    createdAt: Date;
    author: TicketUserSummary;
  }>;
  tags: Array<{
    id: string;
    name: string;
    color: string | null;
  }>;
}

export interface TicketRepository {
  findById(id: string, tenantId: string): Promise<Ticket | null>;
  findDetailById(
    id: string,
    tenantId: string,
    includeInternalComments: boolean,
  ): Promise<TicketDetailView | null>;
  findPaginated(
    filter: TicketListFilter,
  ): Promise<PaginatedResult<Record<string, unknown>>>;
  nextTicketNo(tenantId: string): Promise<string>;
  save(ticket: Ticket, attachments?: TicketAttachmentInput[]): Promise<void>;
  addComment(input: {
    id: string;
    tenantId: string;
    ticketId: string;
    authorId?: string | null | undefined;
    platformAuthorId?: string | null | undefined;
    body: string;
    isInternal: boolean;
  }): Promise<void>;
  syncTags(
    tenantId: string,
    ticketId: string,
    tagNames: string[],
  ): Promise<void>;
  bulkUpdate(
    tenantId: string,
    ticketIds: string[],
    patch: {
      assigneeId?: string | null | undefined;
      status?: TicketStatus | undefined;
    },
  ): Promise<number>;
}
