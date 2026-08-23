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
    return {
      Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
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
        // Flutterwave expects major units (naira, not kobo) — unlike
        // Paystack. This divide-by-100 is intentional, not a bug —
        // Flutterwave is the one provider that breaks our minor-unit
        // convention at the API boundary.
        amount: input.amount / 100,
        currency: input.currency.toUpperCase(),
        redirect_url: input.callbackUrl,
        customer: { email: input.email },
        meta: input.metadata,
      }),
    });
    const json = await res.json();
    if (json.status !== "success")
      throw new Error(`Flutterwave init failed: ${json.message}`);

    return {
      authorizationUrl: json.data.link,
      providerReference: input.reference,
    };
  }

  async verifyTransaction(
    providerTransactionRef: string,
  ): Promise<VerifyTransactionResult> {
    const res = await fetch(
      `${FLW_BASE}/transactions/${providerTransactionRef}/verify`,
      {
        headers: this.headers(),
      },
    );
    const json = await res.json();
    const data = json.data;
    return {
      status:
        data.status === "successful"
          ? "success"
          : data.status === "failed"
            ? "failed"
            : "pending",
      providerTransactionRef: String(data.id),
      amount: Math.round(data.amount * 100), // back to minor units for internal consistency
      currency: data.currency,
      paidAt: data.status === "successful" ? new Date(data.created_at) : null,
      raw: data,
    };
  }

  constructWebhookEvent(
    rawBody: Buffer,
    headers: Record<string, string>,
  ): unknown {
    const expected = process.env.FLUTTERWAVE_WEBHOOK_HASH;
    if (headers["verif-hash"] !== expected) {
      throw new InvalidWebhookSignatureError();
    }
    return JSON.parse(rawBody.toString());
  }
  // flutterwaveGateway.adapter.ts
  async chargeAuthorization(
    input: ChargeAuthorizationInput,
  ): Promise<ChargeAuthorizationResult> {
    const res = await fetch(`${FLW_BASE}/tokenized-charges`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify({
        token: input.authorizationCode,
        email: input.email,
        amount: input.amount / 100, // Flutterwave's major-unit quirk applies here too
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
    // No public token-revocation endpoint in Flutterwave v3 for
    // tokenized-charges. Deactivation is enforced locally — the
    // subscription's DEACTIVATED status already stops the renewal job
    // from ever calling chargeAuthorization with this token again.
    console.warn(
      `Flutterwave has no token-revocation endpoint — subscription ${input.providerSubscriptionId} deactivated locally only`,
    );
    return { canceled: false };
  }
}
