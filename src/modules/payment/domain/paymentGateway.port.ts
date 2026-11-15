import { PaymentProvider } from "../../../generated/prisma/enums";
export interface ChargeAuthorizationInput {
  email: string;
  amount: number;
  currency: string;
  authorizationCode: string;
  reference: string;
}

export interface ChargeAuthorizationResult {
  status: "success" | "failed";
  providerTransactionRef: string;
}

export interface InitializeTransactionInput {
  email: string;
  amount: number; // minor units
  currency: string;
  reference: string; // our internalRef
  callbackUrl?: string | undefined;
  metadata?: Record<string, unknown> | undefined;
}

export interface InitializeTransactionResult {
  authorizationUrl: string; // where to redirect/render checkout
  providerReference: string; // provider's own tx reference, if issued upfront
}

export interface VerifyTransactionResult {
  status: "success" | "failed" | "pending";
  providerTransactionRef: string;
  amount: number;
  currency: string;
  paidAt: Date | null;
  raw: unknown;
}
export interface CancelSubscriptionInput {
  providerSubscriptionId: string;
  providerCustomerId?: string;
  // Needed for providers where "cancel" really means "deactivate the
  // stored card authorization" rather than cancelling a native
  // subscription object. Optional because Stripe (a real subscription
  // object) won't need it.
  authorizationCode?: string;
}

export interface CancelSubscriptionResult {
  canceled: boolean;
  raw?: unknown;
}

export interface PaymentGateway {
  readonly provider: PaymentProvider;
  initializeTransaction(
    input: InitializeTransactionInput,
  ): Promise<InitializeTransactionResult>;
  verifyTransaction(
    providerTransactionRef: string,
  ): Promise<VerifyTransactionResult>;
  constructWebhookEvent(
    rawBody: Buffer,
    headers: Record<string, string>,
  ): unknown;
  chargeAuthorization(
    input: ChargeAuthorizationInput,
  ): Promise<ChargeAuthorizationResult>;
  cancelSubscription(
    input: CancelSubscriptionInput,
  ): Promise<CancelSubscriptionResult>;
}
