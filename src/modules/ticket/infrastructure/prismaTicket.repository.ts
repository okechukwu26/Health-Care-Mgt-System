import { v7 as uuidv7 } from "uuid";
import { Prisma } from "../../../generated/prisma/client";
import { TicketStatus } from "../../../generated/prisma/enums";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  Ticket,
  TicketAttachmentInput,
  TicketProps,
} from "../domain/ticket.entity";
import {
  TicketDetailView,
  TicketListFilter,
  TicketRepository,
} from "../domain/ticket.repository";

const USER_SUMMARY_SELECT = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  profileUrl: true,
} as const;

export class PrismaTicketRepository implements TicketRepository {
  async findById(id: string, tenantId: string): Promise<Ticket | null> {
    const row = await db().ticket.findFirst({
      where: { id, tenantId, deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async findDetailById(
    id: string,
    tenantId: string,
    includeInternalComments: boolean,
  ): Promise<TicketDetailView | null> {
    const row = await db().ticket.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        author: { select: USER_SUMMARY_SELECT },
        assignee: { select: USER_SUMMARY_SELECT },
        attachments: {
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            fileName: true,
            mimeType: true,
            sizeBytes: true,
            url: true,
            createdAt: true,
          },
        },
        comments: {
          ...(includeInternalComments ? {} : { where: { isInternal: false } }),
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            body: true,
            isInternal: true,
            createdAt: true,
            author: { select: USER_SUMMARY_SELECT },
            platformAuthor: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        tags: {
          select: {
            tag: {
              select: { id: true, name: true, color: true },
            },
          },
        },
      },
    });

    if (!row) return null;

    return {
      id: row.id,
      tenantId: row.tenantId,
      ticketNo: row.ticketNo,
      authorId: row.authorId,
      assigneeId: row.assigneeId,
      title: row.title,
      description: row.description,
      type: row.type,
      priority: row.priority,
      status: row.status,
      containsPotentialPii: row.containsPotentialPii,
      piiFlagReason: row.piiFlagReason,
      firstRespondedAt: row.firstRespondedAt,
      resolvedAt: row.resolvedAt,
      closedAt: row.closedAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      author: row.author,
      assignee: row.assignee,
      attachments: row.attachments,
      comments: row.comments.map((c) => ({
        id: c.id,
        body: c.body,
        isInternal: c.isInternal,
        createdAt: c.createdAt,
        author: c.author ?? {
          id: c.platformAuthor?.id ?? "platform-admin",
          firstName: c.platformAuthor?.firstName ?? "Platform",
          lastName: c.platformAuthor?.lastName ?? "Admin",
          email: c.platformAuthor?.email ?? "",
          profileUrl: null,
        },
      })),
      tags: row.tags.map((t) => t.tag),
    };
  }

  async findPaginated(
    filter: TicketListFilter,
  ): Promise<PaginatedResult<Record<string, unknown>>> {
    const where: Prisma.TicketWhereInput = {
      tenantId: filter.tenantId,
      deletedAt: null,
      ...(filter.authorId ? { authorId: filter.authorId } : {}),
      ...(filter.assigneeId ? { assigneeId: filter.assigneeId } : {}),
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.type ? { type: filter.type } : {}),
      ...(filter.priority ? { priority: filter.priority } : {}),
      ...(filter.dateFrom || filter.dateTo
        ? {
            createdAt: {
              ...(filter.dateFrom ? { gte: filter.dateFrom } : {}),
              ...(filter.dateTo ? { lte: filter.dateTo } : {}),
            },
          }
        : {}),
      ...(filter.search
        ? {
            OR: [
              { title: { contains: filter.search } },
              { ticketNo: { contains: filter.search } },
              { description: { contains: filter.search } },
            ],
          }
        : {}),
    };

    const sortField = filter.sortBy ?? "createdAt";
    const sortDir = filter.sortOrder ?? "desc";

    return paginate("ticket", {
      where,
      page: filter.page,
      limit: filter.limit,
      orderBy: { [sortField]: sortDir },
      select: {
        id: true,
        ticketNo: true,
        title: true,
        type: true,
        priority: true,
        status: true,
        containsPotentialPii: true,
        piiFlagReason: true,
        firstRespondedAt: true,
        resolvedAt: true,
        closedAt: true,
        createdAt: true,
        updatedAt: true,
        author: { select: USER_SUMMARY_SELECT },
        assignee: { select: USER_SUMMARY_SELECT },
        _count: { select: { comments: true, attachments: true } },
        tags: {
          select: {
            tag: { select: { id: true, name: true, color: true } },
          },
        },
      },
    });
  }

  async nextTicketNo(tenantId: string): Promise<string> {
    const count = await db().ticket.count({ where: { tenantId } });
    const next = count + 1;
    return `TCK-${String(next).padStart(5, "0")}`;
  }

  async save(
    ticket: Ticket,
    attachments: TicketAttachmentInput[] = [],
  ): Promise<void> {
    const props = ticket.toProps();
    await db().ticket.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        ticketNo: props.ticketNo,
        authorId: props.authorId,
        assigneeId: props.assigneeId,
        title: props.title,
        description: props.description,
        type: props.type,
        priority: props.priority,
        status: props.status,
        containsPotentialPii: props.containsPotentialPii,
        piiFlagReason: props.piiFlagReason,
        firstRespondedAt: props.firstRespondedAt,
        resolvedAt: props.resolvedAt,
        closedAt: props.closedAt,
        createdAt: props.createdAt,
        updatedAt: props.updatedAt,
        deletedAt: props.deletedAt,
      },
      update: {
        assigneeId: props.assigneeId,
        title: props.title,
        description: props.description,
        type: props.type,
        priority: props.priority,
        status: props.status,
        containsPotentialPii: props.containsPotentialPii,
        piiFlagReason: props.piiFlagReason,
        firstRespondedAt: props.firstRespondedAt,
        resolvedAt: props.resolvedAt,
        closedAt: props.closedAt,
        updatedAt: props.updatedAt,
        deletedAt: props.deletedAt,
      },
    });

    if (attachments.length > 0) {
      await db().ticketAttachment.createMany({
        data: attachments.map((att) => ({
          id: uuidv7(),
          tenantId: props.tenantId,
          ticketId: props.id,
          uploadedById: props.authorId,
          fileName: att.fileName,
          mimeType: att.mimeType,
          sizeBytes: att.sizeBytes,
          url: att.url,
          storageKey: att.storageKey ?? null,
        })),
      });
    }
  }

  async addComment(input: {
    id: string;
    tenantId: string;
    ticketId: string;
    authorId?: string | null | undefined;
    platformAuthorId?: string | null | undefined;
    body: string;
    isInternal: boolean;
  }): Promise<void> {
    await db().ticketComment.create({
      data: {
        id: input.id,
        tenantId: input.tenantId,
        ticketId: input.ticketId,
        authorId: input.authorId ?? null,
        platformAuthorId: input.platformAuthorId ?? null,
        body: input.body,
        isInternal: input.isInternal,
      },
    });
  }

  async syncTags(
    tenantId: string,
    ticketId: string,
    tagNames: string[],
  ): Promise<void> {
    const cleanNames = Array.from(
      new Set(
        tagNames
          .map((n) => n.trim().toLowerCase())
          .filter((n) => n.length > 0 && n.length <= 64),
      ),
    );

    await db().ticketTagAssignment.deleteMany({
      where: { tenantId, ticketId },
    });

    for (const name of cleanNames) {
      const tag = await db().ticketTag.upsert({
        where: { tenantId_name: { tenantId, name } },
        create: {
          id: uuidv7(),
          tenantId,
          name,
        },
        update: {},
      });

      await db().ticketTagAssignment.create({
        data: {
          id: uuidv7(),
          tenantId,
          ticketId,
          tagId: tag.id,
        },
      });
    }
  }

  async bulkUpdate(
    tenantId: string,
    ticketIds: string[],
    patch: {
      assigneeId?: string | null | undefined;
      status?: TicketStatus | undefined;
    },
  ): Promise<number> {
    if (ticketIds.length === 0) return 0;
    const now = new Date();
    const res = await db().ticket.updateMany({
      where: {
        tenantId,
        id: { in: ticketIds },
        deletedAt: null,
      },
      data: {
        ...(patch.assigneeId !== undefined
          ? { assigneeId: patch.assigneeId }
          : {}),
        ...(patch.status !== undefined
          ? {
              status: patch.status,
              ...(patch.status === "RESOLVED" ? { resolvedAt: now } : {}),
              ...(patch.status === "CLOSED"
                ? { closedAt: now }
                : { closedAt: null }),
            }
          : {}),
        updatedAt: now,
      },
    });
    return res.count;
  }

  private toDomain(row: any): Ticket {
    const props: TicketProps = {
      id: row.id,
      tenantId: row.tenantId,
      ticketNo: row.ticketNo,
      authorId: row.authorId,
      assigneeId: row.assigneeId,
      title: row.title,
      description: row.description,
      type: row.type,
      priority: row.priority,
      status: row.status,
      containsPotentialPii: row.containsPotentialPii,
      piiFlagReason: row.piiFlagReason,
      firstRespondedAt: row.firstRespondedAt,
      resolvedAt: row.resolvedAt,
      closedAt: row.closedAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
    };
    return Ticket.reconstitute(props);
  }
}
