import {
  TicketAccessDeniedError,
  TicketNotFoundError,
} from "../domain/ticket.errors";
import { TicketRepository } from "../domain/ticket.repository";

export interface GetTicketDetailInput {
  ticketId: string;
  tenantId: string;
  callerUserId: string;
  isAdmin: boolean;
}

export class GetTicketDetailUseCase {
  constructor(private readonly ticketRepo: TicketRepository) {}

  async execute(input: GetTicketDetailInput) {
    const detail = await this.ticketRepo.findDetailById(
      input.ticketId,
      input.tenantId,
      input.isAdmin,
    );
    if (!detail) {
      throw new TicketNotFoundError(input.ticketId);
    }
    if (!input.isAdmin && detail.authorId !== input.callerUserId) {
      throw new TicketAccessDeniedError();
    }
    return detail;
  }
}
