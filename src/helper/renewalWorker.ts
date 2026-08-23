import { Worker, Job } from "bullmq";

import { RenewalSweepJobData } from "./renewalQueue";

import { redisConnection } from "../shared/kernel/redis";
import { paymentRepo, subscriptionRepo } from "../modules/repo";
import { RenewSubscriptionsUsecase } from "../modules/payment/application/renewSubscriptions.usecase";

const renewSubscriptionsUsecase = new RenewSubscriptionsUsecase(
  paymentRepo,
  subscriptionRepo,
);

export const renewalWorker = new Worker<RenewalSweepJobData>(
  "subscription-renewals",
  async (job: Job<RenewalSweepJobData>) => {
    await renewSubscriptionsUsecase.execute();
  },
  {
    connection: redisConnection,
    concurrency: 1, // one sweep at a time — no reason to parallelize a single daily job, and avoids double-charging if a run overlaps a slow previous one
  },
);

renewalWorker.on("failed", (job, err) => {
  console.error(`Renewal sweep job ${job?.id} failed:`, err.message);
});

renewalWorker.on("completed", (job) => {
  console.log(`Renewal sweep completed at ${new Date().toISOString()}`);
});
