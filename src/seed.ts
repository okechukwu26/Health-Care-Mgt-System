import "dotenv/config";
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
    console.log("seeder successfuly");
  } catch (error) {
    console.log(error);
  }
}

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
