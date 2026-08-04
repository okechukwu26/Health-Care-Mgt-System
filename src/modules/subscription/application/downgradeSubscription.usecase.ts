import { SubscriptionRepository } from '../domain/subscription.repository';
import { SubscriptionNotFoundError } from '../domain/subscription.errors';
import { currentTenantId } from '../../../shared/kernel/tenantContext';

export interface DowngradeSubscriptionInput {
  newSeatsLimit: number;
}

export class DowngradeSubscriptionUseCase {
  constructor(private repo: SubscriptionRepository) {}

  async execute(input: DowngradeSubscriptionInput): Promise<void> {
    const tenantId = currentTenantId();
    const subscription = await this.repo.findByTenantId(tenantId);
    if (!subscription) throw new SubscriptionNotFoundError(tenantId);

    subscription.downgrade(input.newSeatsLimit); // throws InvalidDowngradeError if seats in use exceed it
    await this.repo.save(subscription);
  }
}
