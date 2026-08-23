import "dotenv/config";
import { prisma } from "./shared/kernel/prisma";
import { PERMISSIONS } from "./constants/permission";
import { seedPlans } from "./sub";
async function main() {
    try {
        await seedPlans();
        await createPermissions();
        console.log("seeder successfuly");
    }
    catch (error) {
        console.log(error);
    }
}
const createPermissions = async () => {
    await prisma.$transaction(async (tx) => {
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
    }, { timeout: 60000 });
};
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map