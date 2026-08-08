import { eventBus } from "../../shared/kernel/eventBus";

export { tenantRoutes } from "./tenant.routes";
export type { Tenant } from "./domain/tenant.entity";

export function createRoleAttachPermission(): void {
  eventBus.on("create.role.tenant", async (payload) => {
    createTenatPermission();
  });
}

const createTenatPermission = async () => {};
