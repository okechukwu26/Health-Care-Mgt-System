import { Router } from "express";
import { PrismaEncounterRepository } from "./infrastructure/prismaEncounter.repository";
import { CloseEncounterUseCase } from "./application/closeEncounter.usecase";
const router = Router();
const closeEncounter = new CloseEncounterUseCase(new PrismaEncounterRepository());
router.post("/encounters/:id/close", async (req, res, next) => {
    try {
        // await closeEncounter.execute(req.params.id);
        // res.status(200).json({ status: 'closed' });
    }
    catch (err) {
        next(err);
    }
});
export { router as consultationRoutes };
//# sourceMappingURL=consultation.routes.js.map