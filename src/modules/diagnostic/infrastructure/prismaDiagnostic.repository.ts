import { db } from "../../../shared/kernel/prisma";
import {
  IDiagnosticRepository,
  CreateLabCatalogDto,
  CreateLabOrderDto,
  RecordLabResultDto,
  CreateRadiologyCatalogDto,
  CreateRadiologyOrderDto,
  RecordRadiologyReportDto,
  LabWorklistItem,
  RadiologyWorklistItem,
} from "../domain/diagnostic.repository";
import {
  LabTestCatalogEntity,
  RadiologyTestCatalogEntity,
} from "../domain/diagnostic.entity";
import { DiagnosticValidationError } from "../domain/diagnostic.errors";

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
    filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined; search?: string | undefined } | undefined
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

    const items = orders.flatMap((order: any) =>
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

    if (!filter?.search) return items;
    const q = filter.search.toLowerCase().trim();
    return items.filter(
      (item: any) =>
        item.patient.toLowerCase().includes(q) ||
        item.mrn.toLowerCase().includes(q) ||
        item.test.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q)
    );
  }

  async createLabOrder(dto: CreateLabOrderDto): Promise<any> {
    const enc = await db().encounter.findFirst({
      where: { id: dto.encounterId, tenantId: dto.tenantId, deletedAt: null },
      select: { locationId: true },
    });
    if (!enc) {
      throw new DiagnosticValidationError(`Encounter with ID '${dto.encounterId}' does not exist.`);
    }

    let locId = dto.locationId || enc.locationId;
    if (!locId) {
      const loc = await db().location.findFirst({
        where: { tenantId: dto.tenantId, deletedAt: null },
        select: { id: true },
      });
      locId = loc?.id!;
    }
    if (!locId) {
      throw new DiagnosticValidationError("A valid hospital location is required to place a lab order.");
    }

    // Validate that every testCatalogId exists in the database for this tenant
    const existingCatalogs = await db().labTestCatalog.findMany({
      where: {
        id: { in: dto.testCatalogIds },
        tenantId: dto.tenantId,
        deletedAt: null,
      },
      select: { id: true },
    });
    const foundIds = new Set(existingCatalogs.map((c) => c.id));
    const missingIds = dto.testCatalogIds.filter((id) => !foundIds.has(id));
    if (missingIds.length > 0) {
      throw new DiagnosticValidationError(
        `The following lab test catalog ID(s) do not exist in the database: ${missingIds.join(", ")}`
      );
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
          create: dto.testCatalogIds.map((catalogId: string) => ({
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

    const item = await db().labOrderItem.findFirst({
      where: {
        OR: [
          { id: String(dto.itemId), tenantId: dto.tenantId },
          { labOrderId: String(dto.itemId), tenantId: dto.tenantId },
        ],
      },
    });

    if (item) {
      await db().labOrderItem.update({
        where: { id: item.id },
        data: updateData,
      });

      if (item.labOrderId) {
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
    } else {
      await db().labOrderItem.updateMany({
        where: { id: String(dto.itemId), tenantId: dto.tenantId },
        data: updateData,
      });
    }

    return true;
  }

  async updateLabItemStatus(tenantId: string, itemId: string, status: string): Promise<boolean> {
    const item = await db().labOrderItem.findFirst({
      where: {
        OR: [
          { id: String(itemId), tenantId },
          { labOrderId: String(itemId), tenantId },
        ],
      },
    });

    if (item) {
      await db().labOrderItem.update({
        where: { id: item.id },
        data: { status },
      });
      if (item.labOrderId) {
        await db().labOrder.updateMany({
          where: { id: item.labOrderId, tenantId },
          data: { status: status === "COMPLETED" ? "COMPLETED" : "IN_PROGRESS" },
        });
      }
    } else {
      await db().labOrderItem.updateMany({
        where: { id: String(itemId), tenantId },
        data: { status },
      });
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

  async createRadiologyCatalog(dto: CreateRadiologyCatalogDto): Promise<RadiologyTestCatalogEntity> {
    const catalog = await db().radiologyTestCatalog.create({
      data: {
        tenantId: dto.tenantId,
        code: dto.code,
        name: dto.name,
        modality: dto.modality ?? null,
        description: dto.description ?? null,
        price: Number(dto.price) || 0,
      },
    });
    return new RadiologyTestCatalogEntity(catalog as any);
  }

  async getRadiologyWorklist(
    tenantId: string,
    filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined; search?: string | undefined } | undefined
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

    const items = orders.flatMap((order: any) =>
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

    if (!filter?.search) return items;
    const q = filter.search.toLowerCase().trim();
    return items.filter(
      (item: any) =>
        item.patient.toLowerCase().includes(q) ||
        item.mrn.toLowerCase().includes(q) ||
        item.modality.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q)
    );
  }

  async createRadiologyOrder(dto: CreateRadiologyOrderDto): Promise<any> {
    const enc = await db().encounter.findFirst({
      where: { id: dto.encounterId, tenantId: dto.tenantId, deletedAt: null },
      select: { locationId: true },
    });
    if (!enc) {
      throw new DiagnosticValidationError(`Encounter with ID '${dto.encounterId}' does not exist.`);
    }

    let locId = dto.locationId || enc.locationId;
    if (!locId) {
      const loc = await db().location.findFirst({
        where: { tenantId: dto.tenantId, deletedAt: null },
        select: { id: true },
      });
      locId = loc?.id!;
    }
    if (!locId) {
      throw new DiagnosticValidationError("A valid hospital location is required to place a radiology order.");
    }

    // Validate that every testCatalogId exists in the database for this tenant
    const existingCatalogs = await db().radiologyTestCatalog.findMany({
      where: {
        id: { in: dto.testCatalogIds },
        tenantId: dto.tenantId,
        deletedAt: null,
      },
      select: { id: true },
    });
    const foundIds = new Set(existingCatalogs.map((c) => c.id));
    const missingIds = dto.testCatalogIds.filter((id) => !foundIds.has(id));
    if (missingIds.length > 0) {
      throw new DiagnosticValidationError(
        `The following radiology examination catalog ID(s) do not exist in the database: ${missingIds.join(", ")}`
      );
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
          create: dto.testCatalogIds.map((catalogId: string) => ({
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
    const item = await db().radiologyOrderItem.findFirst({
      where: {
        OR: [
          { id: String(dto.itemId), tenantId: dto.tenantId },
          { radiologyOrderId: String(dto.itemId), tenantId: dto.tenantId },
        ],
      },
    });

    const updateData = {
      resultSummary: dto.resultSummary || dto.reportNotes || null,
      reportUrl: dto.reportUrl || null,
      status: "COMPLETED",
      reportedAt: new Date(),
    };

    if (item) {
      await db().radiologyOrderItem.update({
        where: { id: item.id },
        data: updateData,
      });

      if (item.radiologyOrderId) {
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
    } else {
      await db().radiologyOrderItem.updateMany({
        where: { id: String(dto.itemId), tenantId: dto.tenantId },
        data: updateData,
      });
    }

    return true;
  }

  async updateRadiologyItemStatus(tenantId: string, itemId: string, status: string): Promise<boolean> {
    const item = await db().radiologyOrderItem.findFirst({
      where: {
        OR: [
          { id: String(itemId), tenantId },
          { radiologyOrderId: String(itemId), tenantId },
        ],
      },
    });

    if (item) {
      await db().radiologyOrderItem.update({
        where: { id: item.id },
        data: { status },
      });
      if (item.radiologyOrderId) {
        await db().radiologyOrder.updateMany({
          where: { id: item.radiologyOrderId, tenantId },
          data: { status: status === "COMPLETED" ? "COMPLETED" : "IN_PROGRESS" },
        });
      }
    } else {
      await db().radiologyOrderItem.updateMany({
        where: { id: String(itemId), tenantId },
        data: { status },
      });
    }

    return true;
  }
}
