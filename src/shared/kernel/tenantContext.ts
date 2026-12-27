import { AsyncLocalStorage } from "node:async_hooks";

interface RequestContext {
  tenantId: string;
  userId?: string;
  membershipId?: string;
  locationId?: string | null;
  requestId?: string;
  ipAddress?: string;
  userAgent?: string;
  bypassTenantScope?: boolean;
}

const storage = new AsyncLocalStorage<RequestContext>();

export function runWithTenantContext<T>(
  context: RequestContext,
  fn: () => Promise<T> | T,
): Promise<T> | T {
  return storage.run(context, fn);
}

export function runWithoutTenantScope<T>(
  fn: () => Promise<T> | T,
): Promise<T> | T {
  const current = storage.getStore();
  if (!current) return fn();
  return storage.run({ ...current, bypassTenantScope: true }, fn);
}

export function getRequestContext(): RequestContext | undefined {
  return storage.getStore();
}

export function currentTenantId(): string {
  const store = storage.getStore();
  if (!store) {
    throw new Error(
      "No tenant context found. Every request must go through tenantScope middleware " +
        "before reaching a repository — check that the route is mounted behind it.",
    );
  }
  return store.tenantId;
}

export function currentTenantIdOrUndefined(): string | undefined {
  const store = storage.getStore();
  if (!store || store.bypassTenantScope) return undefined;
  return store.tenantId;
}

export function currentUserId(): string | undefined {
  return storage.getStore()?.userId;
}

export function currenMembershipId(): string | undefined {
  return storage.getStore()?.membershipId;
}
