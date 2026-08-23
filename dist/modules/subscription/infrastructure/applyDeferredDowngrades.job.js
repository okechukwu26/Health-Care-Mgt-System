import { db } from "../../../shared/kernel/prisma";
import { TenantSubscription } from "../domain/tenantSubscription.entity";
import { subscriptionRepo } from "../../repo";
export async function applyDeferredDowngrades() {
    const due = await db().tenantSubscription.findMany({
        where: {
            pendingChangeType: "DOWNGRADE",
            pendingEffectiveAt: { lte: new Date() },
        },
    });
    console.log(`Found ${due.length} subscription(s) due for deferred downgrade`);
    for (const row of due) {
        try {
            const subscription = TenantSubscription.reconstitute(row);
            subscription.applyDeferredDowngrade();
            await subscriptionRepo.save(subscription);
        }
        catch (err) {
            // One tenant's bad row shouldn't block the rest of the sweep —
            // log and continue, rather than letting a single failure abort
            // every other tenant's downgrade for the day.
            console.error(`Failed to apply deferred downgrade for subscription ${row.id}:`, err);
        }
    }
}
//# sourceMappingURL=applyDeferredDowngrades.job.js.map