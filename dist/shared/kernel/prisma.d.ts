import { PrismaClient, Prisma } from "../../generated/prisma/client.js";
export declare const prisma: import("../../generated/prisma/internal/class.js").PrismaClient<"error" | "warn", Prisma.GlobalOmitConfig | undefined, import("@prisma/client/runtime/client").DefaultArgs>;
type Executor = PrismaClient | Prisma.TransactionClient;
/**
 * Every repository calls db() instead of importing `prisma` directly.
 * Outside a transaction it resolves to the plain singleton; inside
 * runInTransaction() it resolves to that transaction's client — so a
 * repository or use-case never needs to know which one it's getting.
 */
export declare function db(): Executor;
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
export declare function runInTransaction<T>(work: () => Promise<T>): Promise<T>;
export declare function disconnectPrisma(): Promise<void>;
export {};
//# sourceMappingURL=prisma.d.ts.map