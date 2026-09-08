import { Currency } from "../../../generated/prisma/enums";
import { TenantSubscriptionRepository } from "../domain/tenantSubscription.repository";

export class GetSubscriptionUsecase {
  constructor(private tenantSubRepo: TenantSubscriptionRepository) {}

  execute() {
    return this.tenantSubRepo.findAllSubscription();
  }
  getPlanPrice(currency: Currency) {
    return this.tenantSubRepo.findPlanPriceByCurrency(currency);
  }
}
