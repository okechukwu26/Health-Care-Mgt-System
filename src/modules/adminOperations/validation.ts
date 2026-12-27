import { z } from "zod";
import {
  AnnouncementSeverity,
  AuditAction,
  MembershipStatus,
} from "../../generated/prisma/enums";

export const membershipIdParamSchema = z.object({
  membershipId: z.string().uuid(),
});

export const listTenantUsersQuerySchema = z.object({
  search: z.string().trim().max(120).optional(),
  status: z.nativeEnum(MembershipStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const listAuditLogsQuerySchema = z.object({
  action: z.nativeEnum(AuditAction).optional(),
  entityType: z.string().trim().max(80).optional(),
  actorUserId: z.string().uuid().optional(),
  search: z.string().trim().max(120).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const toggleFeatureFlagSchema = z.object({
  enabled: z.boolean(),
  scope: z.enum(["TENANT", "PLATFORM"]).default("TENANT"),
  name: z.string().trim().min(2).max(150).optional(),
  description: z.string().trim().max(500).optional(),
});

export const featureFlagKeyParamSchema = z.object({
  key: z.string().trim().min(2).max(100),
});

export const createAnnouncementSchema = z.object({
  title: z.string().trim().min(3).max(200),
  message: z.string().trim().min(3).max(3000),
  severity: z.nativeEnum(AnnouncementSeverity).default("INFO"),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date().nullable().optional(),
  isActive: z.boolean().default(true),
  isPlatformWide: z.boolean().optional(),
});

export const updateAnnouncementSchema = z.object({
  title: z.string().trim().min(3).max(200).optional(),
  message: z.string().trim().min(3).max(3000).optional(),
  severity: z.nativeEnum(AnnouncementSeverity).optional(),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().nullable().optional(),
  isActive: z.boolean().optional(),
});

export const announcementIdParamSchema = z.object({
  id: z.string().uuid(),
});
