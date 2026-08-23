import { Appointment } from "../domain/appointment.entity";
import { ClinicianDoubleBookedError } from "../domain/appointment.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { PatientNotFoundError } from "../../patient/domain/patient.errors";
import { BadRequestError } from "../../../errors";
export class BookAppointmentUsecase {
    appointmentRepo;
    userRepo;
    departmentRepo;
    locationRepo;
    patientRepo;
    constructor(appointmentRepo, userRepo, departmentRepo, locationRepo, patientRepo) {
        this.appointmentRepo = appointmentRepo;
        this.userRepo = userRepo;
        this.departmentRepo = departmentRepo;
        this.locationRepo = locationRepo;
        this.patientRepo = patientRepo;
    }
    async execute(input) {
        const { tenantId, patientId, locationId, departmentId, clinicianId, reason, scheduledAt, durationMinutes, notes, } = input;
        const patient = await this.patientRepo.findById(patientId, tenantId);
        if (!patient) {
            throw new PatientNotFoundError();
        }
        if (locationId) {
            const location = await this.locationRepo.findLocationById(locationId, tenantId);
            if (!location) {
                throw new BadRequestError("location not found");
            }
        }
        if (departmentId && locationId) {
            const department = await this.departmentRepo.findByLocation(departmentId, locationId, tenantId);
            if (!department) {
                throw new BadRequestError("department not found");
            }
        }
        if (clinicianId) {
            const clinic = await this.userRepo.findById(clinicianId);
            if (!clinic) {
                throw new BadRequestError("clinical staff not found");
            }
        }
        const appointment = Appointment.create(input);
        return runInTransaction(async () => {
            if (input.clinicianId) {
                const overlap = await this.appointmentRepo.findOverlappingForClinician(input.clinicianId, input.tenantId, appointment.scheduledAt, appointment.endsAt);
                if (overlap)
                    throw new ClinicianDoubleBookedError();
            }
            return this.appointmentRepo.save(appointment);
        });
    }
}
//# sourceMappingURL=bookAppointment.usecase.js.map