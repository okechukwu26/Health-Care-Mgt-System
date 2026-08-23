import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { AsyncLocalStorage } from "node:async_hooks";
const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
export const prisma = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});
const txStorage = new AsyncLocalStorage();
/**
 * Every repository calls db() instead of importing `prisma` directly.
 * Outside a transaction it resolves to the plain singleton; inside
 * runInTransaction() it resolves to that transaction's client — so a
 * repository or use-case never needs to know which one it's getting.
 */
export function db() {
    return txStorage.getStore() ?? prisma;
}
/**
 * Runs `work` inside a single Prisma transaction. Any repository call made
 * by `work` — however many use-cases or modules deep — automatically joins
 * the same transaction, because every repository resolves its client via
 * db() rather than a client injected at construction time.
 *
 * Do not emit cross-module events (eventBus.emit) from inside `work` —
 * a listener's queries would inherit this transaction's client via
 * AsyncLocalStorage and can fail once the transaction has closed. Emit
 * after runInTransaction resolves instead.
 */
export async function runInTransaction(work) {
    return prisma.$transaction((tx) => txStorage.run(tx, work), {
        timeout: 60000,
    });
}
export async function disconnectPrisma() {
    await prisma.$disconnect();
}
//# sourceMappingURL=prisma.js.map