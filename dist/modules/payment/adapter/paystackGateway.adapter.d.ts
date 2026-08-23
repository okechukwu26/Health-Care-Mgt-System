import { PaymentGateway, InitializeTransactionInput, InitializeTransactionResult, VerifyTransactionResult, ChargeAuthorizationInput, ChargeAuthorizationResult, CancelSubscriptionResult, CancelSubscriptionInput } from "../domain/paymentGateway.port";
export declare class PaystackGateway implements PaymentGateway {
    readonly provider: "PAYSTACK";
    private headers;
    chargeAuthorization(input: ChargeAuthorizationInput): Promise<ChargeAuthorizationResult>;
    initializeTransaction(input: InitializeTransactionInput): Promise<InitializeTransactionResult>;
    verifyTransaction(providerTransactionRef: string): Promise<VerifyTransactionResult>;
    cancelSubscription(input: CancelSubscriptionInput): Promise<CancelSubscriptionResult>;
    constructWebhookEvent(rawBody: Buffer, headers: Record<string, string>): unknown;
}
//# sourceMappingURL=paystackGateway.adapter.d.ts.map