import { Router, Request, Response, NextFunction } from 'express';
import { PrismaPatientRepository } from './infrastructure/prismaPatient.repository';
import { RegisterPatientUseCase } from './application/registerPatient.usecase';
import { GetPatientUseCase } from './application/getPatient.usecase';

const router = Router();

// Wiring — in a larger app this would go through a small DI container,
// but explicit construction is fine and easy to follow for a monolith this size.
const repo = new PrismaPatientRepository();
const registerPatient = new RegisterPatientUseCase(repo);
const getPatient = new GetPatientUseCase(repo);

router.post('/patients', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await registerPatient.execute({
      tenantId: req.auth!.tenantId,
      medicalRecordNo: req.body.medicalRecordNo,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      sex: req.body.sex,
      gender: req.body.gender,
      dateOfBirth: req.body.dateOfBirth ? new Date(req.body.dateOfBirth) : undefined,
    });
    res.status(201).json({ id: patient.id, fullName: patient.fullName });
  } catch (err) {
    next(err);
  }
});

router.get('/patients/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patient = await getPatient.execute(req.params.id);
    res.status(200).json({ id: patient.id, fullName: patient.fullName, medicalRecordNo: patient.medicalRecordNo });
  } catch (err) {
    next(err);
  }
});

export { router as patientRoutes };
