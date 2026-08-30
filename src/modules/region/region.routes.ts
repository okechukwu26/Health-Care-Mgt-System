import { NextFunction, Request, Response, Router } from "express";
import { GetRegionUseCase } from "./application/getRegion.usecase";
import { regionRepo } from "../repo";
import { successHandler } from "../../shared/middleware/successHandler";

const router = Router();
const getRegion = new GetRegionUseCase(regionRepo);

router.get(
  "/country",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await getRegion.getCountries();
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.get(
  "/state",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await getRegion.getStates();
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/cities",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await getRegion.getCities();
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/state/:countryId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { countryId } = req.params as { countryId: string };
      const data = await getRegion.getStateByCountryId(countryId);
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/city/:stateId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { stateId } = req.params as { stateId: string };
      const data = await getRegion.getCityByStateId(stateId);
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as RegionRouter };
