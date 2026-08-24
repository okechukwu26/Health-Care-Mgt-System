import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { calculatePeriodSeconds, calculateRenewalPeriodEnd, } from "../../subscription/infrastructure/calculateRenewalPeriodEnd";
import { BadRequestError } from "../../../errors";
import { PaymentProvider, PendingChangeType, SubscriptionEventType, } from "../../../generated/prisma/enums";
import { getPaymentGateway } from "../adapter/paymentGateway.factory";
import { TenantSubscriptionEvent } from "../../subscription/domain/tenantSubscriptionEvent.entity";
export class ProcessWebhookEventUsecase {
    paymentRepo;
    webhookEventRepo;
    subscriptionRepo;
    tenantRepo;
    subscriptionEventRepo;
    constructor(paymentRepo, webhookEventRepo, subscriptionRepo, tenantRepo, subscriptionEventRepo) {
        this.paymentRepo = paymentRepo;
        this.webhookEventRepo = webhookEventRepo;
        this.subscriptionRepo = subscriptionRepo;
        this.tenantRepo = tenantRepo;
        this.subscriptionEventRepo = subscriptionEventRepo;
    }
    async execute(webhookEventId) {
        const event = await db().paymentWebhookEvent.findUniqueOrThrow({
            where: { id: webhookEventId },
        });
        if (event.status === "PROCESSED")
            return; // idempotent — already handled by an earlier attempt
        await this.webhookEventRepo.markProcessing(webhookEventId);
        try {
            await runInTransaction(async () => {
                const payload = event.payload;
                const normalized = this.normalize(event.provider, event.eventType, payload);
                if (!normalized)
                    return;
                const payment = await this.paymentRepo.findByInternalRefUnscoped(normalized.reference);
                if (!payment)
                    return;
                const currentStatus = payment.toProps().status;
                if (currentStatus === "SUCCEEDED" || currentStatus === "FAILED") {
                    return;
                }
                if (normalized.status === "success") {
                    await this.handleSuccess(payment, normalized, event.provider, payload, webhookEventId);
                }
                else {
                    await this.handleFailure(payment, normalized, webhookEventId);
                }
            });
            await this.webhookEventRepo.markProcessed(webhookEventId);
        }
        catch (err) {
            await this.webhookEventRepo.markFailed(webhookEventId, err instanceof Error ? err.message : "unknown error");
            throw err;
        }
    }
    async handleSuccess(payment, normalized, provider, payload, webhookEventId) {
        const paymentProps = payment.toProps();
        const tenantId = paymentProps.tenantId; // trust the payment row's own tenantId, not the (sometimes-missing) webhook metadata
        const authCode = provider === PaymentProvider.PAYSTACK
            ? payload.data?.authorization?.authorization_code
            : payload.data?.card?.token;
        const customerCode = provider === PaymentProvider.PAYSTACK
            ? payload.data?.customer?.customer_code
            : payload.data?.customer?.id;
        const cardBrand = provider === PaymentProvider.PAYSTACK
            ? payload.data?.authorization?.brand
            : payload.data?.card?.type;
        const cardLast4 = provider === PaymentProvider.PAYSTACK
            ? payload.data?.authorization?.last4
            : payload.data?.card?.last_4digits;
        payment.markSucceeded({
            paidAt: normalized.paidAt ?? new Date(),
            webhookEventId,
        });
        await this.paymentRepo.update(payment);
        if (authCode && paymentProps.subscriptionId) {
            await db().subscriptionProvider.upsert({
                where: { subscriptionId: paymentProps.subscriptionId },
                create: {
                    subscriptionId: paymentProps.subscriptionId,
                    provider,
                    providerSubscriptionId: normalized.reference,
                    authorizationCode: authCode,
                    providerCustomerId: customerCode,
                    cardBrand,
                    cardLast4,
                    providerPriceId: normalized.providerPlanId,
                },
                update: {
                    authorizationCode: authCode,
                    providerCustomerId: customerCode,
                    cardBrand,
                    cardLast4,
                    providerPriceId: normalized.providerPlanId,
                },
            });
        }
        if (!paymentProps.subscriptionId)
            return;
        const subscription = await this.subscriptionRepo.findById(paymentProps.subscriptionId, tenantId);
        if (!subscription)
            return;
        const tenant = await this.tenantRepo.findById(tenantId);
        if (!tenant)
            throw new BadRequestError("tenant not found");
        const subProps = subscription.toProps();
        const beforeProps = subscription.toProps();
        const targetPlanId = subProps.pendingPlanId ?? subProps.planId;
        const targetPlanPriceId = subProps.pendingPlanPriceId ?? subProps.planPriceId;
        const isDifferentSubscription = subProps.pendingChangeType === PendingChangeType.UPGRADE;
        const currentPlanPrice = await db().planPrice.findUniqueOrThrow({
            where: { id: subProps.planPriceId },
        });
        const newPlanPrice = await db().planPrice.findUniqueOrThrow({
            where: { id: targetPlanPriceId },
        });
        const now = new Date();
        const newPeriodSeconds = calculatePeriodSeconds(now, newPlanPrice.interval);
        const renewal = calculateRenewalPeriodEnd({
            now,
            currentPlanPrice: currentPlanPrice.amount,
            currentPeriodStart: subProps.currentPeriodStart,
            currentPeriodEnd: subProps.currentPeriodEnd,
            newPlanPrice: newPlanPrice.amount,
            newInterval: newPlanPrice.interval,
            newPeriodSeconds,
            isCurrentlyEntitled: subscription.isCurrentlyEntitled(),
            isDifferentSubscription,
        });
        await db().payment.update({
            where: { id: paymentProps.id },
            data: {
                metadata: {
                    proration: {
                        isUpgrade: renewal.isUpgrade,
                        remainingOldSeconds: renewal.remainingOldSeconds,
                        oldPlanUnusedValue: renewal.oldPlanUnusedValue,
                        creditSeconds: renewal.creditSeconds,
                        totalPeriodSeconds: renewal.totalPeriodSeconds,
                    },
                },
            },
        });
        subscription.confirmPendingChange(renewal.periodEnd);
        await this.subscriptionRepo.save(subscription);
        await this.subscriptionEventRepo.record(TenantSubscriptionEvent.create({
            subscriptionId: subscription.id,
            tenantId,
            eventType: beforeProps.pendingChangeType === PendingChangeType.UPGRADE
                ? SubscriptionEventType.UPGRADED
                : beforeProps.pendingChangeType === PendingChangeType.DOWNGRADE
                    ? SubscriptionEventType.DOWNGRADED
                    : SubscriptionEventType.RENEWED,
            fromPlanId: beforeProps.planId,
            toPlanId: beforeProps.pendingPlanId ?? beforeProps.planId,
            fromPlanPriceId: beforeProps.planPriceId,
            toPlanPriceId: beforeProps.pendingPlanPriceId ?? beforeProps.planPriceId,
            fromStatus: beforeProps.status,
            toStatus: subscription.toProps().status,
            triggeredBy: "webhook",
            reason: "",
            metadata: { paymentId: paymentProps.id },
        }));
        tenant.updateSub(subscription.id);
        await this.tenantRepo.save(tenant);
    }
    async handleFailure(payment, normalized, webhookEventId) {
        payment.markFailed(webhookEventId);
        await this.paymentRepo.update(payment);
        const paymentProps = payment.toProps();
        if (!paymentProps.subscriptionId)
            return;
        const subscription = await this.subscriptionRepo.findById(paymentProps.subscriptionId, paymentProps.tenantId);
        if (!subscription)
            return;
        const { deactivated } = subscription.recordFailedPayment();
        await this.subscriptionRepo.save(subscription);
        if (deactivated) {
            console.log(`Subscription ${subscription.toProps().id} deactivated after 3 failed payments`);
            const providerSub = await db().subscriptionProvider.findUnique({
                where: { subscriptionId: subscription.toProps().id },
            });
            if (!providerSub) {
                console.warn(`No SubscriptionProvider found for ${subscription.toProps().id} — nothing to cancel provider-side`);
                return;
            }
            try {
                const gateway = getPaymentGateway(providerSub.provider);
                const result = await gateway.cancelSubscription({
                    providerSubscriptionId: providerSub.providerSubscriptionId,
                    providerCustomerId: providerSub.providerCustomerId,
                    authorizationCode: providerSub.authorizationCode,
                });
                await db().subscriptionProvider.update({
                    where: { subscriptionId: subscription.toProps().id },
                    data: { status: "INACTIVE" },
                });
                if (!result.canceled) {
                    console.warn(`Provider did not confirm cancellation for ${subscription.toProps().id} (provider=${providerSub.provider}) — see gateway logs`);
                }
            }
            catch (err) {
                // Don't let a provider-side cancellation failure roll back the
                // deactivation transaction — the subscription is dead either way;
                // this just means a stray provider-side subscription may need
                // manual cleanup. Log loudly instead.
                console.error(`Failed to cancel provider subscription for ${subscription.toProps().id}:`, err);
            }
            // Provider-side cancellation still needs a SubscriptionProvider
            // lookup to know which provider subscription ID to cancel — see
            // earlier message; not wired in here.
        }
    }
    normalize(provider, eventType, payload) {
        if (provider === "STRIPE" && eventType === "checkout.session.completed") {
            return {
                reference: payload.data.object.client_reference_id,
                status: "success",
                paidAt: new Date(),
                tenantId: payload.data.object.metadata?.tenantId ?? null,
                membershipId: payload.data.object.metadata?.membershipId ?? null,
                providerPlanId: payload.data.object.metadata?.providerPlanId ?? null,
            };
        }
        if (provider === "PAYSTACK" && eventType === "charge.success") {
            return {
                reference: payload.data.reference,
                status: "success",
                paidAt: payload.data.paid_at
                    ? new Date(payload.data.paid_at)
                    : new Date(),
                tenantId: payload.data.metadata?.tenantId ?? null,
                membershipId: payload.data.metadata?.membershipId ?? null,
                providerPlanId: payload.data.metadata?.providerPlanId ?? null,
            };
        }
        if (provider === "PAYSTACK" && eventType === "charge.failed") {
            return {
                reference: payload.data.reference,
                status: "failed",
                paidAt: null,
                tenantId: payload.data.metadata?.tenantId ?? null,
                membershipId: payload.data.metadata?.membershipId ?? null,
                providerPlanId: payload.data.metadata?.providerPlanId ?? null,
            };
        }
        if (provider === "FLUTTERWAVE" && eventType === "charge.completed") {
            return {
                reference: payload.data.tx_ref,
                status: payload.data.status === "successful" ? "success" : "failed",
                paidAt: payload.data.created_at
                    ? new Date(payload.data.created_at)
                    : null,
                tenantId: payload.meta?.tenantId ?? null,
                membershipId: payload.meta?.membershipId ?? null,
                providerPlanId: payload.data.meta?.providerPlanId ?? null,
            };
        }
        return null;
    }
}
//# sourceMappingURL=processWebhookEvent.usecase.js.map