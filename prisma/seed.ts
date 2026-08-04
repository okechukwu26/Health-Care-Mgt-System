import "dotenv/config";
import { prisma } from "../src/shared/kernel/prisma";

async function main() {
  await prisma.subscriptionPlan.upsert({
    where: { code: "BASIC" },

    create: {
      code: "BASIC",

      name: "Basic",

      price: 0,

      maxUsers: 5,

      maxLocations: 1,

      maxPatients: 500,
    },

    update: {},
  });
}

main()
  .catch(console.error)

  .finally(() => prisma.$disconnect());
