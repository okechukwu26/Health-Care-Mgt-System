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

const port = process.env.PORT || 8081;
const startApplication = async () => {
  checkConfigs();
  server.listen(port, () => console.log(`Server running on port ${port}`));

  webhookWorker.on("failed", (job, err) => {
    console.error(`Webhook job ${job?.id} failed:`, err.message);
  });

  await scheduleDowngradeSweep();

  await scheduleRenewalSweep();

  await scheduleAutoClockOutSweep();

  const shutdown = async () => {
    await webhookWorker.close();
    await downgradeWorker.close();
    await renewalWorker.close();
    await autoClockOutWorker.close();
    server.close(() => process.exit(0));
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
};

startApplication();
