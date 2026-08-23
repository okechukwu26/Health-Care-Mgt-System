export class SubscriptionNotFoundError extends Error {
    constructor() {
        super("subscription not found");
        this.name = "SubscriptionNotFoundError";
    }
}
export class SubscriptionAlreadyExistsError extends Error {
    constructor() {
        super("tenant already has a subscription");
        this.name = "SubscriptionAlreadyExistsError";
    }
}
export class PlanNotFoundError extends Error {
    constructor() {
        super("subscription plan not found");
        this.name = "PlanNotFoundError";
    }
}
export class PlanPriceNotFoundError extends Error {
    constructor() {
        super("plan price not found");
        this.name = "PlanPriceNotFoundError";
    }
}
export class NoActivePriceForPlanError extends Error {
    constructor() {
        super("this plan has no self-serve price available");
        this.name = "NoActivePriceForPlanError";
    }
}
export class SubscriptionAlreadyCanceledError extends Error {
    constructor() {
        super("subscription is already canceled");
        this.name = "SubscriptionAlreadyCanceledError";
    }
}
export class SubscriptionNotActiveError extends Error {
    constructor() {
        super("subscription is not active");
        this.name = "SubscriptionNotActiveError";
    }
}
// subscription.errors.ts — add these
export class SubscriptionNotInTrialError extends Error {
    constructor() {
        super("subscription is not in trial");
        this.name = "SubscriptionNotInTrialError";
    }
}
export class CannotUpgradeDuringTrialError extends Error {
    constructor() {
        super("cannot upgrade during trial — use changeTrialPlan instead");
        this.name = "CannotUpgradeDuringTrialError";
    }
}
export class CannotDowngradeDuringTrialError extends Error {
    constructor() {
        super("cannot downgrade during trial — use changeTrialPlan instead");
        this.name = "CannotDowngradeDuringTrialError";
    }
}
//# sourceMappingURL=subscription.errors.js.map