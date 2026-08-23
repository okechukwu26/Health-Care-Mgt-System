import { SubscriptionRepository } from "../domain/subscription.repository";
export interface DowngradeSubscriptionInput {
    newSeatsLimit: number;
}
export declare class DowngradeSubscriptionUseCase {
    private repo;
    constructor(repo: SubscriptionRepository);
    execute(input: DowngradeSubscriptionInput): Promise<void>;
}
//# sourceMappingURL=downgradeSubscription.usecase.d.ts.map