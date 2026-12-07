import crypto from "node:crypto";
import { InvalidWebhookSignatureError } from "../domain/payment.errors";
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

const FLW_BASE = "https://api.flutterwave.com/v3";

export class FlutterwaveGateway implements PaymentGateway {
  readonly provider = "FLUTTERWAVE" as const;

  private headers() {
    const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
    if (!secretKey) {
      throw new Error("FLUTTERWAVE_SECRET_KEY is not configured");
    }
    return {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    };
  }

  async initializeTransaction(
    input: InitializeTransactionInput,
  ): Promise<InitializeTransactionResult> {
    const res = await fetch(`${FLW_BASE}/payments`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify({
        tx_ref: input.reference,
        // Flutterwave expects major units (naira, not kobo) — unlike Paystack.
        amount: input.amount / 100,
        currency: input.currency.toUpperCase(),
        redirect_url: input.callbackUrl,
        customer: { email: input.email },
        meta: input.metadata,
      }),
    });
    const json = await res.json();
    if (json.status !== "success" || !json.data?.link) {
      throw new Error(`Flutterwave init failed: ${json.message ?? "unknown error"}`);
    }

    return {
      authorizationUrl: json.data.link,
      providerReference: input.reference,
    };
  }

  async verifyTransaction(
    providerTransactionRef: string,
  ): Promise<VerifyTransactionResult> {
    const url = /^\d+$/.test(providerTransactionRef)
      ? `${FLW_BASE}/transactions/${providerTransactionRef}/verify`
      : `${FLW_BASE}/transactions/verify_by_reference?tx_ref=${encodeURIComponent(providerTransactionRef)}`;

    const res = await fetch(url, {
      headers: this.headers(),
    });
    const json = await res.json();
    if (json.status !== "success" || !json.data) {
      return {
        status: "pending",
        providerTransactionRef,
        amount: 0,
        currency: "NGN",
        paidAt: null,
        raw: json,
      };
    }

    const data = json.data;
    return {
      status:
        data.status === "successful"
          ? "success"
          : data.status === "failed"
            ? "failed"
            : "pending",
      providerTransactionRef: String(data.id),
      amount: Math.round(Number(data.amount ?? 0) * 100),
      currency: String(data.currency ?? "NGN").toUpperCase(),
      paidAt: data.status === "successful" ? new Date(data.created_at) : null,
      raw: data,
    };
  }

  constructWebhookEvent(
    rawBody: Buffer,
    headers: Record<string, string>,
  ): unknown {
    const expected = process.env.FLUTTERWAVE_WEBHOOK_HASH;
    const received = headers["verif-hash"];
    if (!expected || !received) {
      throw new InvalidWebhookSignatureError();
    }

    const expectedBuf = Buffer.from(expected, "utf8");
    const receivedBuf = Buffer.from(received, "utf8");
    if (
      expectedBuf.length !== receivedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, receivedBuf)
    ) {
      throw new InvalidWebhookSignatureError();
    }

    return JSON.parse(rawBody.toString());
  }

  async chargeAuthorization(
    input: ChargeAuthorizationInput,
  ): Promise<ChargeAuthorizationResult> {
    const res = await fetch(`${FLW_BASE}/tokenized-charges`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify({
        token: input.authorizationCode,
        email: input.email,
        amount: input.amount / 100,
        currency: input.currency.toUpperCase(),
        tx_ref: input.reference,
      }),
    });
    const json = await res.json();
    return {
      status: json.status === "success" ? "success" : "failed",
      providerTransactionRef: String(json.data?.id ?? input.reference),
    };
  }

  async cancelSubscription(
    input: CancelSubscriptionInput,
  ): Promise<CancelSubscriptionResult> {
    console.warn(
      `Flutterwave has no token-revocation endpoint — subscription ${input.providerSubscriptionId} deactivated locally only`,
    );
    return { canceled: false };
  }
}
