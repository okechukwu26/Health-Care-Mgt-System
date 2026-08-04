import { DomainError } from '../../../shared/kernel/domainError';

export class SubscriptionNotFoundError extends DomainError {
  readonly statusCode = 404;
  readonly code = 'SUBSCRIPTION_NOT_FOUND';
  constructor(tenantId: string) {
    super(`No subscription found for tenant "${tenantId}"`);
  }
}

export class ConcurrentActivationError extends DomainError {
  readonly statusCode = 409;
  readonly code = 'CONCURRENT_ACTIVATION';
  constructor(id: string) {
    super(`Subscription "${id}" is already active — refusing a second concurrent activation`);
  }
}

export class InvalidDowngradeError extends DomainError {
  readonly statusCode = 400;
  readonly code = 'INVALID_DOWNGRADE';
  constructor(seatsUsed: number, requestedLimit: number) {
    super(`Cannot downgrade to ${requestedLimit} seats — ${seatsUsed} are currently in use`);
  }
}

export class SubscriptionExpiredError extends DomainError {
  readonly statusCode = 402;
  readonly code = 'SUBSCRIPTION_EXPIRED';
  constructor() {
    super('This subscription has expired');
  }
}
