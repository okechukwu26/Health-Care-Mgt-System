import { Appointment } from "../domain/appointment.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { generateQueueNumber } from "../queue.generator";
export class WalkInUsecase {
    appointmentRepo;
    constructor(appointmentRepo) {
        this.appointmentRepo = appointmentRepo;
    }
    async execute(input) {
        return runInTransaction(async () => {
            const appointment = Appointment.create({
                ...input,
                scheduledAt: new Date(),
                durationMinutes: 30,
            });
            appointment.confirm();
            const queueNumber = await generateQueueNumber(input.tenantId, input.locationId);
            appointment.checkIn(queueNumber);
            return this.appointmentRepo.save(appointment);
        });
    }
}
//# sourceMappingURL=walkIn.usecase.js.map