import "dotenv/config";
import bcrypt from "bcryptjs";
import { fileURLToPath } from "node:url";
import { prisma } from "./shared/kernel/prisma";
import { PERMISSIONS } from "./constants/permission";
import { v7 as uuid7 } from "uuid";
import { seedPlans } from "./sub";
import { RegionSeeder } from "./location";

const seedPlatformAdmin = async () => {
  const email = (
    process.env.PLATFORM_ADMIN_EMAIL || "admin@vitalcore.local"
  ).toLowerCase();
  const rawPassword = process.env.PLATFORM_ADMIN_PASSWORD || "Admin@123456";
  const existing = await prisma.platformAdmin.findUnique({ where: { email } });
  if (existing) return;

  const passwordHash = await bcrypt.hash(rawPassword, 12);
  await prisma.platformAdmin.create({
    data: {
      id: uuid7(),
      email,
      firstName: "Platform",
      lastName: "Admin",
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });
};

const seedFeatureFlags = async () => {
  const defaults = [
    {
      key: "maintenance_mode",
      scope: "PLATFORM",
      name: "Maintenance Mode",
      description:
        "When enabled, displays a platform maintenance banner and restricts non-admin write operations.",
      enabled: false,
    },
    {
      key: "feedback_portal_enabled",
      scope: "PLATFORM",
      name: "Staff Feedback & Ticket Portal",
      description:
        "Enables the staff feedback and issue reporting portal across tenants.",
      enabled: true,
    },
  ];

  for (const flag of defaults) {
    await prisma.featureFlag.upsert({
      where: {
        key_scope: {
          key: flag.key,
          scope: flag.scope,
        },
      },
      create: {
        id: uuid7(),
        ...flag,
      },
      update: {
        name: flag.name,
        description: flag.description,
      },
    });
  }
};

const createPermissions = async () => {
  const existing = await prisma.permission.findMany({
    where: { code: { in: PERMISSIONS.map((p) => p.code) } },
    select: { code: true },
  });
  const existingCodes = new Set(existing.map((e) => e.code));

  const toCreate = PERMISSIONS.filter((p) => !existingCodes.has(p.code));
  const toUpdate = PERMISSIONS.filter((p) => existingCodes.has(p.code));

  if (toCreate.length) {
    await prisma.permission.createMany({ data: toCreate });
  }

  for (const perm of toUpdate) {
    await prisma.permission.update({
      where: { code: perm.code },
      data: {
        name: perm.name,
        description: perm.description,
        module: perm.module,
        resource: perm.resource,
        action: perm.action,
        group: perm.group,
      },
    });
  }
};

/**
 * Idempotent database seed. Safe to run in the background after the HTTP server
 * starts — does NOT disconnect the shared Prisma client.
 */
export async function runSeed(): Promise<void> {
  const startedAt = Date.now();
  console.log("[seed] Starting database seed...");
  // await seedPlans();
  // await createPermissions();
  // await RegionSeeder();
  // await seedFeatureFlags();
  await seedPlatformAdmin();
  console.log(`[seed] Completed successfully in ${Date.now() - startedAt}ms`);
}

// Allow running directly via CLI (`npm run prisma:seed`)
const isDirectRun =
  typeof process.argv[1] === "string" &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectRun) {
  runSeed()
    .catch((err) => {
      console.error("[seed] Failed:", err);
      process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
}
