import { v7 as uuidv7 } from "uuid";
import {
  TicketPriority,
  TicketStatus,
  TicketType,
} from "../../../generated/prisma/enums";
import {
  TicketReopenWindowExpiredError,
  TicketValidationError,
} from "./ticket.errors";

export const MAX_TICKET_ATTACHMENTS = 3;
export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
export const REOPEN_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

export interface TicketAttachmentInput {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  storageKey?: string | null | undefined;
}

export interface TicketProps {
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
  deletedAt: Date | null;
}

const PII_PATTERNS: Array<{ reason: string; regex: RegExp }> = [
  {
    reason: "Potential MRN identifier detected",
    regex: /\bMRN[-:\s#]*[A-Z0-9]{4,}\b/i,
  },
  {
    reason: "Potential 11-digit national ID detected",
    regex: /\b\d{11}\b/,
  },
  {
    reason: "Potential patient DOB/name label detected",
    regex: /\b(patient\s*name|dob|date\s*of\s*birth)\s*[:=]\s*\S+/i,
  },
];

export function detectPotentialPii(text: string): {
  flagged: boolean;
  reason: string | null;
} {
  for (const pattern of PII_PATTERNS) {
    if (pattern.regex.test(text)) {
      return { flagged: true, reason: pattern.reason };
    }
  }
  return { flagged: false, reason: null };
}

export class Ticket {
  private constructor(private props: TicketProps) {}

  static create(input: {
    tenantId: string;
    ticketNo: string;
    authorId: string;
    title: string;
    description: string;
    type: TicketType;
    priority: TicketPriority;
    attachments?: TicketAttachmentInput[] | undefined;
  }): Ticket {
    const title = input.title.trim();
    const description = input.description.trim();

    if (title.length < 3 || title.length > 255) {
      throw new TicketValidationError(
        "Title must be between 3 and 255 characters",
      );
    }
    if (description.length < 10) {
      throw new TicketValidationError(
        "Description must be at least 10 characters",
      );
    }

    const attachments = input.attachments ?? [];
    if (attachments.length > MAX_TICKET_ATTACHMENTS) {
      throw new TicketValidationError(
        `Maximum of ${MAX_TICKET_ATTACHMENTS} image attachments allowed`,
      );
    }
    for (const att of attachments) {
      if (att.sizeBytes > MAX_ATTACHMENT_BYTES) {
        throw new TicketValidationError(
          `Attachment ${att.fileName} exceeds 5 MB limit`,
        );
      }
      if (!att.mimeType.startsWith("image/")) {
        throw new TicketValidationError(
          `Attachment ${att.fileName} must be an image`,
        );
      }
    }

    const piiCheck = detectPotentialPii(`${title}\n${description}`);
    const now = new Date();

    return new Ticket({
      id: uuidv7(),
      tenantId: input.tenantId,
      ticketNo: input.ticketNo,
      authorId: input.authorId,
      assigneeId: null,
      title,
      description,
      type: input.type,
      priority: input.priority,
      status: "OPEN",
      containsPotentialPii: piiCheck.flagged,
      piiFlagReason: piiCheck.reason,
      firstRespondedAt: null,
      resolvedAt: null,
      closedAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
    });
  }

  static reconstitute(props: TicketProps): Ticket {
    return new Ticket({ ...props });
  }

  closeByUser(now = new Date()): void {
    if (this.props.status === "CLOSED") {
      throw new TicketValidationError("Ticket is already closed");
    }
    this.props.status = "CLOSED";
    this.props.closedAt = now;
    this.props.updatedAt = now;
  }

  reopenByUser(now = new Date()): void {
    if (this.props.status !== "RESOLVED" && this.props.status !== "CLOSED") {
      throw new TicketValidationError(
        "Only resolved or closed tickets can be reopened",
      );
    }
    const anchor = this.props.resolvedAt ?? this.props.closedAt;
    if (!anchor || now.getTime() - anchor.getTime() > REOPEN_WINDOW_MS) {
      throw new TicketReopenWindowExpiredError();
    }
    this.props.status = "OPEN";
    this.props.closedAt = null;
    this.props.updatedAt = now;
  }

  changeStatusByAdmin(status: TicketStatus, now = new Date()): void {
    this.props.status = status;
    if (status === "RESOLVED" && !this.props.resolvedAt) {
      this.props.resolvedAt = now;
    }
    if (status === "CLOSED") {
      this.props.closedAt = now;
    } else {
      this.props.closedAt = null;
    }
    if (status !== "OPEN" && !this.props.firstRespondedAt) {
      this.props.firstRespondedAt = now;
    }
    this.props.updatedAt = now;
  }

  changePriorityByAdmin(priority: TicketPriority, now = new Date()): void {
    this.props.priority = priority;
    this.props.updatedAt = now;
  }

  assignTo(assigneeId: string | null, now = new Date()): void {
    this.props.assigneeId = assigneeId;
    if (assigneeId && this.props.status === "OPEN") {
      this.props.status = "IN_PROGRESS";
    }
    this.props.updatedAt = now;
  }

  markFirstResponded(now = new Date()): void {
    if (!this.props.firstRespondedAt) {
      this.props.firstRespondedAt = now;
    }
    this.props.updatedAt = now;
  }

  toProps(): Readonly<TicketProps> {
    return this.props;
  }
}
