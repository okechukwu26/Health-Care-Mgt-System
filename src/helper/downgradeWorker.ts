import { Worker, Job } from "bullmq";

import { DowngradeSweepJobData } from "./downgradeQueue";
import { applyDeferredDowngrades } from "../modules/subscription/infrastructure/applyDeferredDowngrades.job";
import { redisConnection } from "../shared/kernel/redis";

export const downgradeWorker = new Worker<DowngradeSweepJobData>(
  "deferred-downgrades",
  async (job: Job<DowngradeSweepJobData>) => {
    await applyDeferredDowngrades();
  },
  {
    connection: redisConnection,
    concurrency: 1, // only one sweep should ever run at a time — no reason to parallelize a single daily job
  },
);

downgradeWorker.on("failed", (job, err) => {
  console.error(`Downgrade sweep job ${job?.id} failed:`, err.message);
});

downgradeWorker.on("completed", (job) => {
  console.log(`Downgrade sweep completed at ${new Date().toISOString()}`);
});
