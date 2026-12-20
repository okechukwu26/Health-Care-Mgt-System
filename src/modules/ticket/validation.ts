import { z } from "zod";
import {
  TicketPriority,
  TicketStatus,
  TicketType,
} from "../../generated/prisma/enums";

export const createTicketSchema = z.object({
  title: z.string().trim().min(3).max(255),
  description: z.string().trim().min(10).max(5000),
  type: z.nativeEnum(TicketType),
  priority: z
    .enum([TicketPriority.LOW, TicketPriority.MEDIUM, TicketPriority.HIGH])
    .default(TicketPriority.MEDIUM),
  attachments: z
    .array(
      z.object({
        fileName: z.string().trim().min(1).max(255),
        mimeType: z.string().trim().regex(/^image\//, "Must be an image"),
        sizeBytes: z.number().int().positive().max(5 * 1024 * 1024),
        url: z.string().trim().url().max(1024),
        storageKey: z.string().trim().max(512).optional(),
      }),
    )
    .max(3)
    .optional(),
});

export const listMyTicketsQuerySchema = z.object({
  status: z.nativeEnum(TicketStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const listAdminTicketsQuerySchema = z.object({
  status: z.nativeEnum(TicketStatus).optional(),
  type: z.nativeEnum(TicketType).optional(),
  priority: z.nativeEnum(TicketPriority).optional(),
  assigneeId: z.string().uuid().optional(),
  search: z.string().trim().max(120).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  sortBy: z
    .enum(["createdAt", "updatedAt", "priority", "status"])
    .default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const ticketIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const replyTicketSchema = z.object({
  body: z.string().trim().min(1).max(5000),
  isInternal: z.boolean().optional(),
});

export const adminUpdateTicketSchema = z.object({
  status: z.nativeEnum(TicketStatus).optional(),
  priority: z.nativeEnum(TicketPriority).optional(),
  assigneeId: z.string().uuid().nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(64)).max(10).optional(),
});

export const bulkUpdateTicketsSchema = z.object({
  ticketIds: z.array(z.string().uuid()).min(1).max(100),
  status: z.nativeEnum(TicketStatus).optional(),
  assigneeId: z.string().uuid().nullable().optional(),
});
