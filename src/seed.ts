import "dotenv/config";
import { prisma } from "./shared/kernel/prisma";
import { PERMISSIONS } from "./constants/permission";
import { v7 as uuid7 } from "uuid";
import { seedPlans } from "./sub";
import { RegionSeeder } from "./location";

async function main() {
  try {
    await seedPlans();
    await createPermissions();
    await RegionSeeder();
    console.log("seeder successfuly");
  } catch (error) {
    console.log(error);
  }
}

const createPermissions = async () => {
  await prisma.$transaction(
    async (tx) => {
      for (const perm of PERMISSIONS) {
        await tx.permission.upsert({
          where: { code: perm.code },
          create: perm,
          update: {
            name: perm.name,
            description: perm.description,
            module: perm.module,
            resource: perm.resource,
            action: perm.action,
            group: perm.group,
          },
        });
      }
    },
    { timeout: 60000 },
  );
};

main()
  .catch(console.error)

  .finally(() => prisma.$disconnect());
