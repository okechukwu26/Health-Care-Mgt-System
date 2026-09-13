import { db } from "../../../shared/kernel/prisma";
import {
  IDiagnosticRepository,
  CreateLabCatalogDto,
  CreateLabOrderDto,
  RecordLabResultDto,
  CreateRadiologyOrderDto,
  RecordRadiologyReportDto,
  LabWorklistItem,
  RadiologyWorklistItem,
} from "../domain/diagnostic.repository";
import {
  LabTestCatalogEntity,
  RadiologyTestCatalogEntity,
} from "../domain/diagnostic.entity";

export class PrismaDiagnosticRepository implements IDiagnosticRepository {
  async getLabCatalogs(tenantId: string): Promise<LabTestCatalogEntity[]> {
    const catalogs = await db().labTestCatalog.findMany({
      where: { tenantId, deletedAt: null },
      orderBy: { name: "asc" },
    });
    return catalogs.map((c) => new LabTestCatalogEntity(c as any));
  }

  async createLabCatalog(dto: CreateLabCatalogDto): Promise<LabTestCatalogEntity> {
    const catalog = await db().labTestCatalog.create({
      data: {
        tenantId: dto.tenantId,
        code: dto.code,
        name: dto.name,
        category: dto.category ?? null,
        description: dto.specimenType ?? null,
        price: Number(dto.price) || 0,
      },
    });
    return new LabTestCatalogEntity(catalog as any);
  }

  async getLabWorklist(
    tenantId: string,
    filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined } | undefined
  ): Promise<LabWorklistItem[]> {
    const where: any = { tenantId, deletedAt: null };
    if (filter?.status) where.status = String(filter.status);
    if (filter?.encounterId) where.encounterId = String(filter.encounterId);
    if (filter?.patientId) where.encounter = { patientId: String(filter.patientId) };

    const orders = await db().labOrder.findMany({
      where,
      include: {
        encounter: {
          include: {
            patient: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                medicalRecordNo: true,
                gender: true,
                dateOfBirth: true,
              },
            },
          },
        },
        orderedBy: {
          select: { id: true, firstName: true, lastName: true },
        },
        location: { select: { id: true, name: true } },
        items: {
          include: {
            labTestCatalog: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return orders.flatMap((order: any) =>
      order.items.map((item: any) => {
        const docFirst = order.orderedBy?.firstName || "";
        const docLast = order.orderedBy?.lastName || "";
        const docName = docFirst || docLast ? `Dr. ${docFirst} ${docLast}`.trim() : "Attending Clinician";
        return {
          id: item.id,
          orderId: order.id,
          patient: `${order.encounter?.patient?.firstName ?? ""} ${order.encounter?.patient?.lastName ?? ""}`.trim() || "Unknown Patient",
          patientId: order.encounter?.patient?.id,
          mrn: order.encounter?.patient?.medicalRecordNo ?? "N/A",
          test: item.labTestCatalog?.name ?? "Lab Test",
          testCode: item.labTestCatalog?.code ?? "",
          doctor: docName,
          specimen: item.labTestCatalog?.description ?? "Blood Sample",
          ordered: order.createdAt ? new Date(order.createdAt).toLocaleString() : new Date().toLocaleString(),
          status: item.status,
          result: item.result,
          resultValue: item.resultValue,
          unit: item.unit,
          referenceRange: item.referenceRange,
          reportedAt: item.reportedAt,
        };
      })
    );
  }

  async createLabOrder(dto: CreateLabOrderDto): Promise<any> {
    let locId = dto.locationId;
    if (!locId) {
      const enc = await db().encounter.findFirst({
        where: { id: dto.encounterId },
        select: { locationId: true },
      });
      locId = enc?.locationId || "default";
    }

    return db().labOrder.create({
      data: {
        tenantId: dto.tenantId,
        encounterId: dto.encounterId,
        locationId: locId,
        orderedById: dto.orderedById || null,
        notes: dto.notes ?? null,
        status: "ORDERED",
        items: {
          create: (dto.testCatalogIds || []).map((catalogId: string) => ({
            tenantId: dto.tenantId,
            labTestCatalogId: catalogId,
            status: "PENDING",
          })),
        },
      },
      include: {
        items: { include: { labTestCatalog: true } },
      },
    });
  }

  async recordLabResult(dto: RecordLabResultDto): Promise<boolean> {
    const updateData: any = {
      result: dto.result || dto.clinicalNotes || null,
      unit: dto.unit || null,
      referenceRange: dto.referenceRange || null,
      status: "COMPLETED",
      reportedAt: new Date(),
    };
    if (dto.resultValue !== undefined) {
      updateData.resultValue = String(dto.resultValue);
    }

    await db().labOrderItem.updateMany({
      where: { id: String(dto.itemId), tenantId: dto.tenantId },
      data: updateData,
    });

    const item = await db().labOrderItem.findFirst({ where: { id: String(dto.itemId) } });
    if (item?.labOrderId) {
      const pendingItems = await db().labOrderItem.count({
        where: { labOrderId: item.labOrderId, status: { not: "COMPLETED" } },
      });
      if (pendingItems === 0) {
        await db().labOrder.updateMany({
          where: { id: item.labOrderId, tenantId: dto.tenantId },
          data: { status: "COMPLETED" },
        });
      }
    }

    return true;
  }

  async getRadiologyCatalogs(tenantId: string): Promise<RadiologyTestCatalogEntity[]> {
    const catalogs = await db().radiologyTestCatalog.findMany({
      where: { tenantId, deletedAt: null },
      orderBy: { name: "asc" },
    });
    return catalogs.map((c) => new RadiologyTestCatalogEntity(c as any));
  }

  async getRadiologyWorklist(
    tenantId: string,
    filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined } | undefined
  ): Promise<RadiologyWorklistItem[]> {
    const where: any = { tenantId, deletedAt: null };
    if (filter?.status) where.status = String(filter.status);
    if (filter?.encounterId) where.encounterId = String(filter.encounterId);
    if (filter?.patientId) where.encounter = { patientId: String(filter.patientId) };

    const orders = await db().radiologyOrder.findMany({
      where,
      include: {
        encounter: {
          include: {
            patient: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                medicalRecordNo: true,
                gender: true,
                dateOfBirth: true,
              },
            },
          },
        },
        orderedBy: {
          select: { id: true, firstName: true, lastName: true },
        },
        location: { select: { id: true, name: true } },
        items: {
          include: {
            radiologyTestCatalog: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return orders.flatMap((order: any) =>
      order.items.map((item: any) => {
        const docFirst = order.orderedBy?.firstName || "";
        const docLast = order.orderedBy?.lastName || "";
        const docName = docFirst || docLast ? `Dr. ${docFirst} ${docLast}`.trim() : "Attending Clinician";
        return {
          id: item.id,
          orderId: order.id,
          patient: `${order.encounter?.patient?.firstName ?? ""} ${order.encounter?.patient?.lastName ?? ""}`.trim() || "Unknown Patient",
          patientId: order.encounter?.patient?.id,
          mrn: order.encounter?.patient?.medicalRecordNo ?? "N/A",
          modality: item.radiologyTestCatalog?.name ?? "Radiology Examination",
          doctor: docName,
          indication: order.notes ?? item.radiologyTestCatalog?.modality ?? "Diagnostic Imaging",
          status: item.status === "COMPLETED" ? "COMPLETED" : "PENDING_IMAGING",
          resultSummary: item.resultSummary,
          reportUrl: item.reportUrl,
          reportedAt: item.reportedAt,
          ordered: order.createdAt ? new Date(order.createdAt).toLocaleString() : new Date().toLocaleString(),
        };
      })
    );
  }

  async createRadiologyOrder(dto: CreateRadiologyOrderDto): Promise<any> {
    let locId = dto.locationId;
    if (!locId) {
      const enc = await db().encounter.findFirst({
        where: { id: dto.encounterId },
        select: { locationId: true },
      });
      locId = enc?.locationId || "default";
    }

    return db().radiologyOrder.create({
      data: {
        tenantId: dto.tenantId,
        encounterId: dto.encounterId,
        locationId: locId,
        orderedById: dto.orderedById || null,
        notes: dto.notes ?? null,
        status: "ORDERED",
        items: {
          create: (dto.testCatalogIds || []).map((catalogId: string) => ({
            tenantId: dto.tenantId,
            radiologyTestCatalogId: catalogId,
            status: "PENDING",
          })),
        },
      },
      include: {
        items: { include: { radiologyTestCatalog: true } },
      },
    });
  }

  async recordRadiologyReport(dto: RecordRadiologyReportDto): Promise<boolean> {
    await db().radiologyOrderItem.updateMany({
      where: { id: String(dto.itemId), tenantId: dto.tenantId },
      data: {
        resultSummary: dto.resultSummary || dto.reportNotes || null,
        reportUrl: dto.reportUrl || null,
        status: "COMPLETED",
        reportedAt: new Date(),
      },
    });

    const item = await db().radiologyOrderItem.findFirst({ where: { id: String(dto.itemId) } });
    if (item?.radiologyOrderId) {
      const pendingItems = await db().radiologyOrderItem.count({
        where: { radiologyOrderId: item.radiologyOrderId, status: { not: "COMPLETED" } },
      });
      if (pendingItems === 0) {
        await db().radiologyOrder.updateMany({
          where: { id: item.radiologyOrderId, tenantId: dto.tenantId },
          data: { status: "COMPLETED" },
        });
      }
    }

    return true;
  }
}
