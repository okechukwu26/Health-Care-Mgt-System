import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";

export class GetSubscriptionUsecase {
    constructor(private tenantSubRepo: TenantSubscriptionRepository) { }

    execute() {
        return this.tenantSubRepo.findAllSubscription()

    }
}