import { eventBus } from "../../shared/kernel/eventBus";
export { tenantRoutes } from "./tenant.routes";
export function createRoleAttachPermission() {
    eventBus.on("create.role.tenant", async (payload) => {
        createTenatPermission();
    });
}
const createTenatPermission = async () => { };
//# sourceMappingURL=index.js.map