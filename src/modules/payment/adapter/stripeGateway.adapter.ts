import Stripe from "stripe";
import {
  PaymentGateway,
  InitializeTransactionInput,
  InitializeTransactionResult,
  VerifyTransactionResult,
  ChargeAuthorizationResult,
} from "../domain/paymentGateway.port";

export class StripeGateway {
  readonly provider = "STRIPE" as const;
  // private stripe: Stripe;

  // constructor() {
  //   this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // }

  // async initializeTransaction(
  //   input: InitializeTransactionInput,
  // ): Promise<InitializeTransactionResult> {
  //   const session = await this.stripe.checkout.sessions.create({
  //     mode: "payment",
  //     customer_email: input.email,
  //     line_items: [
  //       {
  //         price_data: {
  //           currency: input.currency,
  //           unit_amount: input.amount,
  //           product_data: { name: "Subscription payment" },
  //         },
  //         quantity: 1,
  //       },
  //     ],
  //     success_url:
  //       input.callbackUrl ?? `${process.env.APP_URL}/billing/success`,
  //     cancel_url: `${process.env.APP_URL}/billing/cancel`,
  //     client_reference_id: input.reference,
  //     metadata: input.metadata as Stripe.MetadataParam,
  //   });
  //   return {
  //     authorizationUrl: session.url!,
  //     providerReference: session.id,
  //   };
  // }

  // async verifyTransaction(
  //   providerTransactionRef: string,
  // ): Promise<VerifyTransactionResult> {
  //   const session = await this.stripe.checkout.sessions.retrieve(
  //     providerTransactionRef,
  //   );
  //   return {
  //     status: session.payment_status === "paid" ? "success" : "pending",
  //     providerTransactionRef: session.id,
  //     amount: session.amount_total ?? 0,
  //     currency: session.currency ?? "usd",
  //     paidAt: session.payment_status === "paid" ? new Date() : null,
  //     raw: session,
  //   };
  // }

  // constructWebhookEvent(
  //   rawBody: Buffer,
  //   headers: Record<string, string>,
  // ): Stripe.Event {
  //   return this.stripe.webhooks.constructEvent(
  //     rawBody,
  //     headers["stripe-signature"],
  //     process.env.STRIPE_WEBHOOK_SECRET!,
  //   );
  // }
  // async chargeAuthorization(): Promise<ChargeAuthorizationResult> {
  //   throw new Error("Stripe subscriptions auto-renew natively — chargeAuthorization should not be called for STRIPE");
  // }
}
