import { NextFunction, Request, Response, Router } from "express";
import { GetDashboardOverviewUseCase } from "./application/getDashboardAnalytic.usecase";
import { dashboardAnalyticRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { CachedDashboardAnalyticsRepository } from "./domain/Cacheddashboardanalyticsrepository";
import { RedisCacheService } from "./domain/Rediscacheservice";

const router = Router();
const getDashboardOverview = new GetDashboardOverviewUseCase(
  dashboardAnalyticRepo,
);
const repository = new CachedDashboardAnalyticsRepository(
  dashboardAnalyticRepo,
  new RedisCacheService(),
);

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;

    const data = await repository.getOverview(tenantId);
    successHandler(res, {
      data,
      message: "dashboard returned",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});
export { router as DashboardRouter };
