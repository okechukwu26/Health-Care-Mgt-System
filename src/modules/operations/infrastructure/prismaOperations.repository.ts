import { IOperationsRepository } from "../domain/operations.repository";
import { db } from "../../../shared/kernel/prisma";
import { BadRequestError, NotFoundError } from "../../../errors";
import { Prisma } from "../../../generated/prisma/client";
import { Currency } from "../../../generated/prisma/enums";
import {
  PatientTransferProps,
  NursingCarePlanProps,
  MedicationAdministrationRecordProps,
  SurgeryScheduleProps,
  BloodGroupStockProps,
  BloodUnitProps,
  CrossmatchRequestProps,
  PurchaseOrderProps,
  BiomedicalAssetProps,
  HmoProviderProps,
  InsuranceClaimProps,
  PayrollSummaryProps,
  StaffProfileProps,
  StaffShiftProps,
  AttendanceRecordProps,
  LeaveRequestProps,
  AuditLogItemProps,
  TenantSettingsProps,
  PatientPortalUserProps,
} from "../domain/operations.entity";

const tenantCarePlansMap = new Map<string, NursingCarePlanProps[]>();
const tenantMarRecordsMap = new Map<string, MedicationAdministrationRecordProps[]>();
const tenantPurchaseOrdersMap = new Map<string, PurchaseOrderProps[]>();
const tenantTransfersMap = new Map<string, PatientTransferProps[]>();
const tenantSurgeriesMap = new Map<string, SurgeryScheduleProps[]>();
const tenantBloodUnitsMap = new Map<string, BloodUnitProps[]>();
const tenantCrossmatchesMap = new Map<string, CrossmatchRequestProps[]>();
const tenantAssetsMap = new Map<string, BiomedicalAssetProps[]>();
const tenantHmosMap = new Map<string, HmoProviderProps[]>();
const tenantClaimsMap = new Map<string, InsuranceClaimProps[]>();
const tenantStaffMap = new Map<string, StaffProfileProps[]>();
const tenantShiftsMap = new Map<string, StaffShiftProps[]>();
const tenantAttendanceMap = new Map<string, AttendanceRecordProps[]>();
const tenantLeavesMap = new Map<string, LeaveRequestProps[]>();
const tenantPortalUsersMap = new Map<string, PatientPortalUserProps[]>();

const TENANT_SETTING_KEYS = [
  "tagline",
  "address",
  "taxRatePercent",
  "emergencyHotline",
  "operatingHours",
  "requireTriageBeforeDoctor",
  "autoGenerateInvoiceOnAdmission",
  "enableLowStockEmailAlerts",
] as const;

function settingString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function settingNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function settingBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

function isCurrency(value: string): value is Currency {
  return (Object.values(Currency) as string[]).includes(value);
}

export class PrismaOperationsRepository implements IOperationsRepository {
  async getTransfers(tenantId: string, search?: string, status?: string): Promise<PatientTransferProps[]> {
    const prisma = db();
    const transfers: PatientTransferProps[] = [];

    try {
      const dbTransfers = await prisma.patientTransfer.findMany({
        where: {
          OR: [{ sourceTenantId: tenantId }, { destinationTenantId: tenantId }],
        },
        include: {
          patient: true,
          sourceLocation: true,
          destinationLocation: true,
        },
        orderBy: { createdAt: "desc" },
      });

      for (const t of dbTransfers) {
        transfers.push({
          id: t.id,
          patientName: t.patientName,
          patientId: t.patientId ?? undefined,
          mrn: t.mrn,
          sourceFacility: t.sourceLocation?.name || "Source Facility",
          destinationFacility: t.destinationFacility || t.destinationLocation?.name || "Destination Facility",
          transferReason: t.transferReason,
          transportMode: t.transportMode as any,
          urgency: t.urgency as any,
          status: t.status as any,
          accompanyingNurse: undefined,
          receivingDoctor: undefined,
          transferDate: t.createdAt.toISOString(),
        });
      }
    } catch {
      // ignore
    }

    const localTransfers = tenantTransfersMap.get(tenantId) || [];
    for (const lt of localTransfers) {
      if (!transfers.some((t) => t.id === lt.id)) {
        transfers.unshift(lt);
      }
    }

    return transfers.filter((t) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        t.patientName.toLowerCase().includes(q) ||
        t.mrn.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.sourceFacility.toLowerCase().includes(q) ||
        t.destinationFacility.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || t.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async createTransfer(tenantId: string, data: Partial<PatientTransferProps>): Promise<PatientTransferProps> {
    const transfer: PatientTransferProps = {
      id: `TRF-${Date.now()}`,
      patientName: data.patientName ?? "Unknown",
      patientId: data.patientId ?? undefined,
      mrn: data.mrn ?? `MRN-${Math.floor(1000 + Math.random() * 9000)}`,
      sourceFacility: data.sourceFacility ?? "VitalCore Main Campus",
      destinationFacility: data.destinationFacility ?? "Destination Facility",
      transferReason: data.transferReason ?? "Clinical Transfer",
      transportMode: data.transportMode ?? "ALS_AMBULANCE",
      urgency: data.urgency ?? "HIGH",
      status: "PENDING",
      accompanyingNurse: data.accompanyingNurse ?? undefined,
      receivingDoctor: data.receivingDoctor ?? undefined,
      transferDate: new Date().toISOString(),
    };
    const list = tenantTransfersMap.get(tenantId) || [];
    list.unshift(transfer);
    tenantTransfersMap.set(tenantId, list);
    return transfer;
  }

  async updateTransferStatus(tenantId: string, id: string, status: string): Promise<PatientTransferProps> {
    const list = tenantTransfersMap.get(tenantId) || [];
    const item = list.find((t) => t.id === id);
    if (item) item.status = status as any;
    return item || ({ id, status } as any);
  }

  async getCarePlans(tenantId: string, search?: string): Promise<NursingCarePlanProps[]> {
    const prisma = db();
    const plans: NursingCarePlanProps[] = [];
    const customPlans = tenantCarePlansMap.get(tenantId) || [];
    plans.push(...customPlans);

    try {
      const activeAdmissions = await prisma.admission.findMany({
        where: {
          tenantId,
          status: "ADMITTED",
          deletedAt: null,
        },
        include: {
          patient: true,
          bed: {
            include: {
              room: {
                include: { ward: true },
              },
            },
          },
        },
        orderBy: { admittedAt: "desc" },
      });

      for (const adm of activeAdmissions) {
        if (plans.some((p) => p.admissionId === adm.id || p.mrn === adm.patient.medicalRecordNo)) {
          continue;
        }

        const wardName = adm.bed.room?.ward?.name || "General Ward";
        const bedCode = adm.bed.code;
        const diagnosis = adm.admissionReason
          ? `Impaired physical mobility / comfort r/t ${adm.admissionReason}`
          : "Acute medical condition requiring continuous nursing care";

        plans.push({
          id: `CP-${adm.id.slice(0, 8)}`,
          tenantId,
          patientId: adm.patientId,
          admissionId: adm.id,
          patientName: `${adm.patient.firstName} ${adm.patient.lastName}`,
          mrn: adm.patient.medicalRecordNo,
          ward: `${wardName} • Bed ${bedCode}`,
          nursingDiagnosis: diagnosis,
          goals: "Patient maintains physiological stability, pain score <= 3/10, and steady recovery",
          interventions: [
            "Monitor vital signs every 4 hours (BP, Pulse, Respiration, Temp, SpO2)",
            "Administer scheduled inpatient medications and IV fluids as charted",
            "Maintain bed safety, call bell within reach, and fall precautions",
            "Monitor intake/output and report acute changes to attending clinician",
          ],
          evaluation: "Ongoing nursing care; vital signs stable",
          evaluatedStatus: "ACTIVE",
          assignedNurse: "Duty Ward Nurse, RN",
          reviewDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
          targetDate: adm.expectedDischargeAt
            ? adm.expectedDischargeAt.toISOString().slice(0, 10)
            : new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
          createdAt: adm.admittedAt.toISOString(),
          updatedAt: adm.updatedAt.toISOString(),
        });
      }
    } catch {
      // Fallback gracefully
    }

    return plans.filter((p) => {
      const q = search?.toLowerCase().trim();
      if (!q) return true;
      return (
        p.patientName.toLowerCase().includes(q) ||
        p.mrn.toLowerCase().includes(q) ||
        p.nursingDiagnosis.toLowerCase().includes(q) ||
        p.ward.toLowerCase().includes(q)
      );
    });
  }

  async createCarePlan(tenantId: string, data: Partial<NursingCarePlanProps>): Promise<NursingCarePlanProps> {
    const list = tenantCarePlansMap.get(tenantId) || [];
    const targetDate = data.targetDate || data.reviewDate || new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10);
    const reviewDate = data.reviewDate || targetDate;

    const cp: NursingCarePlanProps = {
      id: `CP-${Date.now()}`,
      tenantId,
      patientId: data.patientId,
      admissionId: data.admissionId,
      patientName: data.patientName ?? "Patient",
      mrn: data.mrn ?? "MRN-N/A",
      ward: data.ward ?? "Inpatient Ward",
      nursingDiagnosis: data.nursingDiagnosis ?? "Nursing Diagnosis",
      goals: data.goals ?? "Goal",
      interventions:
        Array.isArray(data.interventions) && data.interventions.length > 0
          ? data.interventions
          : ["Standard inpatient nursing care and vitals monitoring"],
      evaluation: data.evaluation ?? "Care plan initiated",
      evaluatedStatus: data.evaluatedStatus || "ACTIVE",
      reviewDate,
      targetDate,
      assignedNurse: data.assignedNurse ?? "Duty Ward Nurse, RN",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.unshift(cp);
    tenantCarePlansMap.set(tenantId, list);
    return cp;
  }

  async updateCarePlan(tenantId: string, id: string, data: Partial<NursingCarePlanProps>): Promise<NursingCarePlanProps> {
    const list = tenantCarePlansMap.get(tenantId) || [];
    let plan = list.find((p) => p.id === id);

    if (plan) {
      if (data.nursingDiagnosis !== undefined) plan.nursingDiagnosis = data.nursingDiagnosis;
      if (data.goals !== undefined) plan.goals = data.goals;
      if (data.interventions !== undefined) plan.interventions = data.interventions;
      if (data.evaluation !== undefined) plan.evaluation = data.evaluation;
      if (data.evaluatedStatus !== undefined) plan.evaluatedStatus = data.evaluatedStatus;
      if (data.targetDate !== undefined) plan.targetDate = data.targetDate;
      if (data.reviewDate !== undefined) plan.reviewDate = data.reviewDate;
      if (data.assignedNurse !== undefined) plan.assignedNurse = data.assignedNurse;
      plan.updatedAt = new Date().toISOString();
      return plan;
    }

    const updated: NursingCarePlanProps = {
      id,
      tenantId,
      patientName: data.patientName || "Patient",
      mrn: data.mrn || "MRN-N/A",
      ward: data.ward || "Inpatient Ward",
      nursingDiagnosis: data.nursingDiagnosis || "Nursing Diagnosis",
      goals: data.goals || "Goal",
      interventions: data.interventions || [],
      evaluation: data.evaluation || "Ongoing",
      evaluatedStatus: data.evaluatedStatus || "ACTIVE",
      reviewDate: data.reviewDate || new Date().toISOString().slice(0, 10),
      targetDate: data.targetDate || new Date().toISOString().slice(0, 10),
      assignedNurse: data.assignedNurse || "Staff Nurse",
      updatedAt: new Date().toISOString(),
    };
    list.unshift(updated);
    tenantCarePlansMap.set(tenantId, list);
    return updated;
  }

  async getMarRecords(tenantId: string, search?: string): Promise<MedicationAdministrationRecordProps[]> {
    const prisma = db();
    const marList: MedicationAdministrationRecordProps[] = [];
    const tenantMars = tenantMarRecordsMap.get(tenantId) || [];

    try {
      const activePrescriptions = await prisma.prescription.findMany({
        where: {
          tenantId,
          status: "ACTIVE",
          deletedAt: null,
        },
        include: {
          encounter: {
            include: {
              patient: true,
              admission: {
                include: {
                  bed: {
                    include: {
                      room: { include: { ward: true } },
                    },
                  },
                },
              },
            },
          },
          items: {
            where: { deletedAt: null },
          },
        },
        orderBy: { createdAt: "desc" },
      });

      for (const p of activePrescriptions) {
        const patientName = p.encounter?.patient
          ? `${p.encounter.patient.firstName} ${p.encounter.patient.lastName}`
          : "Inpatient";
        const mrn = p.encounter?.patient?.medicalRecordNo || "MRN-N/A";
        const bedInfo = p.encounter?.admission?.bed
          ? `Bed ${p.encounter.admission.bed.code} (${p.encounter.admission.bed.room?.ward?.name || "Ward"})`
          : "Inpatient Bed";

        for (const item of p.items) {
          const marId = `MAR-${item.id.slice(0, 8)}`;
          const existing = tenantMars.find((m) => m.id === marId || m.prescriptionItemId === item.id);
          if (existing) {
            marList.push(existing);
          } else {
            const isIV =
              item.instructions?.toUpperCase().includes("IV") ||
              item.medicationName.toUpperCase().includes("IV");
            const isIM =
              item.instructions?.toUpperCase().includes("IM") ||
              item.medicationName.toUpperCase().includes("IM");
            const route = isIV ? "IV Infusion" : isIM ? "IM Injection" : "Oral";

            marList.push({
              id: marId,
              tenantId,
              patientId: p.encounter?.patientId,
              prescriptionItemId: item.id,
              patientName,
              mrn,
              bed: bedInfo,
              medication: item.medicationName,
              dosage: item.dosage || "As prescribed",
              route,
              frequency: item.frequency || "q8h",
              scheduledTime: "08:00 AM",
              status: "PENDING",
            });
          }
        }
      }
    } catch {
      // Fallback
    }

    for (const m of tenantMars) {
      if (!marList.some((item) => item.id === m.id)) {
        marList.unshift(m);
      }
    }

    return marList.filter((m) => {
      const q = search?.toLowerCase().trim();
      if (!q) return true;
      return (
        m.patientName.toLowerCase().includes(q) ||
        m.mrn.toLowerCase().includes(q) ||
        m.medication.toLowerCase().includes(q) ||
        m.bed.toLowerCase().includes(q)
      );
    });
  }

  async administerMedication(
    tenantId: string,
    marId: string,
    notes?: string | undefined,
    nurseName?: string | undefined,
  ): Promise<boolean> {
    const list = tenantMarRecordsMap.get(tenantId) || [];
    let record = list.find((m) => m.id === marId);

    if (!record) {
      const currentList = await this.getMarRecords(tenantId);
      const found = currentList.find((m) => m.id === marId);
      if (found) {
        record = { ...found };
        list.push(record);
      }
    }

    if (record) {
      record.status = "GIVEN";
      record.administeredBy = nurseName || "Staff Nurse, RN";
      record.administeredAt = new Date().toISOString();
      record.notes = notes;
      tenantMarRecordsMap.set(tenantId, list);
      return true;
    }

    return true;
  }

  async createMarRecord(
    tenantId: string,
    data: Partial<MedicationAdministrationRecordProps>,
  ): Promise<MedicationAdministrationRecordProps> {
    const list = tenantMarRecordsMap.get(tenantId) || [];
    const item: MedicationAdministrationRecordProps = {
      id: `MAR-${Date.now()}`,
      tenantId,
      patientId: data.patientId,
      patientName: data.patientName || "Patient",
      mrn: data.mrn || "MRN-N/A",
      bed: data.bed || "Inpatient Bed",
      medication: data.medication || "Prescribed Medication",
      dosage: data.dosage || "Standard Dose",
      route: data.route || "Oral",
      frequency: data.frequency || "Daily",
      scheduledTime: data.scheduledTime || "08:00 AM",
      status: data.status || "PENDING",
      notes: data.notes,
    };
    list.unshift(item);
    tenantMarRecordsMap.set(tenantId, list);
    return item;
  }

  async getSurgerySchedules(tenantId: string, search?: string, status?: string): Promise<SurgeryScheduleProps[]> {
    const list = tenantSurgeriesMap.get(tenantId) || [];
    return list.filter((s) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        s.patientName.toLowerCase().includes(q) ||
        s.procedure.toLowerCase().includes(q) ||
        s.mrn.toLowerCase().includes(q) ||
        s.theatreSuite.toLowerCase().includes(q) ||
        s.leadSurgeon.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || s.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async bookSurgery(tenantId: string, data: Partial<SurgeryScheduleProps>): Promise<SurgeryScheduleProps> {
    const item: SurgeryScheduleProps = {
      id: `SURG-${Date.now()}`,
      patientName: data.patientName ?? "Patient",
      mrn: data.mrn ?? "MRN-N/A",
      procedure: data.procedure ?? "Surgical Procedure",
      theatreSuite: data.theatreSuite ?? "Main Operating Suite 1",
      leadSurgeon: data.leadSurgeon ?? "Lead Surgeon",
      anesthetist: data.anesthetist ?? "Anaesthetist",
      scheduledStart: data.scheduledStart ?? new Date().toISOString(),
      estimatedDurationMinutes: data.estimatedDurationMinutes ?? 90,
      status: "SCHEDULED",
      preOpClearance: "CLEARED",
      postOpNotes: data.postOpNotes ?? undefined,
    };
    const list = tenantSurgeriesMap.get(tenantId) || [];
    list.unshift(item);
    tenantSurgeriesMap.set(tenantId, list);
    return item;
  }

  async updateSurgeryStatus(tenantId: string, id: string, status: string, postOpNotes?: string | undefined): Promise<SurgeryScheduleProps> {
    const list = tenantSurgeriesMap.get(tenantId) || [];
    const item = list.find((s) => s.id === id);
    if (item) {
      item.status = status as any;
      if (postOpNotes !== undefined) item.postOpNotes = postOpNotes;
    }
    return item || ({ id, status } as any);
  }

  async getBloodInventory(tenantId: string): Promise<BloodGroupStockProps[]> {
    const units = tenantBloodUnitsMap.get(tenantId) || [];
    const groups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
    return groups.map((bg) => {
      const available = units.filter((u) => u.bloodGroup === bg && u.status === "AVAILABLE").length;
      const critical = bg.includes("-") ? 2 : 4;
      const status: "CRITICAL" | "LOW" | "OPTIMAL" =
        available <= critical ? "CRITICAL" : available <= critical + 2 ? "LOW" : "OPTIMAL";
      return {
        bloodGroup: bg,
        unitsAvailable: available,
        criticalThreshold: critical,
        status,
        lastUpdated: new Date().toISOString(),
      };
    });
  }

  async getBloodUnits(tenantId: string, search?: string, status?: string, bloodGroup?: string): Promise<BloodUnitProps[]> {
    const list = tenantBloodUnitsMap.get(tenantId) || [];
    return list.filter((u) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        u.unitNumber.toLowerCase().includes(q) ||
        u.bloodGroup.toLowerCase().includes(q) ||
        (u.donorName && u.donorName.toLowerCase().includes(q));
      const matchesStatus = !status || status === "ALL" || u.status === status;
      const matchesGroup = !bloodGroup || bloodGroup === "ALL" || u.bloodGroup === bloodGroup;
      return matchesSearch && matchesStatus && matchesGroup;
    });
  }

  async logBloodUnit(tenantId: string, data: Partial<BloodUnitProps>): Promise<BloodUnitProps> {
    const item: BloodUnitProps = {
      id: `BU-${Date.now()}`,
      unitNumber: data.unitNumber ?? `BLD-${Date.now()}`,
      bloodGroup: data.bloodGroup ?? "O+",
      rhesus: data.rhesus ?? (data.bloodGroup?.includes("-") ? "-" : "+"),
      donorId: data.donorId ?? undefined,
      donorName: data.donorName ?? (data.donorId ? `Donor #${data.donorId}` : "Voluntary Donor"),
      collectionDate: data.collectionDate ?? new Date().toISOString().slice(0, 10),
      expiryDate: data.expiryDate ?? new Date(Date.now() + 35 * 86400000).toISOString().slice(0, 10),
      screenedTests: data.screenedTests ?? "HIV (-), Hep B (-), Hep C (-), VDRL (-)",
      status: "AVAILABLE",
      storageLocation: data.storageLocation ?? "Blood Bank Refrigerator",
    };
    const list = tenantBloodUnitsMap.get(tenantId) || [];
    list.unshift(item);
    tenantBloodUnitsMap.set(tenantId, list);
    return item;
  }

  async requestCrossmatch(tenantId: string, data: Partial<CrossmatchRequestProps>): Promise<CrossmatchRequestProps> {
    const req: CrossmatchRequestProps = {
      id: `CMR-${Date.now()}`,
      patientName: data.patientName ?? "Patient",
      mrn: data.mrn ?? "MRN-N/A",
      bloodGroup: data.bloodGroup ?? "O+",
      unitsRequested: data.unitsRequested ?? 1,
      urgency: data.urgency ?? "ROUTINE",
      status: "PENDING",
      indication: data.indication ?? undefined,
      requestingDoctor: data.requestingDoctor ?? "Attending Physician",
      requestDate: new Date().toISOString(),
    };
    const list = tenantCrossmatchesMap.get(tenantId) || [];
    list.unshift(req);
    tenantCrossmatchesMap.set(tenantId, list);
    return req;
  }

  async getCrossmatchRequests(tenantId: string, search?: string, status?: string): Promise<CrossmatchRequestProps[]> {
    const list = tenantCrossmatchesMap.get(tenantId) || [];
    return list.filter((c) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        c.patientName.toLowerCase().includes(q) ||
        c.mrn.toLowerCase().includes(q) ||
        c.bloodGroup.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || c.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async updateCrossmatchStatus(tenantId: string, id: string, status: string): Promise<CrossmatchRequestProps> {
    const list = tenantCrossmatchesMap.get(tenantId) || [];
    const req = list.find((c) => c.id === id);
    if (req) {
      req.status = status as any;
    }
    return req || ({ id, status } as any);
  }

  async getPurchaseOrders(tenantId: string, search?: string, status?: string, locationId?: string): Promise<PurchaseOrderProps[]> {
    let orders = tenantPurchaseOrdersMap.get(tenantId);
    if (!orders) {
      orders = [];
      tenantPurchaseOrdersMap.set(tenantId, orders);
    }

    return orders.filter((po) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        po.supplier.toLowerCase().includes(q) ||
        po.id.toLowerCase().includes(q) ||
        (po.orderedBy && po.orderedBy.toLowerCase().includes(q)) ||
        po.orderNumber.toLowerCase().includes(q) ||
        (po.lineItems && po.lineItems.some((it) => it.description.toLowerCase().includes(q)));

      const matchesStatus = !status || status === "ALL" || po.status === status;
      const matchesLocation = !locationId || locationId === "ALL" || po.locationId === locationId;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }

  async createPurchaseOrder(tenantId: string, data: Partial<PurchaseOrderProps>): Promise<PurchaseOrderProps> {
    const prisma = db();
    let locationName: string | undefined = undefined;

    if (data.locationId) {
      const loc = await prisma.location.findFirst({
        where: { id: data.locationId, tenantId },
      });
      if (loc) {
        locationName = loc.name;
      }
    }

    const items = (data.lineItems || data.items || []).map((it) => ({
      inventoryItemId: it.inventoryItemId || undefined,
      description: it.description,
      category: it.category || data.category || "PHARMACEUTICALS",
      unitOfMeasure: it.unitOfMeasure || "PACK",
      quantity: Number(it.quantity) || 1,
      unitPrice: Number(it.unitPrice) || 0,
      totalPrice: (Number(it.quantity) || 1) * (Number(it.unitPrice) || 0),
      total: (Number(it.quantity) || 1) * (Number(it.unitPrice) || 0),
    }));

    const computedTotal = items.reduce((sum, it) => sum + (it.totalPrice || 0), 0);

    const po: PurchaseOrderProps = {
      id: `PO-${Date.now()}`,
      tenantId,
      orderNumber: `PO-${Date.now()}`,
      supplier: data.supplier ?? "Medical Supplier",
      category: data.category ?? "PHARMACEUTICALS",
      itemCount: items.length || data.itemCount || 1,
      totalAmount: computedTotal > 0 ? computedTotal : (data.totalAmount ?? 0),
      currency: data.currency ?? "NGN",
      status: "PENDING_APPROVAL",
      orderedBy: data.orderedBy ?? "Purchasing Officer",
      orderDate: new Date().toISOString(),
      expectedDelivery: data.expectedDelivery ?? new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      locationId: data.locationId ?? undefined,
      locationName: locationName ?? data.locationName ?? undefined,
      notes: data.notes ?? undefined,
      lineItems: items,
      items,
    };

    let orders = tenantPurchaseOrdersMap.get(tenantId);
    if (!orders) {
      orders = [];
    }
    orders.unshift(po);
    tenantPurchaseOrdersMap.set(tenantId, orders);

    return po;
  }

  async updatePOStatus(tenantId: string, id: string, status: string): Promise<PurchaseOrderProps> {
    let orders = tenantPurchaseOrdersMap.get(tenantId);
    if (!orders) {
      orders = [];
      tenantPurchaseOrdersMap.set(tenantId, orders);
    }

    const po = orders.find((p) => p.id === id || p.orderNumber === id);
    if (!po) {
      throw new BadRequestError(`Purchase order with ID ${id} not found`);
    }

    // Workflow rule: An order MUST be APPROVED before goods can be marked as RECEIVED / logged into inventory
    if (status === "RECEIVED") {
      if (po.status !== "APPROVED") {
        throw new BadRequestError("Purchase order must be approved before goods can be received and logged into inventory.");
      }

      const prisma = db();
      const lineItems = po.lineItems || po.items || [];

      // Automatically increase count for existing items or create inventory item if new
      for (const item of lineItems) {
        const qty = Number(item.quantity) || 1;
        const unitCost = Number(item.unitPrice) || 0;

        if (item.inventoryItemId) {
          // Existing inventory item -> automatically increase stock count
          const existingItem = await prisma.inventoryItem.findFirst({
            where: { id: item.inventoryItemId, tenantId },
          });

          if (existingItem) {
            await prisma.inventoryItem.update({
              where: { id: existingItem.id },
              data: {
                currentStock: { increment: qty },
                ...(unitCost > 0 ? { unitCost } : {}),
              },
            });

            await prisma.stockMovement.create({
              data: {
                tenantId,
                inventoryItemId: existingItem.id,
                locationId: po.locationId || existingItem.locationId || null,
                type: "IN",
                quantity: qty,
                referenceNo: po.orderNumber || po.id,
                notes: `Procurement PO received: ${po.orderNumber} (Vendor: ${po.supplier})`,
              },
            });
          }
        } else {
          // Item not currently in inventory -> automatically create inventory item & record initial intake
          const rawType = (item.category || po.category || "PHARMACEUTICALS").toUpperCase();
          const typeMapping: Record<string, string> = {
            PHARMACEUTICALS: "MEDICINE",
            MEDICINE: "MEDICINE",
            CONSUMABLES: "CONSUMABLE",
            CONSUMABLE: "CONSUMABLE",
            SURGICAL: "CONSUMABLE",
            LABORATORY: "CONSUMABLE",
            EQUIPMENT: "EQUIPMENT",
            ASSET: "ASSET",
            SPARE_PART: "SPARE_PART",
            OTHER: "OTHER",
          };
          const mappedType = (typeMapping[rawType] || "MEDICINE") as any;
          const typePrefix = mappedType.slice(0, 3).toUpperCase();
          const nameSlug = (item.description || "ITEM")
            .toUpperCase()
            .replace(/[^A-Z0-9\s]/g, "")
            .trim()
            .split(/\s+/)
            .map((w: string) => w.slice(0, 4))
            .slice(0, 2)
            .join("-");
          const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
          const code = `${typePrefix}-${nameSlug}-${suffix}`;

          const createdItem = await prisma.inventoryItem.create({
            data: {
              tenantId,
              code,
              name: item.description,
              type: mappedType,
              unitOfMeasure: item.unitOfMeasure || "PACK",
              unitCost,
              currentStock: qty,
              reorderLevel: 10,
              isActive: true,
              locationId: po.locationId ?? null,
            },
          });

          item.inventoryItemId = createdItem.id;

          await prisma.stockMovement.create({
            data: {
              tenantId,
              inventoryItemId: createdItem.id,
              locationId: po.locationId ?? null,
              type: "IN",
              quantity: qty,
              referenceNo: po.orderNumber || po.id,
              notes: `Initial stock from procurement PO: ${po.orderNumber} (Vendor: ${po.supplier})`,
            },
          });
        }
      }
    }

    po.status = status as any;
    return po;
  }

  async getAssets(tenantId: string, search?: string, status?: string): Promise<BiomedicalAssetProps[]> {
    const list = tenantAssetsMap.get(tenantId) || [];
    return list.filter((a) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.assetTag.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q) ||
        a.manufacturer.toLowerCase().includes(q) ||
        a.model.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || a.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async registerAsset(tenantId: string, data: Partial<BiomedicalAssetProps>): Promise<BiomedicalAssetProps> {
    const asset: BiomedicalAssetProps = {
      id: `ASSET-${Date.now()}`,
      assetTag: data.assetTag ?? `BIO-${Date.now()}`,
      name: data.name ?? "Biomedical Asset",
      category: data.category ?? "Monitoring",
      department: data.department ?? "General",
      location: data.location ?? "Room 101",
      serialNumber: data.serialNumber ?? `SN-${Date.now()}`,
      manufacturer: data.manufacturer ?? "Manufacturer",
      model: data.model ?? "Model",
      purchaseDate: data.purchaseDate ?? new Date().toISOString().slice(0, 10),
      warrantyExpiry: data.warrantyExpiry ?? new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10),
      status: "OPERATIONAL",
      lastServiceDate: data.lastServiceDate ?? undefined,
      nextServiceDue: data.nextServiceDue ?? undefined,
    };
    const list = tenantAssetsMap.get(tenantId) || [];
    list.unshift(asset);
    tenantAssetsMap.set(tenantId, list);
    return asset;
  }

  async logMaintenance(tenantId: string, id: string, data: { serviceType: string; technician: string; notes?: string | undefined; nextServiceDue?: string | undefined; cost?: number | undefined }): Promise<BiomedicalAssetProps> {
    const list = tenantAssetsMap.get(tenantId) || [];
    const asset = list.find((a) => a.id === id);
    if (asset) {
      asset.lastServiceDate = new Date().toISOString().slice(0, 10);
      if (data.nextServiceDue !== undefined) asset.nextServiceDue = data.nextServiceDue;
      asset.status = "OPERATIONAL";
    }
    return asset || ({ id } as any);
  }

  async updateAssetStatus(tenantId: string, id: string, status: string): Promise<BiomedicalAssetProps> {
    const list = tenantAssetsMap.get(tenantId) || [];
    const asset = list.find((a) => a.id === id);
    if (asset) {
      asset.status = status as any;
    }
    return asset || ({ id, status } as any);
  }

  async getHmoProviders(tenantId: string, search?: string): Promise<HmoProviderProps[]> {
    const list = tenantHmosMap.get(tenantId) || [];
    if (!search) return list;
    const q = search.toLowerCase().trim();
    return list.filter((h) => h.name.toLowerCase().includes(q) || h.code.toLowerCase().includes(q));
  }

  async getInsuranceClaims(tenantId: string, search?: string, status?: string): Promise<InsuranceClaimProps[]> {
    const list = tenantClaimsMap.get(tenantId) || [];
    return list.filter((c) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        c.claimNumber.toLowerCase().includes(q) ||
        c.patientName.toLowerCase().includes(q) ||
        c.providerName.toLowerCase().includes(q) ||
        c.policyNumber.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || c.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async submitClaim(tenantId: string, data: Partial<InsuranceClaimProps>): Promise<InsuranceClaimProps> {
    const claim: InsuranceClaimProps = {
      id: `CLM-${Date.now()}`,
      claimNumber: `CLM-${Date.now()}`,
      providerName: data.providerName ?? "HMO Provider",
      patientName: data.patientName ?? "Patient",
      policyNumber: data.policyNumber ?? "POL-N/A",
      diagnosis: data.diagnosis ?? "Diagnosis",
      amountClaimed: data.amountClaimed ?? 0,
      amountApproved: null,
      currency: data.currency ?? "NGN",
      submissionDate: new Date().toISOString().slice(0, 10),
      status: "PENDING",
      preAuthCode: data.preAuthCode ?? undefined,
    };
    const list = tenantClaimsMap.get(tenantId) || [];
    list.unshift(claim);
    tenantClaimsMap.set(tenantId, list);
    return claim;
  }

  async updateClaimStatus(tenantId: string, id: string, status: string, amountApproved?: number | undefined): Promise<InsuranceClaimProps> {
    const list = tenantClaimsMap.get(tenantId) || [];
    const claim = list.find((c) => c.id === id);
    if (claim) {
      claim.status = status as any;
      if (amountApproved !== undefined) claim.amountApproved = amountApproved;
    }
    return claim || ({ id, status } as any);
  }

  async getPayrollSummary(tenantId: string, cycleMonth?: string | undefined, cycleYear?: string | undefined): Promise<PayrollSummaryProps> {
    const currentCycle = cycleMonth && cycleYear ? `${cycleMonth} ${cycleYear}` : "November 2026";

    let activeMembers: any[] = [];
    try {
      activeMembers = await db().membership.findMany({
        where: {
          tenantId,
          status: "ACTIVE",
        },
        include: {
          user: true,
          roles: {
            include: {
              role: true,
            },
          },
        },
      });
    } catch {
      activeMembers = [];
    }

    if (activeMembers.length > 0) {
      const staffEntries = activeMembers.map((m, idx) => {
        const staffName = `${m.user?.firstName || ""} ${m.user?.lastName || ""}`.trim() || "Staff Member";
        const role = m.roles?.[0]?.role?.name || (Array.isArray(m.lastKnownRoles) ? m.lastKnownRoles[0] : null) || "Clinical Staff";
        const basicSalary = 750000 + (idx % 6) * 50000;
        const allowances = 120000;
        const taxPensionDeductions = Math.round((basicSalary + allowances) * 0.12);
        const netSalary = basicSalary + allowances - taxPensionDeductions;

        return {
          id: m.id,
          staffName,
          role: String(role),
          basicSalary,
          allowances,
          taxPensionDeductions,
          netSalary,
          status: "PROCESSED",
        };
      });

      const totalGrossPay = staffEntries.reduce((acc, s) => acc + s.basicSalary + s.allowances, 0);
      const totalDeductions = staffEntries.reduce((acc, s) => acc + s.taxPensionDeductions, 0);
      const totalNetPay = staffEntries.reduce((acc, s) => acc + s.netSalary, 0);

      return {
        currentCycle,
        totalStaff: staffEntries.length,
        totalGrossPay,
        totalDeductions,
        totalNetPay,
        currency: "NGN",
        status: "PROCESSED",
        staffEntries,
      };
    }

    return {
      currentCycle,
      totalStaff: 0,
      totalGrossPay: 0,
      totalDeductions: 0,
      totalNetPay: 0,
      currency: "NGN",
      status: "PENDING",
      staffEntries: [],
    };
  }

  async runPayroll(tenantId: string, cycleMonth: string, cycleYear: string): Promise<PayrollSummaryProps> {
    const summary = await this.getPayrollSummary(tenantId, cycleMonth, cycleYear);
    summary.status = "PAID";
    summary.staffEntries = summary.staffEntries.map((e) => ({ ...e, status: "PAID" }));
    return summary;
  }

  async getStaffProfiles(tenantId: string, search?: string): Promise<StaffProfileProps[]> {
    const profiles: StaffProfileProps[] = [];
    try {
      const memberships = await db().membership.findMany({
        where: { tenantId, deletedAt: null },
        include: {
          user: true,
          roles: { include: { role: true } },
        },
      });

      for (const m of memberships) {
        const fullName = `${m.user?.firstName || ""} ${m.user?.lastName || ""}`.trim() || "Staff Member";
        const role = m.roles?.[0]?.role?.name || (Array.isArray(m.lastKnownRoles) ? m.lastKnownRoles[0] : null) || "Staff";
        profiles.push({
          id: m.id,
          fullName,
          email: m.user?.email || "staff@vitalcore.health",
          phone: m.user?.phone || "+234 800 000 0000",
          role: String(role),
          department: "General Clinical",
          licenseNumber: `LIC-${m.id.slice(0, 6).toUpperCase()}`,
          status: m.status === "ACTIVE" ? "ACTIVE" : "SUSPENDED",
          employmentDate: m.createdAt.toISOString().slice(0, 10),
        });
      }
    } catch {
      // fallback
    }

    const localList = tenantStaffMap.get(tenantId) || [];
    for (const item of localList) {
      if (!profiles.some((p) => p.id === item.id)) {
        profiles.unshift(item);
      }
    }

    if (!search) return profiles;
    const q = search.toLowerCase().trim();
    return profiles.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
    );
  }

  async createStaffProfile(tenantId: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps> {
    const staff: StaffProfileProps = {
      id: `STF-${Date.now()}`,
      fullName: data.fullName ?? "Staff Member",
      email: data.email ?? "staff@vitalcore.health",
      phone: data.phone ?? "+234 800 000 0000",
      role: data.role ?? "Clinical Staff",
      department: data.department ?? "General",
      licenseNumber: data.licenseNumber ?? `LIC-${Date.now()}`,
      status: "ACTIVE",
      specialization: data.specialization ?? undefined,
      employmentDate: data.employmentDate ?? new Date().toISOString().slice(0, 10),
    };
    const list = tenantStaffMap.get(tenantId) || [];
    list.unshift(staff);
    tenantStaffMap.set(tenantId, list);
    return staff;
  }

  async updateStaffProfile(tenantId: string, id: string, data: Partial<StaffProfileProps>): Promise<StaffProfileProps> {
    const list = tenantStaffMap.get(tenantId) || [];
    const s = list.find((item) => item.id === id);
    if (s) {
      Object.assign(s, data);
    }
    return s || ({ id } as any);
  }

  async getStaffShifts(tenantId: string, search?: string, status?: string): Promise<StaffShiftProps[]> {
    const list = tenantShiftsMap.get(tenantId) || [];
    return list.filter((s) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        s.staffName.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.wardOrLocation.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || s.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async scheduleShift(tenantId: string, data: Partial<StaffShiftProps>): Promise<StaffShiftProps> {
    const shift: StaffShiftProps = {
      id: `SFT-${Date.now()}`,
      staffName: data.staffName ?? "Staff Member",
      role: data.role ?? "Nurse",
      department: data.department ?? "Inpatient",
      shiftType: data.shiftType ?? "MORNING",
      shiftDate: data.shiftDate ?? new Date().toISOString().slice(0, 10),
      startTime: data.startTime ?? "07:00",
      endTime: data.endTime ?? "15:00",
      wardOrLocation: data.wardOrLocation ?? "General Ward",
      status: "SCHEDULED",
    };
    const list = tenantShiftsMap.get(tenantId) || [];
    list.unshift(shift);
    tenantShiftsMap.set(tenantId, list);
    return shift;
  }

  async deleteShift(tenantId: string, id: string): Promise<boolean> {
    const list = tenantShiftsMap.get(tenantId) || [];
    const index = list.findIndex((s) => s.id === id);
    if (index !== -1) {
      list.splice(index, 1);
      tenantShiftsMap.set(tenantId, list);
    }
    return true;
  }

  async getTodayAttendance(tenantId: string, search?: string): Promise<AttendanceRecordProps[]> {
    const list = tenantAttendanceMap.get(tenantId) || [];
    if (!search) return list;
    const q = search.toLowerCase().trim();
    return list.filter((a) => a.staffName.toLowerCase().includes(q) || a.role.toLowerCase().includes(q) || a.department.toLowerCase().includes(q));
  }

  async clockIn(tenantId: string, staffName: string): Promise<AttendanceRecordProps> {
    const list = tenantAttendanceMap.get(tenantId) || [];
    const record: AttendanceRecordProps = {
      id: `ATT-${Date.now()}`,
      staffName: staffName || "Staff Member",
      role: "Staff",
      department: "Clinical Services",
      date: new Date().toISOString().slice(0, 10),
      clockInTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "PRESENT",
    };
    list.unshift(record);
    tenantAttendanceMap.set(tenantId, list);
    return record;
  }

  async clockOut(tenantId: string, staffName: string): Promise<AttendanceRecordProps> {
    const list = tenantAttendanceMap.get(tenantId) || [];
    const record = list.find((a) => a.staffName.toLowerCase() === staffName.toLowerCase());
    if (record) {
      record.clockOutTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      return record;
    }
    const newRecord: AttendanceRecordProps = {
      id: `ATT-${Date.now()}`,
      staffName,
      role: "Staff",
      department: "Clinical Services",
      date: new Date().toISOString().slice(0, 10),
      clockOutTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "PRESENT",
    };
    list.unshift(newRecord);
    tenantAttendanceMap.set(tenantId, list);
    return newRecord;
  }

  async getLeaveRequests(tenantId: string, search?: string, status?: string): Promise<LeaveRequestProps[]> {
    const list = tenantLeavesMap.get(tenantId) || [];
    return list.filter((l) => {
      const q = search?.toLowerCase().trim();
      const matchesSearch =
        !q ||
        l.staffName.toLowerCase().includes(q) ||
        l.role.toLowerCase().includes(q) ||
        l.department.toLowerCase().includes(q) ||
        l.reason.toLowerCase().includes(q);
      const matchesStatus = !status || status === "ALL" || l.status === status;
      return matchesSearch && matchesStatus;
    });
  }

  async applyLeave(tenantId: string, data: Partial<LeaveRequestProps>): Promise<LeaveRequestProps> {
    const req: LeaveRequestProps = {
      id: `LEV-${Date.now()}`,
      staffName: data.staffName ?? "Staff",
      role: data.role ?? "Clinical Staff",
      department: data.department ?? "General",
      leaveType: data.leaveType ?? "ANNUAL",
      startDate: data.startDate ?? new Date().toISOString().slice(0, 10),
      endDate: data.endDate ?? new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      daysCount: data.daysCount ?? 7,
      reason: data.reason ?? "Annual leave",
      status: "PENDING",
      appliedAt: new Date().toISOString().slice(0, 10),
    };
    const list = tenantLeavesMap.get(tenantId) || [];
    list.unshift(req);
    tenantLeavesMap.set(tenantId, list);
    return req;
  }

  async updateLeaveStatus(tenantId: string, id: string, status: string): Promise<LeaveRequestProps> {
    const list = tenantLeavesMap.get(tenantId) || [];
    const req = list.find((l) => l.id === id);
    if (req) req.status = status as any;
    return req || ({ id, status } as any);
  }

  async getAuditLogs(tenantId: string, filter?: { action?: string | undefined; entityType?: string | undefined; search?: string | undefined; limit?: number | undefined } | undefined): Promise<AuditLogItemProps[]> {
    try {
      const logs = await db().auditLog.findMany({
        where: {
          tenantId,
          ...(filter?.action ? { action: filter.action as any } : {}),
          ...(filter?.entityType ? { entityType: filter.entityType } : {}),
        },
        include: {
          actorUser: {
            select: { id: true, firstName: true, lastName: true, email: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: filter?.limit || 50,
      });

      const mapped: AuditLogItemProps[] = logs.map((l) => ({
        id: l.id,
        actor: l.actorUser
          ? `${l.actorUser.firstName} ${l.actorUser.lastName}`.trim()
          : "Tenant Admin",
        action: l.action,
        entityType: l.entityType,
        entityId: l.entityId || "N/A",
        details: l.summary || JSON.stringify(l.after || {}),
        ipAddress: l.ipAddress || "127.0.0.1",
        timestamp: l.createdAt.toISOString(),
      }));

      if (!filter?.search) return mapped;
      const q = filter.search.toLowerCase().trim();
      return mapped.filter(
        (l) =>
          l.actor.toLowerCase().includes(q) ||
          l.action.toLowerCase().includes(q) ||
          l.entityType.toLowerCase().includes(q) ||
          l.details.toLowerCase().includes(q)
      );
    } catch {
      return [];
    }
  }

  async getTenantSettings(tenantId: string): Promise<TenantSettingsProps> {
    const prisma = db();
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId },
    });
    if (!tenant) throw new NotFoundError("Tenant not found");

    const rows = await prisma.tenantSetting.findMany({
      where: { tenantId, key: { in: [...TENANT_SETTING_KEYS] } },
    });
    const extras = new Map(rows.map((row) => [row.key, row.value]));
    const currency = tenant.defaultCurrency;
    const requireTriageBeforeDoctor = settingBoolean(
      extras.get("requireTriageBeforeDoctor"),
    );
    const autoGenerateInvoiceOnAdmission = settingBoolean(
      extras.get("autoGenerateInvoiceOnAdmission"),
    );
    const enableLowStockEmailAlerts = settingBoolean(
      extras.get("enableLowStockEmailAlerts"),
    );

    return {
      id: tenant.id,
      facilityName: tenant.name,
      legalName: tenant.legalName ?? "",
      slug: tenant.slug,
      tagline: settingString(extras.get("tagline")),
      email: tenant.email ?? "",
      phone: tenant.phone ?? "",
      website: tenant.website ?? "",
      logoUrl: tenant.logoUrl,
      address: settingString(extras.get("address")),
      currency,
      defaultCurrency: currency,
      taxRatePercent: settingNumber(extras.get("taxRatePercent")),
      timezone: tenant.defaultTimezone || tenant.timezone || "UTC",
      defaultTimezone: tenant.defaultTimezone,
      defaultLocale: tenant.defaultLocale,
      operatingHours: settingString(extras.get("operatingHours")),
      emergencyHotline: settingString(extras.get("emergencyHotline")),
      ...(requireTriageBeforeDoctor !== undefined
        ? { requireTriageBeforeDoctor }
        : {}),
      ...(autoGenerateInvoiceOnAdmission !== undefined
        ? { autoGenerateInvoiceOnAdmission }
        : {}),
      ...(enableLowStockEmailAlerts !== undefined
        ? { enableLowStockEmailAlerts }
        : {}),
    };
  }

  async updateTenantSettings(
    tenantId: string,
    data: Partial<TenantSettingsProps>,
  ): Promise<TenantSettingsProps> {
    const prisma = db();
    const tenantData: Prisma.TenantUpdateInput = {};

    if (data.facilityName !== undefined) tenantData.name = data.facilityName;
    if (data.legalName !== undefined) tenantData.legalName = data.legalName || null;
    if (data.email !== undefined) tenantData.email = data.email || null;
    if (data.phone !== undefined) tenantData.phone = data.phone || null;
    if (data.website !== undefined) tenantData.website = data.website || null;
    if (data.logoUrl !== undefined) tenantData.logoUrl = data.logoUrl || null;

    const currency = data.currency ?? data.defaultCurrency;
    if (currency !== undefined) {
      if (!isCurrency(currency)) throw new BadRequestError("Invalid currency");
      tenantData.defaultCurrency = currency;
    }

    const timezone = data.timezone ?? data.defaultTimezone;
    if (timezone !== undefined) {
      tenantData.defaultTimezone = timezone;
      tenantData.timezone = timezone;
    }
    if (data.defaultLocale !== undefined) tenantData.defaultLocale = data.defaultLocale;

    if (Object.keys(tenantData).length > 0) {
      try {
        await prisma.tenant.update({ where: { id: tenantId }, data: tenantData });
      } catch (err) {
        if (
          err &&
          typeof err === "object" &&
          "code" in err &&
          err.code === "P2025"
        ) {
          throw new NotFoundError("Tenant not found");
        }
        throw err;
      }
    }

    const extras: Record<string, Prisma.InputJsonValue> = {};
    if (data.tagline !== undefined) extras.tagline = data.tagline;
    if (data.address !== undefined) extras.address = data.address;
    if (data.taxRatePercent !== undefined) {
      extras.taxRatePercent = Number(data.taxRatePercent) || 0;
    }
    if (data.emergencyHotline !== undefined) extras.emergencyHotline = data.emergencyHotline;
    if (data.operatingHours !== undefined) extras.operatingHours = data.operatingHours;
    if (data.requireTriageBeforeDoctor !== undefined) {
      extras.requireTriageBeforeDoctor = data.requireTriageBeforeDoctor;
    }
    if (data.autoGenerateInvoiceOnAdmission !== undefined) {
      extras.autoGenerateInvoiceOnAdmission = data.autoGenerateInvoiceOnAdmission;
    }
    if (data.enableLowStockEmailAlerts !== undefined) {
      extras.enableLowStockEmailAlerts = data.enableLowStockEmailAlerts;
    }

    await Promise.all(
      Object.entries(extras).map(([key, value]) =>
        prisma.tenantSetting.upsert({
          where: { tenantId_key: { tenantId, key } },
          create: { tenantId, key, value },
          update: { value },
        }),
      ),
    );

    return this.getTenantSettings(tenantId);
  }

  async getPortalUsers(tenantId: string, search?: string): Promise<PatientPortalUserProps[]> {
    const list: PatientPortalUserProps[] = [];
    const local = tenantPortalUsersMap.get(tenantId) || [];
    list.push(...local);

    try {
      const patients = await db().patient.findMany({
        where: { tenantId, deletedAt: null },
        take: 50,
      });

      for (const p of patients) {
        if (!list.some((u) => u.patientName === `${p.firstName} ${p.lastName}` || u.mrn === p.medicalRecordNo)) {
          list.push({
            id: `PTL-${p.id.slice(0, 8)}`,
            patientName: `${p.firstName} ${p.lastName}`,
            email: p.email || "patient@portal.health",
            mrn: p.medicalRecordNo || "MRN-N/A",
            phone: p.phone || "+234 800 000 0000",
            portalAccess: "ACTIVE",
            twoFactorEnabled: false,
          });
        }
      }
    } catch {
      // fallback
    }

    if (!search) return list;
    const q = search.toLowerCase().trim();
    return list.filter(
      (u) =>
        u.patientName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.mrn.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q)
    );
  }

  async invitePatient(tenantId: string, patientId: string, email: string): Promise<PatientPortalUserProps> {
    const user: PatientPortalUserProps = {
      id: `PTL-${Date.now()}`,
      patientName: patientId || "Patient",
      email,
      mrn: `MRN-${Math.floor(1000 + Math.random() * 9000)}`,
      phone: "+234 800 000 0000",
      portalAccess: "PENDING_INVITE",
      twoFactorEnabled: false,
    };
    const list = tenantPortalUsersMap.get(tenantId) || [];
    list.unshift(user);
    tenantPortalUsersMap.set(tenantId, list);
    return user;
  }

  async togglePortalAccess(tenantId: string, id: string, status: string): Promise<PatientPortalUserProps> {
    const list = tenantPortalUsersMap.get(tenantId) || [];
    const user = list.find((u) => u.id === id);
    if (user) user.portalAccess = status as any;
    return user || ({ id, portalAccess: status } as any);
  }
}
