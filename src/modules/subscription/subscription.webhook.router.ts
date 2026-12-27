import { NextFunction, Request, Response, Router } from "express";
import { getPaymentGateway } from "../payment/adapter/paymentGateway.factory";
import { PaymentProvider } from "../../generated/prisma/enums";
import { InvalidWebhookSignatureError } from "../payment/domain/payment.errors";
import { paymentWebhookEventRepo } from "../repo";
import { webhookQueue } from "../../helper/webhookQueue";

function extractEventMeta(
  provider: PaymentProvider,
  event: any,
): { providerEventId: string | undefined; eventType: string | undefined } {
  if (provider === PaymentProvider.STRIPE) {
    return {
      providerEventId: event?.id,
      eventType: event?.type,
    };
  }
  if (provider === PaymentProvider.FLUTTERWAVE) {
    return {
      providerEventId:
        event?.data?.tx_ref ??
        (event?.data?.id !== undefined ? String(event.data.id) : undefined),
      eventType: event?.event,
    };
  }
  return {
    providerEventId:
      event?.data?.reference ??
      (event?.data?.id !== undefined ? String(event.data.id) : undefined),
    eventType: event?.event,
  };
}

export function createPaymentWebhookRouter(provider: PaymentProvider): Router {
  const router = Router();

  router.post("/", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const gateway = getPaymentGateway(provider);

      let event: any;
      try {
        event = gateway.constructWebhookEvent(
          req.body,
          req.headers as Record<string, string>,
        );
      } catch {
        throw new InvalidWebhookSignatureError();
      }

      const { providerEventId, eventType } = extractEventMeta(provider, event);

      if (!providerEventId || !eventType) {
        res.status(200).json({ received: true, ignored: true });
        return;
      }

      const alreadyExists =
        await paymentWebhookEventRepo.existsByProviderEventId(
          provider,
          providerEventId,
        );

      if (alreadyExists) {
        res.status(200).json({ received: true, duplicate: true });
        return;
      }

      const { id } = await paymentWebhookEventRepo.create({
        provider,
        providerEventId,
        eventType,
        payload: event,
      });

      await webhookQueue.add("process-webhook", {
        webhookEventId: id,
        provider,
      });

      res.status(200).json({ received: true });
    } catch (error) {
      next(error);
    }
  });

  return router;
}

export const PaystackWebhookRouter = createPaymentWebhookRouter(
  PaymentProvider.PAYSTACK,
);
export const FlutterwaveWebhookRouter = createPaymentWebhookRouter(
  PaymentProvider.FLUTTERWAVE,
);
export const StripeWebhookRouter = createPaymentWebhookRouter(
  PaymentProvider.STRIPE,
);
