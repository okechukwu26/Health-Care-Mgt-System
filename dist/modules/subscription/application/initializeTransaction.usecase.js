import { Payment } from "../../payment/domain/payment.entity";
import { TenantSubscription } from "../domain/tenantSubscription.entity";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { PlanPriceNotFoundError } from "../domain/subscription.errors";
import { SubscriptionStatus, } from "../../../generated/prisma/enums";
import { getPaymentGateway } from "../../payment/adapter/paymentGateway.factory";
export class InitializeTransactionUsecase {
    paymentRepo;
    subscriptionRepo;
    constructor(paymentRepo, subscriptionRepo) {
        this.paymentRepo = paymentRepo;
        this.subscriptionRepo = subscriptionRepo;
    }
    async execute(input) {
        const planPrice = await db().planPrice.findFirst({
            where: { id: input.planPriceId, planId: input.planId, isActive: true },
        });
        if (!planPrice)
            throw new PlanPriceNotFoundError();
        let subscription = await this.subscriptionRepo.findByTenantId(input.tenantId);
        if (!subscription) {
            subscription = TenantSubscription.create({
                tenantId: input.tenantId,
                planId: input.planId,
                planPriceId: input.planPriceId,
                paymentProvider: input.provider,
            });
            subscription.stageRenewal();
        }
        else {
            const props = subscription.toProps();
            if (props.status === SubscriptionStatus.TRIALING && !input.convertNow) {
                if (props.planPriceId !== input.planPriceId) {
                    subscription.changeTrialPlan({
                        planId: input.planId,
                        planPriceId: input.planPriceId,
                    });
                    await this.subscriptionRepo.save(subscription);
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
            }
            else if (props.planPriceId === input.planPriceId) {
                subscription.stageRenewal();
            }
            else {
                const currentPlanPrice = await db().planPrice.findUniqueOrThrow({
                    where: { id: props.planPriceId },
                });
                if (planPrice.amount > currentPlanPrice.amount) {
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