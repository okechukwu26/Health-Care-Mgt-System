import nodemailer, { Transporter } from "nodemailer";
import { render } from "@react-email/render";
import React from "react";
import { configs } from "../../config/app.config";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { redis } from "../../shared/kernel/redis";

let transporter: Transporter | null = null;

const REDIS_KEY = "mailer:active-smtp-port";
const REDIS_TTL_SECONDS = 60 * 10; // re-probe every 10 min even if cached port "works"

// Ports to try, in order. secure=true = implicit TLS (465-style),
// secure=false + requireTLS = STARTTLS (587-style).
const CANDIDATE_PORTS: { port: number; secure: boolean }[] = [
  { port: 465, secure: true },
  { port: 587, secure: false },
  { port: 2465, secure: true },
  { port: 2587, secure: false },
];

interface CachedPort {
  port: number;
  secure: boolean;
}

function buildOptions(port: number, secure: boolean): SMTPTransport.Options {
  return {
    host: configs.SMTP_HOST,
    port,
    secure,
    ...(secure ? {} : { requireTLS: true }),
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 8_000,
    auth: {
      user: configs.SMTP_USER,
      pass: configs.SMTP_PASS,
    },
  };
}

async function getCachedPort(): Promise<CachedPort | null> {
  try {
    const raw = await redis.get(REDIS_KEY);
    return raw ? (JSON.parse(raw) as CachedPort) : null;
  } catch (err) {
    console.warn(
      "[mailer] redis read failed, ignoring cache:",
      (err as Error).message,
    );
    return null;
  }
}

async function setCachedPort(entry: CachedPort): Promise<void> {
  try {
    await redis.set(REDIS_KEY, JSON.stringify(entry), "EX", REDIS_TTL_SECONDS);
  } catch (err) {
    console.warn("[mailer] redis write failed:", (err as Error).message);
  }
}

async function clearCachedPort(): Promise<void> {
  try {
    await redis.del(REDIS_KEY);
  } catch (err) {
    console.warn("[mailer] redis delete failed:", (err as Error).message);
  }
}

async function verifyCandidate(
  port: number,
  secure: boolean,
): Promise<Transporter> {
  const candidate = nodemailer.createTransport(buildOptions(port, secure));
  await candidate.verify();
  return candidate;
}

/**
 * Resolves a working transporter. Order of preference:
 * 1. In-process cache (fastest — no Redis round trip, no SMTP probe)
 * 2. Redis-cached port from another instance/prior run (skips the fallback loop)
 * 3. Full fallback loop across CANDIDATE_PORTS, winner written back to Redis
 *
 * Throws only if every candidate port fails.
 */
async function resolveTransporter(): Promise<Transporter> {
  if (transporter) return transporter;

  const cached = await getCachedPort();
  if (cached) {
    try {
      transporter = await verifyCandidate(cached.port, cached.secure);
      console.log(`[mailer] using redis-cached port ${cached.port}`);
      return transporter;
    } catch (err) {
      console.warn(
        `[mailer] cached port ${cached.port} no longer works, re-probing: ${(err as Error).message}`,
      );
      await clearCachedPort();
    }
  }

  const errors: { port: number; error: Error }[] = [];

  for (const { port, secure } of CANDIDATE_PORTS) {
    try {
      transporter = await verifyCandidate(port, secure);
      console.log(`[mailer] connected via port ${port} (secure=${secure})`);
      await setCachedPort({ port, secure });
      return transporter;
    } catch (err) {
      errors.push({ port, error: err as Error });
      console.warn(`[mailer] port ${port} failed: ${(err as Error).message}`);
    }
  }

  const summary = errors
    .map((e) => `port ${e.port}: ${e.error.message}`)
    .join(" | ");
  throw new Error(`[mailer] all SMTP ports failed — ${summary}`);
}

export async function verifyMailerConnection(): Promise<void> {
  await resolveTransporter();
  console.log("[mailer] SMTP connection verified");
}

export interface SendMailInput {
  to: string;
  subject: string;
  react: React.ReactElement;
  from?: string; // override configs.FROM per-send if needed
}

export interface SendMailResult {
  error: Error | null;
  messageId?: string;
}

/**
 * Renders a React Email component to HTML (and a plaintext fallback)
 * and sends it via SMTP. Mirrors the shape of resend.emails.send()'s
 * { error } result so call sites barely need to change.
 */
export async function sendMail(input: SendMailInput): Promise<SendMailResult> {
  try {
    const html = await render(input.react);
    const text = await render(input.react, { plainText: true });

    let active = await resolveTransporter();

    try {
      const info = await active.sendMail({
        from: input.from || configs.FROM,
        to: input.to,
        subject: input.subject,
        html,
        text,
      });
      console.log(
        info,
        `[mailer] sent "${input.subject}" to ${input.to} at ${new Date().toISOString()} (messageId: ${info.messageId})`,
      );
      return { error: null, messageId: info.messageId };
    } catch (sendErr) {
      // Cached/in-process transporter may have gone stale (network changed,
      // port got blocked mid-session). Drop it and retry once against a
      // freshly resolved port before giving up.
      console.warn(
        `[mailer] send failed on cached transporter, re-resolving: ${(sendErr as Error).message}`,
      );
      transporter = null;
      await clearCachedPort();

      active = await resolveTransporter();
      const info = await active.sendMail({
        from: input.from ?? configs.FROM,
        to: input.to,
        subject: input.subject,
        html,
        text,
      });
      console.log(
        `[mailer] sent "${input.subject}" to ${input.to} after re-resolve (messageId: ${info.messageId})`,
      );
      return { error: null, messageId: info.messageId };
    }
  } catch (error) {
    return { error: error as Error };
  }
}
