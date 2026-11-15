import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { invoiceRepo } from "../repo";
import {
  createInvoiceSchema,
  voidInvoiceSchema,
  recordPaymentOnInvoiceSchema,
  listInvoicesQuerySchema,
} from "./invoice.validation";
import { CreateInvoiceUseCase } from "./application/createInvoice.usecase";
import { GetInvoiceUseCase } from "./application/getInvoice.usecase";
import { ListInvoicesUseCase } from "./application/listInvoices.usecase";
import { VoidInvoiceUseCase } from "./application/voidInvoice.usecase";
import { RecordPaymentOnInvoiceUseCase } from "./application/recordPaymentOnInvoice.usecase";
import { GetInvoiceStatsUseCase } from "./application/getInvoiceStats.usecase";

const router = Router();

const createInvoiceUsecase = new CreateInvoiceUseCase(invoiceRepo);
const getInvoiceUsecase = new GetInvoiceUseCase(invoiceRepo);
const listInvoicesUsecase = new ListInvoicesUseCase(invoiceRepo);
const voidInvoiceUsecase = new VoidInvoiceUseCase(invoiceRepo);
const recordPaymentUsecase = new RecordPaymentOnInvoiceUseCase(invoiceRepo);
const getInvoiceStatsUsecase = new GetInvoiceStatsUseCase(invoiceRepo);

/**
 * @openapi
 * /api/v1/invoices:
 *   post:
 *     tags:
 *       - Finance & Invoices
 *     summary: Create a new invoice
 *     description: Creates an invoice with line items, calculating subtotal, taxes, discounts, and total balance due.
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/",
  validatePermission(PermissionCode.FinanceInvoiceCreate),
  validate({ body: createInvoiceSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await createInvoiceUsecase.execute({
        ...req.body,
        tenantId,
        createdById: userId,
      });

      successHandler(res, {
        data,
        message: "Invoice created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/invoices:
 *   get:
 *     tags:
 *       - Finance & Invoices
 *     summary: List invoices with pagination and filters
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/",
  validatePermission(PermissionCode.FinanceInvoiceRead),
  validate({ query: listInvoicesQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await listInvoicesUsecase.execute({
        ...req.query,
        tenantId,
      });

      successHandler(res, {
        data,
        message: "Invoices retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/invoices/stats:
 *   get:
 *     tags:
 *       - Finance & Invoices
 *     summary: Get invoice overview stats
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/stats",
  validatePermission(PermissionCode.FinanceInvoiceRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getInvoiceStatsUsecase.execute(tenantId);

      successHandler(res, {
        data,
        message: "Invoice statistics retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/invoices/{id}:
 *   get:
 *     tags:
 *       - Finance & Invoices
 *     summary: Get invoice by ID
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:id",
  validatePermission(PermissionCode.FinanceInvoiceRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await getInvoiceUsecase.execute(id, tenantId);

      successHandler(res, {
        data,
        message: "Invoice retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/invoices/{id}/void:
 *   post:
 *     tags:
 *       - Finance & Invoices
 *     summary: Void an invoice
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/:id/void",
  validatePermission(PermissionCode.FinanceInvoiceVoid),
  validate({ body: voidInvoiceSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await voidInvoiceUsecase.execute({
        invoiceId: id,
        tenantId,
        reason: req.body.reason,
      });

      successHandler(res, {
        data,
        message: "Invoice voided successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/invoices/{id}/record-payment:
 *   post:
 *     tags:
 *       - Finance & Invoices
 *     summary: Record payment against an invoice
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/:id/record-payment",
  validatePermission(PermissionCode.FinancePaymentRecord),
  validate({ body: recordPaymentOnInvoiceSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, userId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const data = await recordPaymentUsecase.execute({
        invoiceId: id,
        tenantId,
        amount: req.body.amount,
        paymentMethod: req.body.paymentMethod,
        createdById: userId,
      });

      successHandler(res, {
        data,
        message: "Payment recorded against invoice successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as InvoiceRouter };
