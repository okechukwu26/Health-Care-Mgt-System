import "dotenv/config";
import { server } from "./app";
import { checkConfigs } from "./config/app.config";
import { webhookWorker } from "./helper/webhookWorker";
import { scheduleDowngradeSweep } from "./helper/downgradeQueue";
import { downgradeWorker } from "./helper/downgradeWorker";
import { scheduleRenewalSweep } from "./helper/renewalQueue";
import { renewalWorker } from "./helper/renewalWorker";
const port = process.env.PORT || 8081;
const startApplication = async () => {
    checkConfigs();
    server.listen(port, () => console.log(`Server running on port ${port}`));
    console.log("Webhook worker started, listening for jobs...");
    webhookWorker.on("failed", (job, err) => {
        console.error(`Webhook job ${job?.id} failed:`, err.message);
    });
    console.log("Downgrade worker started, listening for jobs...");
    await scheduleDowngradeSweep();
    console.log("Renewal worker started, listening for jobs...");
    await scheduleRenewalSweep();
    const shutdown = async () => {
        console.log("Shutting down gracefully...");
        await webhookWorker.close();
        await downgradeWorker.close();
        await renewalWorker.close();
        server.close(() => process.exit(0));
    };
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
};
startApplication();
//# sourceMappingURL=index.js.map