import { Worker, Job } from "bullmq";
import { AutoClockOutJobData } from "./autoClockOutQueue";
import { redisConnection } from "../shared/kernel/redis";
import { attendanceUseCases, attendanceBroadcaster } from "../modules/attendance";

export const autoClockOutWorker = new Worker<AutoClockOutJobData>(
  "attendance-auto-clock-out",
  async (job: Job<AutoClockOutJobData>) => {
    const result = await attendanceUseCases.autoClockOutExpiredAttendances();
    if (result.autoClockedOutCount > 0) {
      console.log(
        `[AutoClockOutWorker] Successfully auto-clocked out ${result.autoClockedOutCount} expired attendance sessions.`,
      );
      for (const session of result.sessions) {
        attendanceBroadcaster.broadcast({
          action: "AUTO_CLOCK_OUT",
          tenantId: session.tenantId,
          userId: session.userId,
          attendanceId: session.id,
          timestamp: new Date().toISOString(),
          data: session,
        });
      }
    }
  },
  {
    connection: redisConnection,
    concurrency: 1,
  },
);

autoClockOutWorker.on("failed", (job, err) => {
  console.error(`Auto clock-out job ${job?.id} failed:`, err.message);
});

autoClockOutWorker.on("completed", (job) => {
  console.log(`Auto clock-out sweep completed at ${new Date().toISOString()}`);
});
