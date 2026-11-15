import crypto from "node:crypto";
import {
  PaymentGateway,
  InitializeTransactionInput,
  InitializeTransactionResult,
  VerifyTransactionResult,
  ChargeAuthorizationInput,
  ChargeAuthorizationResult,
  CancelSubscriptionResult,
  CancelSubscriptionInput,
} from "../domain/paymentGateway.port";
import { InvalidWebhookSignatureError } from "../domain/payment.errors";
import { configs } from "../../../config/app.config";

const PAYSTACK_BASE = "https://api.paystack.co";

export class PaystackGateway implements PaymentGateway {
  readonly provider = "PAYSTACK" as const;

  private headers() {
    return {
      Authorization: `Bearer ${configs.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    };
  }
  // paystackGateway.adapter.ts
  async chargeAuthorization(
    input: ChargeAuthorizationInput,
  ): Promise<ChargeAuthorizationResult> {
    console.log({ input }, configs.PAYSTACK_SECRET_KEY);
    const res = await fetch(
      `${PAYSTACK_BASE}/transaction/charge_authorization`,
      {
        method: "POST",
        headers: this.headers(),
        body: JSON.stringify({
          authorization_code: input.authorizationCode,
          email: input.email,
          amount: input.amount,
          currency: input.currency.toUpperCase(),
          reference: input.reference,
        }),
      },
    );
    const json = await res.json();
    return {
      status: json.data?.status === "success" ? "success" : "failed",
      providerTransactionRef: json.data?.reference ?? input.reference,
    };
  }

  async initializeTransaction(
    input: InitializeTransactionInput,
  ): Promise<InitializeTransactionResult> {
    console.log({ input }, configs.PAYSTACK_SECRET_KEY);
    const res = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify({
        email: input.email,
        amount: input.amount, // paystack expects kobo already — matches our minor-unit convention directly
        currency: input.currency,
        reference: input.reference,
        callback_url: input.callbackUrl,
        metadata: input.metadata,
      }),
    });
    const json = await res.json();
    console.log({ json });
    if (!json.status) throw new Error(`Paystack init failed: ${json.message}`);

    return {
      authorizationUrl: json.data.authorization_url,
      providerReference: json.data.reference,
    };
  }

  async verifyTransaction(
    providerTransactionRef: string,
  ): Promise<VerifyTransactionResult> {
    const res = await fetch(
      `${PAYSTACK_BASE}/transaction/verify/${providerTransactionRef}`,
      {
        headers: this.headers(),
      },
    );
    const json = await res.json();
    const data = json.data;
    return {
      status:
        data.status === "success"
          ? "success"
          : data.status === "abandoned"
            ? "failed"
            : "pending",
      providerTransactionRef: data.reference,
      amount: data.amount,
      currency: data.currency,
      paidAt: data.paid_at ? new Date(data.paid_at) : null,
      raw: data,
    };
  }
  async cancelSubscription(
    input: CancelSubscriptionInput,
  ): Promise<CancelSubscriptionResult> {
    if (!input.authorizationCode) {
      console.warn(
        "PaystackGateway.cancelSubscription called without an authorizationCode — nothing to deactivate remotely",
      );
      return { canceled: false };
    }

    const res = await fetch(
      `${PAYSTACK_BASE}/customer/authorization/deactivate`,
      {
        method: "POST",
        headers: this.headers(),
        body: JSON.stringify({ authorization_code: input.authorizationCode }),
      },
    );
    const json = await res.json();

    return { canceled: json.status === true, raw: json };
  }

  constructWebhookEvent(
    rawBody: Buffer,
    headers: Record<string, string>,
  ): unknown {
    const expected = crypto
      .createHmac("sha512", configs.PAYSTACK_SECRET_KEY!)
      .update(rawBody)
      .digest("hex");
    if (expected !== headers["x-paystack-signature"]) {
      throw new InvalidWebhookSignatureError();
    }
    return JSON.parse(rawBody.toString());
  }
}
