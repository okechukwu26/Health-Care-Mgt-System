import "dotenv/config";
import { server } from "./app";
import { checkConfigs } from "./config/app.config";
import { webhookWorker } from "./helper/webhookWorker";
import { scheduleDowngradeSweep } from "./helper/downgradeQueue";
import { downgradeWorker } from "./helper/downgradeWorker";
import { scheduleRenewalSweep } from "./helper/renewalQueue";
import { renewalWorker } from "./helper/renewalWorker";
import { scheduleAutoClockOutSweep } from "./helper/autoClockOutQueue";
import { autoClockOutWorker } from "./helper/autoClockOutWorker";
import { verifyMailerConnection } from "./shared/kernel/mailer";
import { startRotaEmailWorker } from "./helper/rota-email.worker";
import { rotaEmailQueue } from "./helper/rota-email.queue";
import { runSeed } from "./seed";

const port = process.env.PORT || 8081;

const startApplication = async () => {
  checkConfigs();
  void verifyMailerConnection()
    .then(() => console.log("[mailer] SMTP connection verified"))
    .catch((err) =>
      console.error(
        "[mailer] SMTP unavailable, emails will retry:",
        err.message,
      ),
    );

  const rotaEmailWorker = startRotaEmailWorker();

  webhookWorker.on("failed", (job, err) => {
    console.error(`Webhook job ${job?.id} failed:`, err.message);
  });

  await Promise.all([
    scheduleDowngradeSweep(),
    scheduleRenewalSweep(),
    scheduleAutoClockOutSweep(),
  ]);

  server.listen(port, () => {
    console.log(`Server running on port ${port}`);

    // Run idempotent seed asynchronously in the background so startup is never blocked
    if (process.env.AUTO_SEED_ON_START !== "false") {
      setImmediate(() => {
        void runSeed().catch((err) => {
          console.error(
            "[seed] Background seed failed (server remains running):",
            err instanceof Error ? err.message : err,
          );
        });
      });
    }
  });

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;

    // backstop: don't hang forever if a job never finishes
    const force = setTimeout(() => {
      console.error("Shutdown timed out, forcing exit");
      process.exit(1);
    }, 25_000);
    force.unref();

    // stop taking HTTP traffic, and let workers drain in-flight jobs
    const results = await Promise.allSettled([
      new Promise<void>((resolve) => server.close(() => resolve())),
      webhookWorker.close(),
      downgradeWorker.close(),
      renewalWorker.close(),
      rotaEmailWorker.close(),
      autoClockOutWorker.close(),
    ]);
    await rotaEmailQueue.close().catch(() => {}); // after workers/server are done

    const failed = results.some((r) => r.status === "rejected");
    process.exit(failed ? 1 : 0);
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
};

startApplication().catch((err) => {
  console.error("Failed to start application:", err);
  process.exit(1);
});
