import { Router, Request, Response, NextFunction } from 'express';
import { PrismaSubscriptionRepository } from './infrastructure/prismaSubscription.repository';
import { ActivateSubscriptionUseCase } from './application/activateSubscription.usecase';
import { DowngradeSubscriptionUseCase } from './application/downgradeSubscription.usecase';

const router = Router();
const repo = new PrismaSubscriptionRepository();
const activateSubscription = new ActivateSubscriptionUseCase(repo);
const downgradeSubscription = new DowngradeSubscriptionUseCase(repo);

router.post('/subscription/activate', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await activateSubscription.execute({ periodDays: req.body.periodDays ?? 30 });
    res.status(200).json({ status: 'active' });
  } catch (err) {
    next(err);
  }
});

router.post('/subscription/downgrade', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await downgradeSubscription.execute({ newSeatsLimit: req.body.newSeatsLimit });
    res.status(200).json({ status: 'downgraded' });
  } catch (err) {
    next(err);
  }
});

export { router as subscriptionRoutes };
