import { v7 as uuidv7 } from "uuid";
import { TicketPriority, TicketStatus } from "../../../generated/prisma/enums";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { auditService } from "../../compliance/audit.service";
import {
  TicketAccessDeniedError,
  TicketNotFoundError,
} from "../domain/ticket.errors";
import { TicketRepository } from "../domain/ticket.repository";

export class ManageTicketUseCase {
  constructor(private readonly ticketRepo: TicketRepository) {}

  async closeByUser(input: {
    ticketId: string;
    tenantId: string;
    callerUserId: string;
  }) {
    return runInTransaction(async () => {
      const ticket = await this.ticketRepo.findById(
        input.ticketId,
        input.tenantId,
      );
      if (!ticket) throw new TicketNotFoundError(input.ticketId);

      const before = { ...ticket.toProps() };
      if (before.authorId !== input.callerUserId) {
        throw new TicketAccessDeniedError();
      }

      ticket.closeByUser();
      await this.ticketRepo.save(ticket);
      const after = ticket.toProps();

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.callerUserId,
        action: "UPDATE",
        entityType: "Ticket",
        entityId: after.id,
        summary: `Closed ticket ${after.ticketNo} by author`,
        before: { status: before.status },
        after: { status: after.status },
      });

      return after;
    });
  }

  async reopenByUser(input: {
    ticketId: string;
    tenantId: string;
    callerUserId: string;
  }) {
    return runInTransaction(async () => {
      const ticket = await this.ticketRepo.findById(
        input.ticketId,
        input.tenantId,
      );
      if (!ticket) throw new TicketNotFoundError(input.ticketId);

      const before = { ...ticket.toProps() };
      if (before.authorId !== input.callerUserId) {
        throw new TicketAccessDeniedError();
      }

      ticket.reopenByUser();
      await this.ticketRepo.save(ticket);
      const after = ticket.toProps();

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.callerUserId,
        action: "UPDATE",
        entityType: "Ticket",
        entityId: after.id,
        summary: `Reopened ticket ${after.ticketNo} by author`,
        before: { status: before.status },
        after: { status: after.status },
      });

      return after;
    });
  }

  async updateByAdmin(input: {
    ticketId: string;
    tenantId: string;
    adminUserId: string;
    status?: TicketStatus | undefined;
    priority?: TicketPriority | undefined;
    assigneeId?: string | null | undefined;
    tags?: string[] | undefined;
  }) {
    return runInTransaction(async () => {
      const ticket = await this.ticketRepo.findById(
        input.ticketId,
        input.tenantId,
      );
      if (!ticket) throw new TicketNotFoundError(input.ticketId);

      const before = { ...ticket.toProps() };

      if (input.status !== undefined && input.status !== before.status) {
        ticket.changeStatusByAdmin(input.status);
      }
      if (input.priority !== undefined && input.priority !== before.priority) {
        ticket.changePriorityByAdmin(input.priority);
      }
      if (input.assigneeId !== undefined) {
        if (input.assigneeId !== null) {
          const assigneeExists = await db().user.findUnique({
            where: { id: input.assigneeId },
            select: { id: true },
          });
          if (!assigneeExists) {
            throw new TicketNotFoundError(`Assignee user ${input.assigneeId}`);
          }
        }
        ticket.assignTo(input.assigneeId);
      }

      await this.ticketRepo.save(ticket);

      if (input.tags !== undefined) {
        await this.ticketRepo.syncTags(
          input.tenantId,
          before.id,
          input.tags,
        );
      }

      const after = ticket.toProps();

      if (
        input.status !== undefined &&
        input.status !== before.status &&
        before.authorId !== input.adminUserId
      ) {
        await db().notification.create({
          data: {
            id: uuidv7(),
            tenantId: input.tenantId,
            userId: before.authorId,
            channel: "IN_APP",
            title: `Ticket ${after.ticketNo} status updated`,
            body: `Your ticket "${after.title}" is now ${after.status.replaceAll("_", " ")}.`,
            metadata: {
              ticketId: after.id,
              ticketNo: after.ticketNo,
              status: after.status,
            },
          },
        });
      }

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "Ticket",
        entityId: after.id,
        summary: `Admin updated ticket ${after.ticketNo}`,
        before: {
          status: before.status,
          priority: before.priority,
          assigneeId: before.assigneeId,
        },
        after: {
          status: after.status,
          priority: after.priority,
          assigneeId: after.assigneeId,
          tags: input.tags,
        },
      });

      return after;
    });
  }

  async bulkUpdateByAdmin(input: {
    tenantId: string;
    adminUserId: string;
    ticketIds: string[];
    assigneeId?: string | null | undefined;
    status?: TicketStatus | undefined;
  }) {
    return runInTransaction(async () => {
      const updatedCount = await this.ticketRepo.bulkUpdate(
        input.tenantId,
        input.ticketIds,
        {
          assigneeId: input.assigneeId,
          status: input.status,
        },
      );

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.adminUserId,
        action: "UPDATE",
        entityType: "Ticket",
        summary: `Bulk updated ${updatedCount} ticket(s)`,
        after: {
          ticketIds: input.ticketIds,
          assigneeId: input.assigneeId,
          status: input.status,
        },
      });

      return { updatedCount };
    });
  }
}
