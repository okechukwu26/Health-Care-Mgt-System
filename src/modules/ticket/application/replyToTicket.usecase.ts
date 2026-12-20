import { v7 as uuidv7 } from "uuid";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { auditService } from "../../compliance/audit.service";
import {
  TicketAccessDeniedError,
  TicketNotFoundError,
  TicketValidationError,
} from "../domain/ticket.errors";
import { TicketRepository } from "../domain/ticket.repository";

export interface ReplyToTicketInput {
  ticketId: string;
  tenantId: string;
  callerUserId: string;
  isAdmin: boolean;
  isPlatformAdmin?: boolean | undefined;
  body: string;
  isInternal?: boolean | undefined;
}

export class ReplyToTicketUseCase {
  constructor(private readonly ticketRepo: TicketRepository) {}

  async execute(input: ReplyToTicketInput) {
    const body = input.body.trim();
    if (!body) {
      throw new TicketValidationError("Reply message cannot be empty");
    }

    return runInTransaction(async () => {
      const ticket = await this.ticketRepo.findById(
        input.ticketId,
        input.tenantId,
      );
      if (!ticket) {
        throw new TicketNotFoundError(input.ticketId);
      }

      const props = ticket.toProps();
      if (!input.isAdmin && props.authorId !== input.callerUserId) {
        throw new TicketAccessDeniedError();
      }

      const isInternal = input.isAdmin ? Boolean(input.isInternal) : false;
      const commentId = uuidv7();

      await this.ticketRepo.addComment({
        id: commentId,
        tenantId: input.tenantId,
        ticketId: props.id,
        authorId: input.isPlatformAdmin ? null : input.callerUserId,
        platformAuthorId: input.isPlatformAdmin ? input.callerUserId : null,
        body,
        isInternal,
      });

      if (input.isAdmin && !isInternal) {
        ticket.markFirstResponded(new Date());
        await this.ticketRepo.save(ticket);

        if (props.authorId !== input.callerUserId) {
          await db().notification.create({
            data: {
              id: uuidv7(),
              tenantId: input.tenantId,
              userId: props.authorId,
              channel: "IN_APP",
              title: `Reply on ticket ${props.ticketNo}`,
              body: `Support replied to "${props.title}".`,
              metadata: {
                ticketId: props.id,
                ticketNo: props.ticketNo,
                commentId,
              },
            },
          });
        }
      }

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.callerUserId,
        action: "UPDATE",
        entityType: "TicketComment",
        entityId: commentId,
        summary: `Added ${isInternal ? "internal note" : "reply"} to ${props.ticketNo}`,
      });

      return { id: commentId, ticketId: props.id, isInternal };
    });
  }
}
