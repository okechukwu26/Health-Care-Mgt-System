import { SubscriptionRepository } from '../domain/subscription.repository';
import { SubscriptionNotFoundError } from '../domain/subscription.errors';
import { currentTenantId } from '../../../shared/kernel/tenantContext';

export interface ActivateSubscriptionInput {
  periodDays: number;
}

export class ActivateSubscriptionUseCase {
  constructor(private repo: SubscriptionRepository) {}

  async execute(input: ActivateSubscriptionInput): Promise<void> {
    const tenantId = currentTenantId();
    const subscription = await this.repo.findByTenantId(tenantId);
    if (!subscription) throw new SubscriptionNotFoundError(tenantId);

    const now = new Date();
    const endsAt = new Date(now.getTime() + input.periodDays * 24 * 60 * 60 * 1000);
    subscription.activate(now, endsAt); // throws ConcurrentActivationError if already ACTIVE
    await this.repo.save(subscription);
  }
}
