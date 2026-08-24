import { NextFunction, Request, Response, Router } from "express";
import { initializeTransactionSchema } from "./validation";
import { AuthContext } from "../../types/express";
import { InitializeTransactionUsecase } from "../subscription/application/initializeTransaction.usecase";
import { paymentRepo, subscriptionRepo, tenantSubEventRepo } from "../repo";
import { successHandler } from "../../shared/middleware/successHandler";

const router = Router();
const initializeTransactionUsecase = new InitializeTransactionUsecase(
  paymentRepo,
  subscriptionRepo,
  tenantSubEventRepo,
);
/**
 * @openapi
 * /api/v1/payment/subscriptions/initialize:
 *   post:
 *     tags:
 *       - Subscriptions
 *     summary: Initialize a subscription payment transaction
 *     description: >
 *       Creates a pending Payment record and returns an authorization URL
 *       to redirect the tenant to for completing payment via the chosen
 *       provider. Payment confirmation happens asynchronously via webhook,
 *       not via this endpoint's response.
 *     operationId: initializeTransaction
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - planId
 *               - planPriceId
 *               - provider
 *               - email
 *             properties:
 *               planId:
 *                 type: string
 *                 format: uuid
 *               planPriceId:
 *                 type: string
 *                 format: uuid
 *               provider:
 *                 type: string
 *                 enum: [STRIPE, PAYSTACK, FLUTTERWAVE]
 *               convertNow:
 *                 type: boolean
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       "200":
 *         description: Transaction initialized successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     authorizationUrl:
 *                       type: string
 *                       example: https://checkout.paystack.com/abc123
 *                     internalRef:
 *                       type: string
 *                       example: PAY-SUB-260822-A3F9K2
 *       "400":
 *         description: Invalid request body, or plan has no active price
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Subscription not found
 */
router.post(
  "/subscriptions/initialize",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = initializeTransactionSchema.parse(req.body);
      const { tenantId, membershipId } = req.auth as AuthContext;
      const data = await initializeTransactionUsecase.execute({
        ...parsed,
        membershipId,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "transaction initialized",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as PaymentRouter };
