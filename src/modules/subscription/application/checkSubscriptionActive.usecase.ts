import { SubscriptionRepository } from '../domain/subscription.repository';
import { SubscriptionNotFoundError, SubscriptionExpiredError } from '../domain/subscription.errors';
import { currentTenantId } from '../../../shared/kernel/tenantContext';

/**
 * The lazy-expiry read path — call this (e.g. from a middleware gating
 * paid features) instead of trusting the stored status column directly,
 * since nothing sweeps expiry on a timer.
 */
export class CheckSubscriptionActiveUseCase {
  constructor(private repo: SubscriptionRepository) {}

  async execute(): Promise<void> {
    const tenantId = currentTenantId();
    const subscription = await this.repo.findByTenantId(tenantId);
    if (!subscription) throw new SubscriptionNotFoundError(tenantId);

    const now = new Date();
    subscription.expireIfDue(now);
    if (subscription.isExpired(now)) {
      await this.repo.save(subscription); // persist the EXPIRED transition
      throw new SubscriptionExpiredError();
    }
  }
}
