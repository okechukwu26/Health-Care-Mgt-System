import { Router } from "express";

import { tenantRoutes } from "./modules/tenant";
import { authPublicRoutes } from "./modules/auth";

const router = Router();

router.use("/auth", authPublicRoutes);
router.use("/tenant", tenantRoutes);

export default router;
