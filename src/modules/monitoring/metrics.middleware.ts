import { NextFunction, Request, Response } from "express";
import { v7 as uuidv7 } from "uuid";
import { prisma } from "../../shared/kernel/prisma";

interface SampleBucket {
  bucketStart: Date;
  method: string;
  route: string;
  durations: number[];
  errorCount: number;
}

const buffer = new Map<string, SampleBucket>();
let flushTimer: NodeJS.Timeout | null = null;
let cleanupTimer: NodeJS.Timeout | null = null;

export function normalizeMetricRoute(rawUrl: string): string {
  const pathOnly = rawUrl.split("?")[0] ?? "/";
  return pathOnly
    .replace(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
      ":id",
    )
    .replace(/\/\d+(?=\/|$)/g, "/:id")
    .slice(0, 255);
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((p / 100) * sorted.length) - 1),
  );
  return Math.round(sorted[idx] ?? 0);
}

export async function flushMetricBuckets(): Promise<void> {
  if (buffer.size === 0) return;
  const entries = Array.from(buffer.entries());
  buffer.clear();

  for (const [, entry] of entries) {
    const sorted = [...entry.durations].sort((a, b) => a - b);
    const totalDuration = sorted.reduce((acc, v) => acc + v, 0);
    const maxDuration = sorted.length > 0 ? Math.round(sorted[sorted.length - 1] ?? 0) : 0;
    const p50 = percentile(sorted, 50);
    const p95 = percentile(sorted, 95);

    try {
      await prisma.metricBucket.upsert({
        where: {
          bucketStart_method_route: {
            bucketStart: entry.bucketStart,
            method: entry.method,
            route: entry.route,
          },
        },
        create: {
          id: uuidv7(),
          bucketStart: entry.bucketStart,
          method: entry.method,
          route: entry.route,
          requestCount: sorted.length,
          errorCount: entry.errorCount,
          totalDurationMs: totalDuration,
          maxDurationMs: maxDuration,
          p50DurationMs: p50,
          p95DurationMs: p95,
        },
        update: {
          requestCount: { increment: sorted.length },
          errorCount: { increment: entry.errorCount },
          totalDurationMs: { increment: totalDuration },
          maxDurationMs: maxDuration,
          p50DurationMs: p50,
          p95DurationMs: p95,
        },
      });
    } catch {
      // Never crash app on background metric flush
    }
  }
}

export async function cleanupOldMetricBuckets(retentionDays = 14): Promise<number> {
  const cutoff = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000);
  const res = await prisma.metricBucket.deleteMany({
    where: { bucketStart: { lt: cutoff } },
  });
  return res.count;
}

export function startMetricSchedulers(): void {
  if (!flushTimer) {
    flushTimer = setInterval(() => {
      void flushMetricBuckets();
    }, 10_000);
    flushTimer.unref();
  }
  if (!cleanupTimer) {
    cleanupTimer = setInterval(() => {
      void cleanupOldMetricBuckets(14).catch(() => {});
    }, 24 * 60 * 60 * 1000);
    cleanupTimer.unref();
  }
}

export function requestMetricsMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (req.path === "/health") {
    next();
    return;
  }

  startMetricSchedulers();
  const startNs = process.hrtime.bigint();

  res.on("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - startNs) / 1_000_000;
    const now = new Date();
    now.setSeconds(0, 0);

    const route = normalizeMetricRoute(
      req.route?.path
        ? `${req.baseUrl || ""}${String(req.route.path)}`
        : req.originalUrl,
    );
    const method = req.method.toUpperCase().slice(0, 16);
    const key = `${now.toISOString()}|${method}|${route}`;

    let bucket = buffer.get(key);
    if (!bucket) {
      bucket = {
        bucketStart: now,
        method,
        route,
        durations: [],
        errorCount: 0,
      };
      buffer.set(key, bucket);
    }

    bucket.durations.push(durationMs);
    if (res.statusCode >= 400) {
      bucket.errorCount += 1;
    }
  });

  next();
}
