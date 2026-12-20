import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "./shared/kernel/prisma";
import { PERMISSIONS } from "./constants/permission";
import { v7 as uuid7 } from "uuid";
import { seedPlans } from "./sub";
import { RegionSeeder } from "./location";

async function main() {
  try {
    console.log("Seed");
    await seedPlans();
    await createPermissions();
    await RegionSeeder();
    await seedFeatureFlags();
    await seedPlatformAdmin();
    console.log("seeder successfuly");
  } catch (error) {
    console.log(error);
  }
}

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

  // updateMany can't vary values per row, so updates still need a loop —
  // but now it's plain sequential queries outside a transaction, not
  // gated by a single shared 60s clock.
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

main()
  .catch(console.error)

  .finally(() => prisma.$disconnect());
