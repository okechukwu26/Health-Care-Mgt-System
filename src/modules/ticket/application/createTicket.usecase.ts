import { TicketPriority, TicketType } from "../../../generated/prisma/enums";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { auditService } from "../../compliance/audit.service";
import { Ticket, TicketAttachmentInput } from "../domain/ticket.entity";
import { TicketRepository } from "../domain/ticket.repository";

export interface CreateTicketInput {
  tenantId: string;
  authorId: string;
  title: string;
  description: string;
  type: TicketType;
  priority: TicketPriority;
  attachments?: TicketAttachmentInput[] | undefined;
}

export class CreateTicketUseCase {
  constructor(private readonly ticketRepo: TicketRepository) {}

  async execute(input: CreateTicketInput) {
    return runInTransaction(async () => {
      const ticketNo = await this.ticketRepo.nextTicketNo(input.tenantId);
      const ticket = Ticket.create({
        tenantId: input.tenantId,
        ticketNo,
        authorId: input.authorId,
        title: input.title,
        description: input.description,
        type: input.type,
        priority: input.priority,
        attachments: input.attachments,
      });

      await this.ticketRepo.save(ticket, input.attachments ?? []);
      const props = ticket.toProps();

      await auditService.record({
        tenantId: input.tenantId,
        actorUserId: input.authorId,
        action: "CREATE",
        entityType: "Ticket",
        entityId: props.id,
        summary: `Created ticket ${props.ticketNo} (${props.type})`,
        after: {
          ticketNo: props.ticketNo,
          type: props.type,
          priority: props.priority,
          containsPotentialPii: props.containsPotentialPii,
        },
      });

      return props;
    });
  }
}
