export class PaymentNotFoundError extends Error {
    constructor() {
        super("payment not found");
        this.name = "PaymentNotFoundError";
    }
}
export class DuplicatePaymentRefError extends Error {
    constructor() {
        super("a payment with this reference already exists");
        this.name = "DuplicatePaymentRefError";
    }
}
export class SubscriptionNotFoundError extends Error {
    constructor() {
        super("subscription not found");
        this.name = "SubscriptionNotFoundError";
    }
}
export class NoActivePriceForPlanError extends Error {
    constructor() {
        super("this plan has no self-serve price available");
        this.name = "NoActivePriceForPlanError";
    }
}
export class InvalidWebhookSignatureError extends Error {
    constructor() {
        super("invalid webhook signature");
        this.name = "InvalidWebhookSignatureError";
    }
}
export class WebhookEventAlreadyProcessedError extends Error {
    constructor() {
        super("webhook event already processed");
        this.name = "WebhookEventAlreadyProcessedError";
    }
}
//# sourceMappingURL=payment.errors.js.map