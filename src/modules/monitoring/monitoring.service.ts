import os from "node:os";
import { prisma } from "../../shared/kernel/prisma";
import { redis } from "../../shared/kernel/redis";
import { paginate } from "../../shared/pagination";
import { cleanupOldMetricBuckets } from "./metrics.middleware";

export class MonitoringService {
  async getHealthSnapshot() {
    let dbOk = false;
    let dbLatencyMs = 0;
    try {
      const start = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      dbLatencyMs = Date.now() - start;
      dbOk = true;
    } catch {
      dbOk = false;
    }

    let redisOk = false;
    let redisLatencyMs = 0;
    try {
      const start = Date.now();
      const pong = await Promise.race([
        redis.ping(),
        new Promise<string>((_, reject) =>
          setTimeout(() => reject(new Error("Redis ping timeout")), 1500),
        ),
      ]);
      redisLatencyMs = Date.now() - start;
      redisOk = pong === "PONG";
    } catch {
      redisOk = false;
    }

    const mem = process.memoryUsage();
    const cpu = process.cpuUsage();

    return {
      status: dbOk && redisOk ? "healthy" : dbOk ? "degraded" : "unhealthy",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      nodeVersion: process.version,
      appVersion: process.env.npm_package_version ?? "1.0.0",
      environment: process.env.NODE_ENV ?? "development",
      database: {
        status: dbOk ? "up" : "down",
        latencyMs: dbLatencyMs,
      },
      redis: {
        status: redisOk ? "up" : "down",
        latencyMs: redisLatencyMs,
      },
      memory: {
        rssMb: Math.round(mem.rss / 1024 / 1024),
        heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
        heapTotalMb: Math.round(mem.heapTotal / 1024 / 1024),
      },
      cpu: {
        loadAvg1m: Number((os.loadavg()[0] ?? 0).toFixed(2)),
        userMs: Math.round(cpu.user / 1000),
        systemMs: Math.round(cpu.system / 1000),
      },
    };
  }

  async getRequestMetrics(minutes = 60) {
    const safeMinutes = Math.min(Math.max(minutes, 1), 1440);
    const since = new Date(Date.now() - safeMinutes * 60 * 1000);

    const rows = await prisma.metricBucket.findMany({
      where: { bucketStart: { gte: since } },
      orderBy: { bucketStart: "asc" },
    });

    let totalRequests = 0;
    let totalErrors = 0;
    const p50Values: number[] = [];
    const p95Values: number[] = [];

    const byMinute = new Map<
      string,
      {
        bucketStart: string;
        requests: number;
        errors: number;
        p50Ms: number;
        p95Ms: number;
      }
    >();

    const byRoute = new Map<
      string,
      {
        method: string;
        route: string;
        requests: number;
        errors: number;
        totalDurationMs: number;
        maxDurationMs: number;
        p95Ms: number;
      }
    >();

    for (const r of rows) {
      totalRequests += r.requestCount;
      totalErrors += r.errorCount;
      p50Values.push(r.p50DurationMs);
      p95Values.push(r.p95DurationMs);

      const minKey = r.bucketStart.toISOString();
      const minEntry = byMinute.get(minKey) ?? {
        bucketStart: minKey,
        requests: 0,
        errors: 0,
        p50Ms: 0,
        p95Ms: 0,
      };
      minEntry.requests += r.requestCount;
      minEntry.errors += r.errorCount;
      minEntry.p50Ms = Math.max(minEntry.p50Ms, r.p50DurationMs);
      minEntry.p95Ms = Math.max(minEntry.p95Ms, r.p95DurationMs);
      byMinute.set(minKey, minEntry);

      const routeKey = `${r.method} ${r.route}`;
      const routeEntry = byRoute.get(routeKey) ?? {
        method: r.method,
        route: r.route,
        requests: 0,
        errors: 0,
        totalDurationMs: 0,
        maxDurationMs: 0,
        p95Ms: 0,
      };
      routeEntry.requests += r.requestCount;
      routeEntry.errors += r.errorCount;
      routeEntry.totalDurationMs += r.totalDurationMs;
      routeEntry.maxDurationMs = Math.max(routeEntry.maxDurationMs, r.maxDurationMs);
      routeEntry.p95Ms = Math.max(routeEntry.p95Ms, r.p95DurationMs);
      byRoute.set(routeKey, routeEntry);
    }

    const avg = (arr: number[]) =>
      arr.length > 0
        ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)
        : 0;

    const slowestRoutes = Array.from(byRoute.values())
      .map((r) => ({
        method: r.method,
        route: r.route,
        requests: r.requests,
        errors: r.errors,
        avgDurationMs:
          r.requests > 0 ? Math.round(r.totalDurationMs / r.requests) : 0,
        p95Ms: r.p95Ms,
        maxDurationMs: r.maxDurationMs,
      }))
      .sort((a, b) => b.p95Ms - a.p95Ms)
      .slice(0, 10);

    return {
      windowMinutes: safeMinutes,
      summary: {
        totalRequests,
        totalErrors,
        requestsPerMinute: Number((totalRequests / safeMinutes).toFixed(2)),
        errorRate:
          totalRequests > 0
            ? Number(((totalErrors / totalRequests) * 100).toFixed(2))
            : 0,
        p50LatencyMs: avg(p50Values),
        p95LatencyMs: avg(p95Values),
      },
      series: Array.from(byMinute.values()),
      slowestRoutes,
    };
  }

  async cleanupMetrics(retentionDays: number) {
    const deletedCount = await cleanupOldMetricBuckets(retentionDays);
    return { deletedCount, retentionDays };
  }

  async listErrorLogs(input: {
    resolved?: boolean | undefined;
    search?: string | undefined;
    page: number;
    limit: number;
  }) {
    const where: Record<string, unknown> = {
      ...(input.resolved !== undefined ? { resolved: input.resolved } : {}),
      ...(input.search
        ? {
            OR: [
              { route: { contains: input.search } },
              { message: { contains: input.search } },
            ],
          }
        : {}),
    };

    return paginate("errorLog", {
      where,
      page: input.page,
      limit: input.limit,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, firstName: true, lastName: true, email: true },
        },
        tenant: {
          select: { id: true, name: true, slug: true },
        },
      },
    });
  }

  async toggleErrorResolved(
    id: string,
    resolved: boolean,
    resolvedById: string,
  ) {
    return prisma.errorLog.update({
      where: { id },
      data: {
        resolved,
        resolvedAt: resolved ? new Date() : null,
        resolvedById: resolved ? resolvedById : null,
      },
    });
  }
}
