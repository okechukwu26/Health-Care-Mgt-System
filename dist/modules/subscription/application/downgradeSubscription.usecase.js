import { SubscriptionNotFoundError } from "../domain/subscription.errors";
import { currentTenantId } from "../../../shared/kernel/tenantContext";
export class DowngradeSubscriptionUseCase {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(input) {
        const tenantId = currentTenantId();
        const subscription = await this.repo.findByTenantId(tenantId);
        if (!subscription)
            throw new SubscriptionNotFoundError();
        subscription.downgrade(input.newSeatsLimit); // throws InvalidDowngradeError if seats in use exceed it
        await this.repo.save(subscription);
    }
}
//# sourceMappingURL=downgradeSubscription.usecase.js.map