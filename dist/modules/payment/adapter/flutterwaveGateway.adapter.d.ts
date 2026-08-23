import { PaymentGateway, InitializeTransactionInput, InitializeTransactionResult, VerifyTransactionResult, ChargeAuthorizationInput, ChargeAuthorizationResult, CancelSubscriptionResult, CancelSubscriptionInput } from "../domain/paymentGateway.port";
export declare class FlutterwaveGateway implements PaymentGateway {
    readonly provider: "FLUTTERWAVE";
    private headers;
    initializeTransaction(input: InitializeTransactionInput): Promise<InitializeTransactionResult>;
    verifyTransaction(providerTransactionRef: string): Promise<VerifyTransactionResult>;
    constructWebhookEvent(rawBody: Buffer, headers: Record<string, string>): unknown;
    chargeAuthorization(input: ChargeAuthorizationInput): Promise<ChargeAuthorizationResult>;
    cancelSubscription(input: CancelSubscriptionInput): Promise<CancelSubscriptionResult>;
}
//# sourceMappingURL=flutterwaveGateway.adapter.d.ts.map