import { NextFunction, Request, Response, Router } from "express";
import { getPaymentGateway } from "../payment/adapter/paymentGateway.factory";
import { PaymentProvider } from "../../generated/prisma/enums";
import { InvalidWebhookSignatureError } from "../payment/domain/payment.errors";
import { paymentWebhookEventRepo } from "../repo";
import { webhookQueue } from "../../helper/webhookQueue";

const router = Router();

/**
 * @openapi
 * /api/v1/webhooks/payments/paystack:
 *   post:
 *     tags:
 *       - Subscriptions
 *     summary: Paystack webhook endpoint
 *     description: >
 *       Receives Paystack payment events (charge.success, charge.failed,
 *       etc). Requires the raw request body for HMAC signature
 *       verification — must be mounted with express.raw(), not
 *       express.json(). Not intended to be called by clients directly.
 *       Configure this URL once in the Paystack Dashboard under
 *       Settings > API Keys & Webhooks.
 *     operationId: handlePaystackWebhook
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       "200":
 *         description: Event received and queued for processing
 *       "400":
 *         description: Invalid or missing Paystack signature
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const gateway = getPaymentGateway(PaymentProvider.PAYSTACK);
    console.log(gateway);

    let event: any;
    try {
      event = gateway.constructWebhookEvent(
        req.body,
        req.headers as Record<string, string>,
      );
    } catch {
      throw new InvalidWebhookSignatureError();
    }

    const providerEventId: string =
      event.data?.reference ?? event.data?.id?.toString();
    const eventType: string = event.event; // e.g. "charge.success", "charge.failed"
    console.log(providerEventId, eventType);

    if (!providerEventId) {
      // Malformed or unrecognized payload shape — acknowledge so
      // Paystack stops retrying, but don't queue garbage for processing.
      res.status(200).json({ received: true, ignored: true });
      return;
    }

    const alreadyExists = await paymentWebhookEventRepo.existsByProviderEventId(
      PaymentProvider.PAYSTACK,
      providerEventId,
    );

    if (alreadyExists) {
      res.status(200).json({ received: true, duplicate: true });
      return;
    }

    const { id } = await paymentWebhookEventRepo.create({
      provider: PaymentProvider.PAYSTACK,
      providerEventId,
      eventType,
      payload: event,
    });
    console.log(id);
    await webhookQueue.add("process-webhook", {
      webhookEventId: id,
      provider: PaymentProvider.PAYSTACK,
    });

    res.status(200).json({ received: true });
  } catch (error) {
    next(error);
  }
});

export { router as PaystackWebhookRouter };
