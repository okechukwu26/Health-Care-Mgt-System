import { Worker } from "bullmq";
import { ProcessWebhookEventUsecase } from "../modules/payment/application/processWebhookEvent.usecase";
import { paymentRepo, paymentWebhookEventRepo, subscriptionRepo, tenantRepo, tenantSubEventRepo, } from "../modules/repo";
import { redisConnection } from "../shared/kernel/redis";
const processWebhookEventUsecase = new ProcessWebhookEventUsecase(paymentRepo, paymentWebhookEventRepo, subscriptionRepo, tenantRepo, tenantSubEventRepo);
export const webhookWorker = new Worker("payment-webhooks", async (job) => {
    await processWebhookEventUsecase.execute(job.data.webhookEventId);
}, { connection: redisConnection, concurrency: 5 });
webhookWorker.on("failed", (job, err) => {
    console.error(`Webhook job ${job?.id} failed:`, err.message);
});
//# sourceMappingURL=webhookWorker.js.map