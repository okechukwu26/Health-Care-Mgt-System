export class GetEmergencyContactsUsecase {
    contactRepo;
    constructor(contactRepo) {
        this.contactRepo = contactRepo;
    }
    async getForPatient(patientId, tenantId) {
        return this.contactRepo.findByPatientId(patientId, tenantId);
    }
}
//# sourceMappingURL=getEmergencyContacts.usecase.js.map