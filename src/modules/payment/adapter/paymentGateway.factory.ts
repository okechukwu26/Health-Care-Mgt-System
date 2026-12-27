import { PaymentGateway } from "../domain/paymentGateway.port";
import { StripeGateway } from "./stripeGateway.adapter";
import { PaystackGateway } from "./paystackGateway.adapter";
import { FlutterwaveGateway } from "./flutterwaveGateway.adapter";
import { PaymentProvider } from "../../../generated/prisma/enums";

const registry: Record<PaymentProvider, PaymentGateway> = {
  STRIPE: new StripeGateway(),
  PAYSTACK: new PaystackGateway(),
  FLUTTERWAVE: new FlutterwaveGateway(),
};

export function getPaymentGateway(provider: PaymentProvider): PaymentGateway {
  const gateway = registry[provider];
  if (!gateway) {
    throw new Error(`No gateway registered for provider: ${provider}`);
  }
  return gateway;
}
