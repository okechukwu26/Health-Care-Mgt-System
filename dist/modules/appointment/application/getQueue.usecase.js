export class GetQueueUsecase {
    appointmentRepo;
    constructor(appointmentRepo) {
        this.appointmentRepo = appointmentRepo;
    }
    async execute(input) {
        const all = await this.appointmentRepo.findQueueForLocation(input.tenantId, input.locationId, input.date ?? new Date());
        // Department is a display filter on top of the location-wide queue,
        // not a separate sequence — see schema note on QueueSequence above.
        const filtered = input.departmentId
            ? all.filter((a) => a.departmentId === input.departmentId)
            : all;
        return {
            waiting: filtered.filter((a) => a.status === "CHECKED_IN"),
            inProgress: filtered.filter((a) => a.status === "IN_PROGRESS"),
        };
    }
}
//# sourceMappingURL=getQueue.usecase.js.map