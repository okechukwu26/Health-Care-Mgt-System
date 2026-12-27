import { PaymentRepository } from "../domain/payment.repository";
import { PaymentWebhookEventRepository } from "../domain/paymentWebhookEvent.repository";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { TenantSubscriptionRepository } from "../../subscription/domain/tenantSubscription.repository";
import {
  calculatePeriodSeconds,
  calculateRenewalPeriodEnd,
} from "../../subscription/infrastructure/calculateRenewalPeriodEnd";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { BadRequestError } from "../../../errors";
import {
  PaymentProvider,
  PendingChangeType,
  SubscriptionEventType,
} from "../../../generated/prisma/enums";
import { getPaymentGateway } from "../adapter/paymentGateway.factory";
import { ITenantSubscriptionEventRepository } from "../../subscription/domain/tenantSubscriptionEvent.repository";
import { TenantSubscriptionEvent } from "../../subscription/domain/tenantSubscriptionEvent.entity";

interface NormalizedEvent {
  reference: string;
  status: "success" | "failed";
  paidAt: Date | null;
  tenantId: string | null;
  membershipId: string | null;
  providerPlanId: string | null;
}

export class ProcessWebhookEventUsecase {
  constructor(
    private paymentRepo: PaymentRepository,
    private webhookEventRepo: PaymentWebhookEventRepository,
    private subscriptionRepo: TenantSubscriptionRepository,
    private tenantRepo: TenantRepository,
    private subscriptionEventRepo: ITenantSubscriptionEventRepository,
  ) {}

  async execute(webhookEventId: string): Promise<void> {
    const event = await db().paymentWebhookEvent.findUniqueOrThrow({
      where: { id: webhookEventId },
    });

    if (event.status === "PROCESSED") return; // idempotent — already handled by an earlier attempt

    await this.webhookEventRepo.markProcessing(webhookEventId);

    try {
      await runInTransaction(async () => {
        const payload = event.payload as any;
        const normalized = this.normalize(
          event.provider,
          event.eventType,
          payload,
        );

        if (!normalized) return;

        const payment = await this.paymentRepo.findByInternalRefUnscoped(
          normalized.reference,
        );
        if (!payment) return;
        const currentStatus = payment.toProps().status;
        if (currentStatus === "SUCCEEDED" || currentStatus === "FAILED") {
          return;
        }

        if (normalized.status === "success") {
          await this.handleSuccess(
            payment,
            normalized,
            event.provider,
            payload,
            webhookEventId,
          );
        } else {
          await this.handleFailure(payment, normalized, webhookEventId);
        }
      });

      await this.webhookEventRepo.markProcessed(webhookEventId);
    } catch (err) {
      await this.webhookEventRepo.markFailed(
        webhookEventId,
        err instanceof Error ? err.message : "unknown error",
      );
      throw err;
    }
  }

  private async handleSuccess(
    payment: Awaited<
      ReturnType<PaymentRepository["findByInternalRefUnscoped"]>
    > & {},
    normalized: NormalizedEvent,
    provider: PaymentProvider,
    payload: any,
    webhookEventId: string,
  ): Promise<void> {
    const paymentProps = payment.toProps();
    const tenantId = paymentProps.tenantId; // trust the payment row's own tenantId, not the (sometimes-missing) webhook metadata

    const authCode =
      provider === PaymentProvider.PAYSTACK
        ? payload.data?.authorization?.authorization_code
        : payload.data?.card?.token;
    const customerCode =
      provider === PaymentProvider.PAYSTACK
        ? payload.data?.customer?.customer_code
        : payload.data?.customer?.id;
    const cardBrand =
      provider === PaymentProvider.PAYSTACK
        ? payload.data?.authorization?.brand
        : payload.data?.card?.type;

    const cardLast4 =
      provider === PaymentProvider.PAYSTACK
        ? payload.data?.authorization?.last4
        : payload.data?.card?.last_4digits;

    payment.markSucceeded({
      paidAt: normalized.paidAt ?? new Date(),
      webhookEventId,
    });
    await this.paymentRepo.update(payment);

    if (authCode && paymentProps.subscriptionId) {
      const updateData = {
        authorizationCode: authCode,
        providerCustomerId: customerCode,
        cardBrand,
        cardLast4,
        providerPriceId: normalized.providerPlanId,
      };

      try {
        await db().subscriptionProvider.upsert({
          where: { subscriptionId: paymentProps.subscriptionId },
          create: {
            subscriptionId: paymentProps.subscriptionId,
            provider,
            providerSubscriptionId: normalized.reference,
            ...updateData,
          },
          update: updateData,
        });
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code;
        if (code === "P2002") {
          await db().subscriptionProvider.update({
            where: { subscriptionId: paymentProps.subscriptionId },
            data: updateData,
          });
        } else {
          throw err;
        }
      }
    }

    if (!paymentProps.subscriptionId) return;

    const subscription = await this.subscriptionRepo.findById(
      paymentProps.subscriptionId,
      tenantId,
    );
    if (!subscription) return;

    const tenant = await this.tenantRepo.findById(tenantId);
    if (!tenant) throw new BadRequestError("tenant not found");

    const subProps = subscription.toProps();
    const beforeProps = { ...subProps };
    const targetPlanId = subProps.pendingPlanId ?? subProps.planId;
    const targetPlanPriceId =
      subProps.pendingPlanPriceId ?? subProps.planPriceId;

    const isDifferentSubscription =
      subProps.pendingChangeType === PendingChangeType.UPGRADE ||
      subProps.pendingChangeType === PendingChangeType.DOWNGRADE;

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
    await this.subscriptionEventRepo.record(
      TenantSubscriptionEvent.create({
        subscriptionId: subscription.id,
        tenantId,
        eventType:
          beforeProps.pendingChangeType === PendingChangeType.UPGRADE
            ? SubscriptionEventType.UPGRADED
            : beforeProps.pendingChangeType === PendingChangeType.DOWNGRADE
              ? SubscriptionEventType.DOWNGRADED
              : SubscriptionEventType.RENEWED,
        fromPlanId: beforeProps.planId,
        toPlanId: beforeProps.pendingPlanId ?? beforeProps.planId,
        fromPlanPriceId: beforeProps.planPriceId,
        toPlanPriceId:
          beforeProps.pendingPlanPriceId ?? beforeProps.planPriceId,
        fromStatus: beforeProps.status,
        toStatus: subscription.toProps().status,
        triggeredBy: "webhook",
        reason: "",
        metadata: { paymentId: paymentProps.id },
      }),
    );

    tenant.updateSub(subscription.id);
    await this.tenantRepo.save(tenant);
  }

  private async handleFailure(
    payment: Awaited<
      ReturnType<PaymentRepository["findByInternalRefUnscoped"]>
    > & {},
    normalized: NormalizedEvent,
    webhookEventId: string,
  ): Promise<void> {
    payment.markFailed(webhookEventId);
    await this.paymentRepo.update(payment);

    const paymentProps = payment.toProps();
    if (!paymentProps.subscriptionId) return;

    const subscription = await this.subscriptionRepo.findById(
      paymentProps.subscriptionId,
      paymentProps.tenantId,
    );
    if (!subscription) return;

    const { deactivated } = subscription.recordFailedPayment();
    await this.subscriptionRepo.save(subscription);

    if (deactivated) {
      const providerSub = await db().subscriptionProvider.findUnique({
        where: { subscriptionId: subscription.toProps().id },
      });
      if (!providerSub) {
        console.warn(
          `No SubscriptionProvider found for ${subscription.toProps().id} — nothing to cancel provider-side`,
        );
        return;
      }
      try {
        const gateway = getPaymentGateway(providerSub.provider);
        const result = await gateway.cancelSubscription({
          providerSubscriptionId: providerSub.providerSubscriptionId!,
          providerCustomerId: providerSub.providerCustomerId!,
          authorizationCode: providerSub.authorizationCode!,
        });

        await db().subscriptionProvider.update({
          where: { subscriptionId: subscription.toProps().id },
          data: { status: "INACTIVE" },
        });
        if (!result.canceled) {
          console.warn(
            `Provider did not confirm cancellation for ${subscription.toProps().id} (provider=${providerSub.provider}) — see gateway logs`,
          );
        }
      } catch (err) {
        // Don't let a provider-side cancellation failure roll back the
        // deactivation transaction — the subscription is dead either way;
        // this just means a stray provider-side subscription may need
        // manual cleanup. Log loudly instead.
        console.error(
          `Failed to cancel provider subscription for ${subscription.toProps().id}:`,
          err,
        );
      }

      // Provider-side cancellation still needs a SubscriptionProvider
      // lookup to know which provider subscription ID to cancel — see
      // earlier message; not wired in here.
    }
  }

  private normalize(
    provider: string,
    eventType: string,
    payload: any,
  ): NormalizedEvent | null {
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

  async verifyAndProcessPayment(
    reference: string,
    tenantId?: string,
  ): Promise<{
    status: "success" | "failed" | "pending" | "not_found";
    payment: any;
    subscription?: any;
    message: string;
  }> {
    let payment = await this.paymentRepo.findByInternalRefUnscoped(reference);
    if (!payment) {
      payment = await this.paymentRepo.findByProviderTransactionRef(
        PaymentProvider.PAYSTACK,
        reference,
      );
    }
    if (!payment) {
      payment = await this.paymentRepo.findByProviderTransactionRef(
        PaymentProvider.FLUTTERWAVE,
        reference,
      );
    }
    if (!payment) {
      payment = await this.paymentRepo.findByProviderTransactionRef(
        PaymentProvider.STRIPE,
        reference,
      );
    }
    if (!payment) {
      return {
        status: "not_found",
        payment: null,
        message: "Payment transaction not found for reference",
      };
    }

    const paymentProps = payment.toProps();
    if (tenantId && paymentProps.tenantId !== tenantId) {
      throw new BadRequestError("Unauthorized payment verification access");
    }

    if (paymentProps.status === "SUCCEEDED") {
      const sub = await this.subscriptionRepo.findByTenantId(
        paymentProps.tenantId,
      );
      return {
        status: "success",
        payment: paymentProps,
        subscription: sub ? sub.toProps() : null,
        message: "Payment verified successfully",
      };
    }

    const provider = paymentProps.provider || PaymentProvider.PAYSTACK;
    const gateway = getPaymentGateway(provider);
    const verifyResult = await gateway.verifyTransaction(
      paymentProps.providerTransactionRef || reference,
    );

    if (verifyResult.status === "success") {
      const normalized: NormalizedEvent = {
        reference: paymentProps.internalRef,
        status: "success",
        paidAt: verifyResult.paidAt ?? new Date(),
        tenantId: paymentProps.tenantId,
        membershipId: null,
        providerPlanId: null,
      };

      const rawAny = verifyResult.raw as any;
      const payloadWrapper = rawAny?.data ? rawAny : { data: rawAny };

      await runInTransaction(async () => {
        await this.handleSuccess(
          payment!,
          normalized,
          provider,
          payloadWrapper,
          undefined as any,
        );
      });

      const updatedSub = await this.subscriptionRepo.findByTenantId(
        paymentProps.tenantId,
      );

      return {
        status: "success",
        payment: payment.toProps(),
        subscription: updatedSub ? updatedSub.toProps() : null,
        message: "Payment verified and workspace subscription activated!",
      };
    } else if (verifyResult.status === "failed") {
      await runInTransaction(async () => {
        await this.handleFailure(
          payment!,
          {
            reference: paymentProps.internalRef,
            status: "failed",
            paidAt: null,
            tenantId: paymentProps.tenantId,
            membershipId: null,
            providerPlanId: null,
          },
          undefined as any,
        );
      });
      return {
        status: "failed",
        payment: payment.toProps(),
        message: "Payment was not successful or was declined by provider",
      };
    } else {
      return {
        status: "pending",
        payment: payment.toProps(),
        message: "Payment is still processing by payment provider",
      };
    }
  }
}
