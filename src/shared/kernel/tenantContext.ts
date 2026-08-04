// // shared/kernel/tenantContext.ts
// import { AsyncLocalStorage } from "node:async_hooks";
// export const tenantContext = new AsyncLocalStorage<{ tenantId: string }>();
// export const currentTenantId = () => {
//   const store = tenantContext.getStore();
//   if (!store) throw new Error("No tenant context — request not scoped");
//   return store.tenantId;
// };
import { AsyncLocalStorage } from "node:async_hooks";

interface RequestContext {
  tenantId: string;
  userId?: string;
}

const storage = new AsyncLocalStorage<RequestContext>();

/**
 * Wraps a callback so every async operation inside it (including ones that
 * happen deep inside a use-case or repository, with no explicit parameter
 * passing) can read the current tenant via currentTenantId().
 */
export function runWithTenantContext<T>(
  context: RequestContext,
  fn: () => Promise<T> | T,
): Promise<T> | T {
  return storage.run(context, fn);
}

export function currentTenantId(): string {
  const store = storage.getStore();
  if (!store) {
    // Fail loudly. A repository call with no tenant context is a bug,
    // not something to silently default away — in a multi-tenant HMS
    // that default is how you leak one hospital's data into another's.
    throw new Error(
      "No tenant context found. Every request must go through tenantScope middleware " +
        "before reaching a repository — check that the route is mounted behind it.",
    );
  }
  return store.tenantId;
}

export function currentUserId(): string | undefined {
  return storage.getStore()?.userId;
}
