// modules/invite/usecase/bulkSendInvite.usecase.ts
import { LimitKey } from "../../../generated/prisma/enums";
import { BadRequestError } from "../../../errors";
import { SendInviteUseCase, SendInviteInput } from "./sendInvite.usecase";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";

export const MAX_BULK_INVITES = 10;

export type BulkInviteEntry = Omit<SendInviteInput, "tenantId" | "invitedById">;

export interface BulkInviteResult {
  email: string;
  status: "success" | "error";
  message?: string;
}

export class BulkSendInviteUseCase {
  constructor(
    private sendInvite: SendInviteUseCase,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
  ) {}

  async execute(
    entries: BulkInviteEntry[],
    ctx: { tenantId: string; invitedById: string },
  ): Promise<BulkInviteResult[]> {
    if (!Array.isArray(entries) || entries.length === 0) {
      throw new BadRequestError("invites array is required");
    }
    if (entries.length > MAX_BULK_INVITES) {
      throw new BadRequestError(
        `maximum ${MAX_BULK_INVITES} invites per bulk request`,
      );
    }

    // Check the full batch size up front rather than letting SendInviteUseCase's
    // per-row check fail midway — failing the whole request before anything is
    // sent is better UX than "6 of 10 sent, then hit your seat limit."
    // NOTE: assumes `check` accepts a quantity — if SubscriptionEntitlementService.check
    // only supports a single-unit check today, extend it to take `quantity` rather
    // than looping `entries.length` calls against the same limit.
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: ctx.tenantId,
      limitKey: LimitKey.MAX_STAFF,
      requestedIncrement: entries.length,
    });

    const results: BulkInviteResult[] = [];

    // Sequential, deliberately not Promise.all/allSettled: SendInviteUseCase.execute
    // does findPendingByEmailAndTenant → create inside its own transaction. Running
    // rows concurrently means two rows could both pass the duplicate-email read
    // before either commits, letting duplicate invites through.
    for (const entry of entries) {
      try {
        await this.sendInvite.execute({
          ...entry,
          tenantId: ctx.tenantId,
          invitedById: ctx.invitedById,
        });
        results.push({ email: entry.email, status: "success" });
      } catch (err) {
        results.push({
          email: entry.email,
          status: "error",
          message:
            err instanceof Error ? err.message : "failed to create invite",
        });
      }
    }

    return results;
  }
}
