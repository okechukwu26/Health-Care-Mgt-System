import { runWithTenantContext } from "../kernel/tenantContext";
import { ForbiddenError } from "../../errors";
export function tenantScope(req, res, next) {
    if (!req.auth?.tenantId) {
        throw new ForbiddenError("Missing bearer token");
    }
    runWithTenantContext({
        tenantId: req.auth.tenantId,
        userId: req.auth.userId,
        membershipId: req.auth.membershipId,
    }, () => {
        next();
    });
}
//# sourceMappingURL=tenantScope.middleware.js.map