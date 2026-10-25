import { db } from "../../../shared/kernel/prisma";

/**
 * Read models shared by staff patient records and the patient portal.
 * Authorization belongs to the route; every query remains tenant-scoped.
 */
export class PatientRecordQueriesService {
  getPrescriptions(patientId: string, tenantId: string) {
    return db().prescription.findMany({
      where: {
        tenantId,
        deletedAt: null,
        encounter: { patientId, tenantId, deletedAt: null },
      },
      include: {
        prescribedBy: { select: { firstName: true, lastName: true } },
        items: { where: { deletedAt: null } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  getLabResults(patientId: string, tenantId: string) {
    return db().labOrder.findMany({
      where: {
        tenantId,
        deletedAt: null,
        encounter: { patientId, tenantId, deletedAt: null },
      },
      include: {
        orderedBy: { select: { firstName: true, lastName: true } },
        items: {
          where: { deletedAt: null, result: { not: null } },
          include: { labTestCatalog: { select: { name: true } } },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  getAppointments(patientId: string, tenantId: string) {
    return db().appointment.findMany({
      where: { patientId, tenantId, deletedAt: null },
      include: {
        clinician: { select: { id: true, firstName: true, lastName: true, email: true } },
        location: { select: { id: true, name: true } },
        department: { select: { id: true, name: true } },
        changeRequests: {
          where: { status: "PENDING" },
          select: {
            id: true,
            proposedBy: true,
            proposedAt: true,
            durationMinutes: true,
            message: true,
          },
        },
      },
      orderBy: { scheduledAt: "asc" },
    });
  }
}
