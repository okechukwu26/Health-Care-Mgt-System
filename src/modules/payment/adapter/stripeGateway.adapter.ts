import Stripe from "stripe";
import {
  PaymentGateway,
  InitializeTransactionInput,
  InitializeTransactionResult,
  VerifyTransactionResult,
  ChargeAuthorizationResult,
  CancelSubscriptionInput,
  CancelSubscriptionResult,
} from "../domain/paymentGateway.port";
import { InvalidWebhookSignatureError } from "../domain/payment.errors";

export class StripeGateway implements PaymentGateway {
  readonly provider = "STRIPE" as const;
  private client: Stripe | null = null;

  private getClient(): Stripe {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }
    if (!this.client) {
      this.client = new Stripe(key);
    }
    return this.client;
  }

  async initializeTransaction(
    input: InitializeTransactionInput,
  ): Promise<InitializeTransactionResult> {
    const stripe = this.getClient();
    const baseCallback =
      input.callbackUrl ?? `${process.env.APP_URL}/subscription/callback`;
    const separator = baseCallback.includes("?") ? "&" : "?";
    const successUrl = `${baseCallback}${separator}reference=${encodeURIComponent(input.reference)}&session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${baseCallback}${separator}reference=${encodeURIComponent(input.reference)}&canceled=true`;

    const metadata: Record<string, string> = {};
    if (input.metadata) {
      for (const [k, v] of Object.entries(input.metadata)) {
        if (v !== undefined && v !== null) {
          metadata[k] = String(v);
        }
      }
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.email,
      line_items: [
        {
          price_data: {
            currency: input.currency.toLowerCase(),
            unit_amount: input.amount,
            product_data: { name: "VitalCore Subscription" },
          },
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      client_reference_id: input.reference,
      metadata,
    });

    if (!session.url) {
      throw new Error("Stripe failed to generate a checkout session URL");
    }

    return {
      authorizationUrl: session.url,
      providerReference: session.id,
    };
  }

  async verifyTransaction(
    providerTransactionRef: string,
  ): Promise<VerifyTransactionResult> {
    const stripe = this.getClient();
    const session = await stripe.checkout.sessions.retrieve(
      providerTransactionRef,
    );

    const status =
      session.payment_status === "paid"
        ? "success"
        : session.status === "expired"
          ? "failed"
          : "pending";

    return {
      status,
      providerTransactionRef: session.id,
      amount: session.amount_total ?? 0,
      currency: (session.currency ?? "usd").toUpperCase(),
      paidAt: session.payment_status === "paid" ? new Date() : null,
      raw: session,
    };
  }

  constructWebhookEvent(
    rawBody: Buffer,
    headers: Record<string, string>,
  ): Stripe.Event {
    const stripe = this.getClient();
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const signature = headers["stripe-signature"];

    if (!webhookSecret || !signature) {
      throw new InvalidWebhookSignatureError();
    }

    return stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  }

  async chargeAuthorization(): Promise<ChargeAuthorizationResult> {
    throw new Error(
      "Stripe subscriptions auto-renew natively — chargeAuthorization should not be called for STRIPE",
    );
  }

  async cancelSubscription(
    input: CancelSubscriptionInput,
  ): Promise<CancelSubscriptionResult> {
    if (!input.providerSubscriptionId?.startsWith("sub_")) {
      return { canceled: false };
    }
    const stripe = this.getClient();
    const canceled = await stripe.subscriptions.cancel(
      input.providerSubscriptionId,
    );
    return {
      canceled: canceled.status === "canceled",
      raw: canceled,
    };
  }
}
