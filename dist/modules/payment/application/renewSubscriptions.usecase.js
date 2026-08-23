import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { Payment } from "../domain/payment.entity";
import { getPaymentGateway } from "../adapter/paymentGateway.factory";
import { MembershipType, PaymentProvider, SubscriptionStatus, } from "../../../generated/prisma/enums";
const GRACE_PERIOD_DAYS = 3;
const MAX_RENEWAL_ATTEMPTS = 3;
// day 1, day 2, day 3 — could be [1, 2, 3] or exponential; keep it linear for now
const RETRY_BACKOFF_HOURS = [24, 24, 24];
export class RenewSubscriptionsUsecase {
    paymentRepo;
    subscriptionRepo;
    constructor(paymentRepo, subscriptionRepo) {
        this.paymentRepo = paymentRepo;
        this.subscriptionRepo = subscriptionRepo;
    }
    async execute(lookaheadHours = 24) {
        const now = new Date();
        const cutoff = new Date(now.getTime() + lookaheadHours * 60 * 60 * 1000);
        const due = await db().tenantSubscription.findMany({
            where: {
                cancelAtPeriodEnd: false,
                paymentProvider: {
                    in: [PaymentProvider.PAYSTACK, PaymentProvider.FLUTTERWAVE],
                },
                OR: [
                    // fresh renewal — period is ending
                    {
                        status: SubscriptionStatus.ACTIVE,
                        currentPeriodEnd: { lte: cutoff },
                    },
                    // retry — already in dunning, scheduled attempt is due
                    {
                        status: SubscriptionStatus.PAST_DUE,
                        nextRenewalAttemptAt: { lte: now },
                    },
                ],
            },
            include: { planPrice: true, providerSubscription: true },
        });
        for (const sub of due) {
            if (!sub.providerSubscription?.authorizationCode) {
                console.warn(`Subscription ${sub.id} has no stored authorization — skipping auto-debit, needs manual re-payment`);
                continue;
            }
            const renewalKey = this.buildRenewalKey(sub.currentPeriodEnd, sub.renewalAttempts);
            const member = await db().membership.findFirst({
                where: { tenantId: sub.tenantId, type: MembershipType.OWNER },
                select: { user: { select: { email: true } } },
            });
            if (!member?.user?.email) {
                console.warn(`Subscription ${sub.id} has no owner email — skipping`);
                continue;
            }
            const payment = Payment.create({
                tenantId: sub.tenantId,
                subscriptionId: sub.id,
                context: "SUB",
                provider: sub.paymentProvider,
                amount: sub.planPrice.amount,
                currency: sub.planPrice.currency,
                renewalKey,
            });
            try {
                await runInTransaction(async () => {
                    await this.paymentRepo.create(payment);
                });
            }
            catch (err) {
                // unique([subscriptionId, renewalKey]) collision — another run already
                // dispatched this exact attempt. Skip, don't double-charge.
                if (err?.code === "P2002") {
                    console.warn(`Renewal attempt already dispatched for ${sub.id} (${renewalKey})`);
                    continue;
                }
                throw err;
            }
            const gateway = getPaymentGateway(sub.paymentProvider);
            try {
                const result = await gateway.chargeAuthorization({
                    email: member.user.email,
                    amount: payment.amount,
                    currency: sub.planPrice.currency,
                    authorizationCode: sub.providerSubscription.authorizationCode,
                    reference: payment.internalRef,
                });
                payment.markProcessing(result.providerTransactionRef);
                await this.paymentRepo.update(payment);
            }
            catch (err) {
                console.error(`Auto-debit charge failed for subscription ${sub.id}:`, err);
                payment.markFailed();
                await this.paymentRepo.update(payment);
                await this.recordRenewalFailure(sub.id, sub.tenantId);
            }
        }
    }
    buildRenewalKey(currentPeriodEnd, renewalAttempts) {
        const period = currentPeriodEnd?.toISOString() ?? "no-period";
        return `renewal:${period}:attempt-${renewalAttempts + 1}`;
    }
    async recordRenewalFailure(subscriptionId, tenantId) {
        const subscription = await this.subscriptionRepo.findById(subscriptionId, tenantId);
        if (!subscription)
            return;
        const props = subscription.toProps();
        const attempts = props.failedPaymentCount + 1; // matches the threshold markPastDue/deactivate check internally
        if (attempts >= MAX_RENEWAL_ATTEMPTS) {
            subscription.deactivate(); // -> DEACTIVATED, deactivatedAt = now, nextRenewalAttemptAt = null
        }
        else {
            const backoffHours = RETRY_BACKOFF_HOURS[attempts - 1] ?? 24;
            const nextAttempt = new Date(Date.now() + backoffHours * 60 * 60 * 1000);
            subscription.markPastDue({
                nextRenewalAttemptAt: nextAttempt,
                gracePeriodDays: GRACE_PERIOD_DAYS, // ignored if gracePeriodEndsAt is already set — entity anchors it on first failure only
            });
        }
        await this.subscriptionRepo.save(subscription);
    }
}
//# sourceMappingURL=renewSubscriptions.usecase.js.map