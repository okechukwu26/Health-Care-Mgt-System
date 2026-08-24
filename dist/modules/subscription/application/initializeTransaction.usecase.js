import { Payment } from "../../payment/domain/payment.entity";
import { TenantSubscription } from "../domain/tenantSubscription.entity";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { PlanPriceNotFoundError } from "../domain/subscription.errors";
import { SubscriptionEventType, SubscriptionStatus, } from "../../../generated/prisma/enums";
import { getPaymentGateway } from "../../payment/adapter/paymentGateway.factory";
import { TenantSubscriptionEvent } from "../domain/tenantSubscriptionEvent.entity";
export class InitializeTransactionUsecase {
    paymentRepo;
    subscriptionRepo;
    subscriptionEventRepo;
    constructor(paymentRepo, subscriptionRepo, subscriptionEventRepo) {
        this.paymentRepo = paymentRepo;
        this.subscriptionRepo = subscriptionRepo;
        this.subscriptionEventRepo = subscriptionEventRepo;
    }
    async execute(input) {
        const planPrice = await db().planPrice.findFirst({
            where: { id: input.planPriceId, planId: input.planId, isActive: true },
        });
        if (!planPrice)
            throw new PlanPriceNotFoundError();
        let subscription = await this.subscriptionRepo.findByTenantId(input.tenantId);
        let pendingEvent = null;
        if (!subscription) {
            subscription = TenantSubscription.create({
                tenantId: input.tenantId,
                planId: input.planId,
                planPriceId: input.planPriceId,
                paymentProvider: input.provider,
            });
            subscription.stageRenewal();
            pendingEvent = TenantSubscriptionEvent.create({
                subscriptionId: subscription.toProps().id,
                tenantId: input.tenantId,
                eventType: SubscriptionEventType.CREATED,
                fromPlanId: null,
                toPlanId: input.planId,
                fromPlanPriceId: null,
                toPlanPriceId: input.planPriceId,
                fromStatus: null,
                toStatus: SubscriptionStatus.TRIALING,
                triggeredBy: "tenant",
                reason: null,
                metadata: null,
            });
        }
        else {
            const props = subscription.toProps();
            if (props.status === SubscriptionStatus.TRIALING && !input.convertNow) {
                if (props.planPriceId !== input.planPriceId) {
                    subscription.changeTrialPlan({
                        planId: input.planId,
                        planPriceId: input.planPriceId,
                    });
                    pendingEvent = TenantSubscriptionEvent.create({
                        subscriptionId: props.id,
                        tenantId: input.tenantId,
                        eventType: SubscriptionEventType.CREATED, // add this to SubscriptionEventType enum
                        fromPlanId: props.planId,
                        toPlanId: input.planId,
                        fromPlanPriceId: props.planPriceId,
                        toPlanPriceId: input.planPriceId,
                        fromStatus: props.status,
                        toStatus: props.status,
                        triggeredBy: "tenant",
                        reason: null,
                        metadata: null,
                    });
                    await this.subscriptionRepo.save(subscription);
                    await this.subscriptionEventRepo.record(pendingEvent);
                }
                return {
                    authorizationUrl: null,
                    internalRef: null,
                    subscriptionId: subscription.toProps().id,
                    changeType: "TRIAL_PLAN_CHANGE",
                    message: "Trial plan updated — no payment required until your trial ends.",
                };
            }
            if (props.status === SubscriptionStatus.TRIALING && input.convertNow) {
                if (props.planPriceId !== input.planPriceId) {
                    subscription.changeTrialPlan({
                        planId: input.planId,
                        planPriceId: input.planPriceId,
                    });
                }
                subscription.stageRenewal();
                pendingEvent = TenantSubscriptionEvent.create({
                    subscriptionId: props.id,
                    tenantId: input.tenantId,
                    eventType: SubscriptionEventType.TRIAL_PLAN_CHANGE,
                    fromPlanId: props.planId,
                    toPlanId: input.planId,
                    fromPlanPriceId: props.planPriceId,
                    toPlanPriceId: input.planPriceId,
                    fromStatus: props.status,
                    toStatus: props.status,
                    triggeredBy: "tenant",
                    reason: null,
                    metadata: null,
                });
            }
            else if (props.planPriceId === input.planPriceId) {
                subscription.stageRenewal();
                pendingEvent = TenantSubscriptionEvent.create({
                    subscriptionId: props.id,
                    tenantId: input.tenantId,
                    eventType: SubscriptionEventType.RENEWED,
                    fromPlanId: props.planId,
                    toPlanId: props.planId, // unchanged — plain renewal
                    fromPlanPriceId: props.planPriceId,
                    toPlanPriceId: props.planPriceId,
                    fromStatus: props.status,
                    toStatus: props.status,
                    triggeredBy: "tenant",
                    reason: "renewal",
                    metadata: null,
                });
            }
            else {
                const currentPlanPrice = await db().planPrice.findUniqueOrThrow({
                    where: { id: props.planPriceId },
                });
                const isUpgrade = planPrice.amount > currentPlanPrice.amount;
                if (isUpgrade) {
                    subscription.stageUpgrade({
                        planId: input.planId,
                        planPriceId: input.planPriceId,
                    });
                }
                else {
                    subscription.stageDowngrade({
                        planId: input.planId,
                        planPriceId: input.planPriceId,
                    });
                }
                // if (planPrice.amount > currentPlanPrice.amount) {
                //   subscription.stageUpgrade({
                //     planId: input.planId,
                //     planPriceId: input.planPriceId,
                //   });
                // } else {
                //   subscription.stageDowngrade({
                //     planId: input.planId,
                //     planPriceId: input.planPriceId,
                //   });
                // }
                pendingEvent = TenantSubscriptionEvent.create({
                    subscriptionId: props.id,
                    tenantId: input.tenantId,
                    eventType: SubscriptionEventType.PLAN_CHANGE_QUEUED,
                    fromPlanId: props.planId,
                    toPlanId: input.planId,
                    fromPlanPriceId: props.planPriceId,
                    toPlanPriceId: input.planPriceId,
                    fromStatus: props.status,
                    toStatus: props.status, // status doesn't change yet — only pending* fields do
                    triggeredBy: "tenant",
                    reason: isUpgrade ? "upgrade_requested" : "downgrade_requested",
                    metadata: null,
                });
            }
        }
        const payment = Payment.create({
            tenantId: input.tenantId,
            subscriptionId: subscription.toProps().id,
            context: "SUB",
            provider: input.provider,
            amount: planPrice.amount,
            currency: planPrice.currency,
        });
        await runInTransaction(async () => {
            await this.subscriptionRepo.save(subscription);
            await this.paymentRepo.create(payment);
            if (pendingEvent) {
                await this.subscriptionEventRepo.record(pendingEvent);
            }
        });
        const gateway = getPaymentGateway(input.provider);
        const result = await gateway.initializeTransaction({
            email: input.email,
            amount: payment.amount,
            currency: planPrice.currency,
            reference: payment.internalRef,
            callbackUrl: input.callbackUrl,
            metadata: {
                tenantId: input.tenantId,
                subscriptionId: subscription.toProps().id,
                paymentId: payment.toProps().id,
                membershipId: input.membershipId,
                providerPlanId: input.planPriceId,
            },
        });
        payment.markProcessing(result.providerReference);
        await this.paymentRepo.update(payment);
        return {
            authorizationUrl: result.authorizationUrl,
            internalRef: payment.internalRef,
            subscriptionId: subscription.toProps().id,
            changeType: subscription.toProps().pendingChangeType,
        };
    }
}
//# sourceMappingURL=initializeTransaction.usecase.js.map