import { NextFunction, Request, Response } from "express";
import { db } from "../../shared/kernel/prisma";
import { successHandler } from "../../shared/middleware/successHandler";
import { AuthContext } from "../../types/express";
import { PermissionCode } from "../role/permission.enum";
import { RoleCode } from "../role/roleEnum";
import { CreateTicketUseCase } from "./application/createTicket.usecase";
import { GetTicketDetailUseCase } from "./application/getTicketDetail.usecase";
import { GetTicketsUseCase } from "./application/getTickets.usecase";
import { ManageTicketUseCase } from "./application/manageTicket.usecase";
import { ReplyToTicketUseCase } from "./application/replyToTicket.usecase";
import { TicketRepository } from "./domain/ticket.repository";

async function isTicketAdmin(auth: AuthContext): Promise<boolean> {
  const flatRole = (auth.roles || []).flatMap((r) => [r.code, r.name]);
  if (
    auth.isSuperAdmin ||
    auth.membershipType === "OWNER" ||
    flatRole.includes(RoleCode.SUPER_ADMIN) ||
    flatRole.includes("OWNER")
  ) {
    return true;
  }

  const role = await db().role.findFirst({
    where: {
      tenantId: auth.tenantId,
      membershipRoles: { some: { membershipId: auth.membershipId } },
      rolePermissions: {
        some: {
          permission: {
            code: { in: [PermissionCode.TicketRead, PermissionCode.TicketManage] },
          },
        },
      },
    },
    select: { id: true },
  });
  return Boolean(role);
}

export class TicketController {
  private readonly createUseCase: CreateTicketUseCase;
  private readonly listUseCase: GetTicketsUseCase;
  private readonly detailUseCase: GetTicketDetailUseCase;
  private readonly replyUseCase: ReplyToTicketUseCase;
  private readonly manageUseCase: ManageTicketUseCase;

  constructor(ticketRepo: TicketRepository) {
    this.createUseCase = new CreateTicketUseCase(ticketRepo);
    this.listUseCase = new GetTicketsUseCase(ticketRepo);
    this.detailUseCase = new GetTicketDetailUseCase(ticketRepo);
    this.replyUseCase = new ReplyToTicketUseCase(ticketRepo);
    this.manageUseCase = new ManageTicketUseCase(ticketRepo);
  }

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await this.createUseCase.execute({
        tenantId: auth.tenantId,
        authorId: auth.userId,
        ...req.body,
      });
      successHandler(res, {
        data,
        message: "Ticket created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  };

  listMine = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const q = req.query as Record<string, unknown>;
      const data = await this.listUseCase.getMyTickets({
        tenantId: auth.tenantId,
        authorId: auth.userId,
        status: q.status as any,
        page: Number(q.page ?? 1),
        limit: Number(q.limit ?? 20),
      });
      successHandler(res, {
        data,
        message: "My tickets fetched successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  listAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const q = req.query as Record<string, unknown>;
      const data = await this.listUseCase.getAdminTickets({
        tenantId: auth.tenantId,
        status: q.status as any,
        type: q.type as any,
        priority: q.priority as any,
        assigneeId: q.assigneeId as string | undefined,
        search: q.search as string | undefined,
        dateFrom: q.dateFrom ? new Date(String(q.dateFrom)) : undefined,
        dateTo: q.dateTo ? new Date(String(q.dateTo)) : undefined,
        sortBy: (q.sortBy as any) ?? "createdAt",
        sortOrder: (q.sortOrder as any) ?? "desc",
        page: Number(q.page ?? 1),
        limit: Number(q.limit ?? 20),
      });
      successHandler(res, {
        data,
        message: "Tenant tickets fetched successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  getDetail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const admin = await isTicketAdmin(auth);
      const data = await this.detailUseCase.execute({
        ticketId: String(req.params.id),
        tenantId: auth.tenantId,
        callerUserId: auth.userId,
        isAdmin: admin,
      });
      successHandler(res, {
        data,
        message: "Ticket detail fetched successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  reply = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const admin = await isTicketAdmin(auth);
      const data = await this.replyUseCase.execute({
        ticketId: String(req.params.id),
        tenantId: auth.tenantId,
        callerUserId: auth.userId,
        isAdmin: admin,
        isPlatformAdmin: Boolean(req.platformAdmin),
        body: req.body.body,
        isInternal: req.body.isInternal,
      });
      successHandler(res, {
        data,
        message: "Reply posted successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  };

  closeMine = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await this.manageUseCase.closeByUser({
        ticketId: String(req.params.id),
        tenantId: auth.tenantId,
        callerUserId: auth.userId,
      });
      successHandler(res, {
        data,
        message: "Ticket closed",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  reopenMine = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await this.manageUseCase.reopenByUser({
        ticketId: String(req.params.id),
        tenantId: auth.tenantId,
        callerUserId: auth.userId,
      });
      successHandler(res, {
        data,
        message: "Ticket reopened",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  adminUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await this.manageUseCase.updateByAdmin({
        ticketId: String(req.params.id),
        tenantId: auth.tenantId,
        adminUserId: auth.userId,
        ...req.body,
      });
      successHandler(res, {
        data,
        message: "Ticket updated",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  bulkUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const data = await this.manageUseCase.bulkUpdateByAdmin({
        tenantId: auth.tenantId,
        adminUserId: auth.userId,
        ...req.body,
      });
      successHandler(res, {
        data,
        message: "Tickets updated in bulk",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  listNotifications = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const items = await db().notification.findMany({
        where: {
          tenantId: auth.tenantId,
          userId: auth.userId,
          channel: "IN_APP",
        },
        orderBy: { createdAt: "desc" },
        take: 30,
      });
      successHandler(res, {
        data: items,
        message: "Notifications fetched",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };

  markNotificationRead = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const auth = req.auth as AuthContext;
      await db().notification.updateMany({
        where: {
          id: String(req.params.id),
          tenantId: auth.tenantId,
          userId: auth.userId,
        },
        data: { isRead: true },
      });
      successHandler(res, {
        data: { id: String(req.params.id), isRead: true },
        message: "Notification marked as read",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  };
}
