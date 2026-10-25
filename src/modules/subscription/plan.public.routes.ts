import { Router, Request, Response, NextFunction } from "express";
import { successHandler } from "../../shared/middleware/successHandler";
import { Currency } from "../../generated/prisma/enums";
import { GetSubscriptionUsecase } from "./application/getSubscriptionPlan.usecase";
import { subscriptionRepo } from "../repo";

const router = Router();
const getSubscriptionPlan = new GetSubscriptionUsecase(subscriptionRepo);

/**
 * @openapi
 * /api/v1/plans:
 *   get:
 *     tags:
 *       - Plans
 *     summary: Get all subscription plans, features, limits, and pricing
 *     description: Returns active subscription plans configured in the database.
 *     responses:
 *       "200":
 *         description: List of subscription plans returned successfully
 */
router.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getSubscriptionPlan.execute();

    successHandler(res, {
      data,
      message: "plans returned",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

router.get(
  "/:currency",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { currency } = req.params as { currency: Currency };
      const data = await getSubscriptionPlan.getPlanPrice(currency);

      successHandler(res, {
        data,
        message: "plans returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as PlanPublicRouter };
