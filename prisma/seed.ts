import "dotenv/config";
import { prisma } from "../src/shared/kernel/prisma";
import { PERMISSIONS } from "../src/constants/permission";
import { v7 as uuid7 } from "uuid";
async function main() {
  try {
    await createSubscriptionPlan();
    await createPermissions();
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

const createSubscriptionPlan = async () => {
  await prisma.subscriptionPlan.upsert({
    where: { code: "BASIC" },

    create: {
      id: uuid7(),
      code: "BASIC",

      name: "Basic",

      price: 0,

      maxUsers: 5,

      maxLocations: 1,

      maxPatients: 500,
    },

    update: {},
  });
};

main()
  .catch(console.error)

  .finally(() => prisma.$disconnect());
