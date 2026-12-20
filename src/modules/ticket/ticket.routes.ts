import { Router } from "express";
import { authenticate } from "../../shared/middleware/auth.middleware";
import { validatePermission } from "../../shared/middleware/permission";
import { tenantScope } from "../../shared/middleware/tenantScope.middleware";
import { validate } from "../../shared/middleware/validate";
import { PermissionCode } from "../role/permission.enum";
import { ticketRepo } from "../repo";
import { TicketController } from "./ticket.controller";
import {
  adminUpdateTicketSchema,
  bulkUpdateTicketsSchema,
  createTicketSchema,
  listAdminTicketsQuerySchema,
  listMyTicketsQuerySchema,
  replyTicketSchema,
  ticketIdParamSchema,
} from "./validation";

const router = Router();
const controller = new TicketController(ticketRepo);

router.use(authenticate, tenantScope);

/**
 * @openapi
 * /api/v1/tickets:
 *   post:
 *     tags: [Tickets]
 *     summary: Submit a new feedback or support ticket (authenticated HMS staff)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description, type]
 *     responses:
 *       201:
 *         description: Ticket created
 */
router.post("/", validate({ body: createTicketSchema }), controller.create);

/**
 * @openapi
 * /api/v1/tickets/mine:
 *   get:
 *     tags: [Tickets]
 *     summary: List tickets created by the authenticated user
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Paginated list of own tickets
 */
router.get(
  "/mine",
  validate({ query: listMyTicketsQuerySchema }),
  controller.listMine,
);

/**
 * @openapi
 * /api/v1/tickets/notifications:
 *   get:
 *     tags: [Tickets]
 *     summary: List recent in-app ticket notifications for the authenticated user
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: List of in-app notifications
 */
router.get("/notifications", controller.listNotifications);

/**
 * @openapi
 * /api/v1/tickets/notifications/{id}/read:
 *   patch:
 *     tags: [Tickets]
 *     summary: Mark an in-app notification as read
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Notification marked read
 */
router.patch("/notifications/:id/read", controller.markNotificationRead);

/**
 * @openapi
 * /api/v1/tickets/admin:
 *   get:
 *     tags: [Tickets]
 *     summary: List all tenant tickets with filters, search, and sorting (admin)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Paginated list of tenant tickets
 */
router.get(
  "/admin",
  validatePermission([PermissionCode.TicketRead, PermissionCode.TicketManage]),
  validate({ query: listAdminTicketsQuerySchema }),
  controller.listAdmin,
);

/**
 * @openapi
 * /api/v1/tickets/admin/bulk:
 *   patch:
 *     tags: [Tickets]
 *     summary: Bulk assign or update status on tenant tickets
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Bulk update count
 */
router.patch(
  "/admin/bulk",
  validatePermission(PermissionCode.TicketManage),
  validate({ body: bulkUpdateTicketsSchema }),
  controller.bulkUpdate,
);

/**
 * @openapi
 * /api/v1/tickets/{id}:
 *   get:
 *     tags: [Tickets]
 *     summary: Get ticket detail (own ticket or admin)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Ticket detail with comments, attachments, and tags
 */
router.get(
  "/:id",
  validate({ params: ticketIdParamSchema }),
  controller.getDetail,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/replies:
 *   post:
 *     tags: [Tickets]
 *     summary: Add a reply or internal admin note to a ticket
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       201:
 *         description: Reply posted
 */
router.post(
  "/:id/replies",
  validate({ params: ticketIdParamSchema, body: replyTicketSchema }),
  controller.reply,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/close:
 *   patch:
 *     tags: [Tickets]
 *     summary: Close own ticket
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Ticket closed
 */
router.patch(
  "/:id/close",
  validate({ params: ticketIdParamSchema }),
  controller.closeMine,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/reopen:
 *   patch:
 *     tags: [Tickets]
 *     summary: Reopen own resolved/closed ticket within 7 days
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Ticket reopened
 */
router.patch(
  "/:id/reopen",
  validate({ params: ticketIdParamSchema }),
  controller.reopenMine,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/admin:
 *   patch:
 *     tags: [Tickets]
 *     summary: Admin update of ticket status, priority, assignee, or tags
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Ticket updated
 */
router.patch(
  "/:id/admin",
  validatePermission(PermissionCode.TicketManage),
  validate({ params: ticketIdParamSchema, body: adminUpdateTicketSchema }),
  controller.adminUpdate,
);

export const TicketRouter = router;
