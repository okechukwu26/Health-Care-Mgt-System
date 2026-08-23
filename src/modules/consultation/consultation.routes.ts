import { Router, Request, Response, NextFunction } from "express";
import { PrismaEncounterRepository } from "./infrastructure/prismaEncounter.repository";
import { CloseEncounterUseCase } from "./application/closeEncounter.usecase";

const router = Router();
const closeEncounter = new CloseEncounterUseCase(
  new PrismaEncounterRepository(),
);

router.post(
  "/encounters/:id/close",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // await closeEncounter.execute(req.params.id);
      // res.status(200).json({ status: 'closed' });
    } catch (err) {
      next(err);
    }
  },
);

export { router as consultationRoutes };
