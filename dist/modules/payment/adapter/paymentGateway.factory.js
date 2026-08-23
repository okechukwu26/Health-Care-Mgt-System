import { PaystackGateway } from "./paystackGateway.adapter";
import { FlutterwaveGateway } from "./flutterwaveGateway.adapter";
const registry = {
    // STRIPE: new StripeGateway(),
    PAYSTACK: new PaystackGateway(),
    FLUTTERWAVE: new FlutterwaveGateway(),
};
export function getPaymentGateway(provider) {
    const gateway = registry[provider];
    if (!gateway)
        throw new Error(`No gateway registered for provider: ${provider}`);
    return gateway;
}
//# sourceMappingURL=paymentGateway.factory.js.map