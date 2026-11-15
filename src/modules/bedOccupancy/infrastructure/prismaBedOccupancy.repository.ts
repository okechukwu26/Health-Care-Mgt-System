import { db } from "../../../shared/kernel/prisma";
import { BedStatus, BedOccupancyStatus } from "../../../generated/prisma/enums";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  BedOccupancy,
  BedOccupancyProps,
} from "../domain/bedOccupancy.entity";
import {
  IBedOccupancyRepository,
  BedOccupancyFilters,
  BedOccupancyStatsResult,
} from "../domain/bedOccupancy.repository";

export class PrismaBedOccupancyRepository implements IBedOccupancyRepository {
  private toDomain(row: any): BedOccupancy {
    return BedOccupancy.reconstitute({
      id: row.id,
      tenantId: row.tenantId,
      bedId: row.bedId,
      patientId: row.patientId,
      admissionId: row.admissionId ?? null,
      encounterId: row.encounterId ?? null,
      checkedInById: row.checkedInById ?? null,
      checkedOutById: row.checkedOutById ?? null,
      checkInAt: row.checkInAt,
      expectedCheckOutAt: row.expectedCheckOutAt ?? null,
      checkOutAt: row.checkOutAt ?? null,
      status: row.status,
      notes: row.notes ?? null,
      transferReason: row.transferReason ?? null,
      dischargeNote: row.dischargeNote ?? null,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt ?? null,
      bed: row.bed ?? null,
      patient: row.patient ?? null,
      checkedInBy: row.checkedInBy ?? null,
      checkedOutBy: row.checkedOutBy ?? null,
    });
  }

  private defaultIncludes() {
    return {
      bed: {
        include: {
          ward: {
            include: {
              location: {
                select: { id: true, name: true },
              },
            },
          },
          room: {
            include: {
              ward: {
                include: {
                  location: {
                    select: { id: true, name: true },
                  },
                },
              },
            },
          },
        },
      },
      patient: {
        select: {
          id: true,
          medicalRecordNo: true,
          firstName: true,
          lastName: true,
          otherNames: true,
          gender: true,
          dateOfBirth: true,
          phone: true,
        },
      },
      checkedInBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      checkedOutBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    };
  }

  async save(occupancy: BedOccupancy): Promise<BedOccupancy> {
    const props = occupancy.toProps();
    const prisma = db();

    const row = await prisma.bedOccupancy.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        bedId: props.bedId,
        patientId: props.patientId,
        admissionId: props.admissionId,
        encounterId: props.encounterId,
        checkedInById: props.checkedInById,
        checkedOutById: props.checkedOutById,
        checkInAt: props.checkInAt,
        expectedCheckOutAt: props.expectedCheckOutAt,
        checkOutAt: props.checkOutAt,
        status: props.status,
        notes: props.notes,
        transferReason: props.transferReason,
        dischargeNote: props.dischargeNote,
      },
      update: {
        checkedOutById: props.checkedOutById,
        expectedCheckOutAt: props.expectedCheckOutAt,
        checkOutAt: props.checkOutAt,
        status: props.status,
        notes: props.notes,
        transferReason: props.transferReason,
        dischargeNote: props.dischargeNote,
        deletedAt: props.deletedAt,
        updatedAt: props.updatedAt,
      },
      include: this.defaultIncludes(),
    });

    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<BedOccupancy | null> {
    const prisma = db();
    const row = await prisma.bedOccupancy.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findActiveByBedId(
    bedId: string,
    tenantId: string,
  ): Promise<BedOccupancy | null> {
    const prisma = db();
    const row = await prisma.bedOccupancy.findFirst({
      where: {
        bedId,
        tenantId,
        status: "OCCUPIED",
        checkOutAt: null,
        deletedAt: null,
      },
      include: this.defaultIncludes(),
      orderBy: { checkInAt: "desc" },
    });
    return row ? this.toDomain(row) : null;
  }

  async findActiveByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<BedOccupancy | null> {
    const prisma = db();
    const row = await prisma.bedOccupancy.findFirst({
      where: {
        patientId,
        tenantId,
        status: "OCCUPIED",
        checkOutAt: null,
        deletedAt: null,
      },
      include: this.defaultIncludes(),
      orderBy: { checkInAt: "desc" },
    });
    return row ? this.toDomain(row) : null;
  }

  async findHistoryByBedId(
    tenantId: string,
    bedId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<BedOccupancyProps>> {
    const paginated = await paginate<any>("bedOccupancy", {
      where: {
        tenantId,
        bedId,
        deletedAt: null,
      },
      include: this.defaultIncludes(),
      orderBy: { checkInAt: "desc" },
      page,
      limit,
    });

    return {
      ...paginated,
      result: paginated.result.map((r) => this.toDomain(r).toProps()),
    };
  }

  async findHistoryByPatientId(
    tenantId: string,
    patientId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<BedOccupancyProps>> {
    const paginated = await paginate<any>("bedOccupancy", {
      where: {
        tenantId,
        patientId,
        deletedAt: null,
      },
      include: this.defaultIncludes(),
      orderBy: { checkInAt: "desc" },
      page,
      limit,
    });

    return {
      ...paginated,
      result: paginated.result.map((r) => this.toDomain(r).toProps()),
    };
  }

  async findAllOccupancies(
    tenantId: string,
    filters: BedOccupancyFilters,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<BedOccupancyProps>> {
    const where: any = {
      tenantId,
      deletedAt: null,
    };

    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.bedId) {
      where.bedId = filters.bedId;
    }
    if (filters.patientId) {
      where.patientId = filters.patientId;
    }
    if (filters.wardId) {
      where.bed = {
        ...where.bed,
        wardId: filters.wardId,
      };
    }
    if (filters.roomId) {
      where.bed = {
        ...where.bed,
        roomId: filters.roomId,
      };
    }
    if (filters.locationId) {
      where.bed = {
        ...where.bed,
        ward: { locationId: filters.locationId },
      };
    }
    if (filters.startDate || filters.endDate) {
      where.checkInAt = {};
      if (filters.startDate) {
        where.checkInAt.gte = filters.startDate;
      }
      if (filters.endDate) {
        where.checkInAt.lte = filters.endDate;
      }
    }
    if (filters.search) {
      where.OR = [
        {
          patient: {
            OR: [
              { firstName: { contains: filters.search } },
              { lastName: { contains: filters.search } },
              { medicalRecordNo: { contains: filters.search } },
              { phone: { contains: filters.search } },
            ],
          },
        },
        {
          bed: {
            OR: [
              { code: { contains: filters.search } },
              { name: { contains: filters.search } },
            ],
          },
        },
      ];
    }

    const paginated = await paginate<any>("bedOccupancy", {
      where,
      include: this.defaultIncludes(),
      orderBy: { checkInAt: "desc" },
      page,
      limit,
    });

    return {
      ...paginated,
      result: paginated.result.map((r) => this.toDomain(r).toProps()),
    };
  }

  async findBedById(bedId: string, tenantId: string): Promise<any | null> {
    const prisma = db();
    return await prisma.bed.findFirst({
      where: { id: bedId, tenantId, deletedAt: null },
      include: {
        ward: {
          include: {
            location: {
              select: { id: true, name: true },
            },
          },
        },
        room: {
          include: {
            ward: {
              include: {
                location: {
                  select: { id: true, name: true },
                },
              },
            },
          },
        },
      },
    });
  }

  async findAvailableBeds(
    tenantId: string,
    query?: {
      wardId?: string;
      roomId?: string;
      locationId?: string;
      bedType?: string;
      search?: string;
    },
  ): Promise<any[]> {
    const prisma = db();
    const where: any = {
      tenantId,
      status: "AVAILABLE",
      deletedAt: null,
      ward: { deletedAt: null },
    };

    if (query?.roomId) {
      where.roomId = query.roomId;
    }
    if (query?.wardId) {
      where.wardId = query.wardId;
    }
    if (query?.locationId) {
      where.ward.locationId = query.locationId;
    }
    if (query?.bedType) {
      where.bedType = query.bedType;
    }
    if (query?.search) {
      where.OR = [
        { code: { contains: query.search } },
        { name: { contains: query.search } },
      ];
    }

    return await prisma.bed.findMany({
      where,
      include: {
        ward: {
          include: {
            location: {
              select: { id: true, name: true },
            },
          },
        },
        room: {
          include: {
            ward: {
              include: {
                location: {
                  select: { id: true, name: true },
                },
              },
            },
          },
        },
      },
      orderBy: [{ ward: { name: "asc" } }, { room: { code: "asc" } }, { code: "asc" }],
    });
  }

  async updateBedStatus(
    bedId: string,
    tenantId: string,
    status: BedStatus,
  ): Promise<void> {
    const prisma = db();
    await prisma.bed.update({
      where: { id: bedId, tenantId },
      data: { status },
    });
  }

  async executeCheckIn(
    occupancy: BedOccupancy,
    bedId: string,
    tenantId: string,
  ): Promise<BedOccupancy> {
    const props = occupancy.toProps();
    const prisma = db();

    const [createdRow] = await prisma.$transaction([
      prisma.bedOccupancy.create({
        data: {
          id: props.id,
          tenantId: props.tenantId,
          bedId: props.bedId,
          patientId: props.patientId,
          admissionId: props.admissionId,
          encounterId: props.encounterId,
          checkedInById: props.checkedInById,
          checkInAt: props.checkInAt,
          expectedCheckOutAt: props.expectedCheckOutAt,
          status: "OCCUPIED",
          notes: props.notes,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bed.update({
        where: { id: bedId, tenantId },
        data: { status: "OCCUPIED" },
      }),
    ]);

    return this.toDomain(createdRow);
  }

  async executeCheckOut(
    occupancy: BedOccupancy,
    bedId: string,
    tenantId: string,
    nextBedStatus: BedStatus = "AVAILABLE",
  ): Promise<BedOccupancy> {
    const props = occupancy.toProps();
    const prisma = db();
    const checkOutAt = props.checkOutAt ?? new Date();

    const txOps: any[] = [
      prisma.bedOccupancy.update({
        where: { id: props.id },
        data: {
          status: "CHECKED_OUT",
          checkOutAt,
          checkedOutById: props.checkedOutById,
          dischargeNote: props.dischargeNote,
          updatedAt: props.updatedAt,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bed.update({
        where: { id: bedId, tenantId },
        data: { status: nextBedStatus },
      }),
    ];

    if (props.admissionId) {
      txOps.push(
        prisma.admission.updateMany({
          where: { id: props.admissionId, tenantId },
          data: {
            status: "DISCHARGED",
            dischargedAt: checkOutAt,
            dischargedById: props.checkedOutById,
            dischargeSummary: props.dischargeNote,
          },
        }),
      );
    } else {
      txOps.push(
        prisma.admission.updateMany({
          where: {
            patientId: props.patientId,
            bedId,
            tenantId,
            status: "ADMITTED",
          },
          data: {
            status: "DISCHARGED",
            dischargedAt: checkOutAt,
            dischargedById: props.checkedOutById,
            dischargeSummary: props.dischargeNote,
          },
        }),
      );
    }

    const [updatedRow] = await prisma.$transaction(txOps);

    return this.toDomain(updatedRow);
  }

  async executeBedTransfer(params: {
    currentOccupancy: BedOccupancy;
    newOccupancy: BedOccupancy;
    fromBedId: string;
    toBedId: string;
    tenantId: string;
    fromBedNextStatus?: BedStatus;
  }): Promise<{
    previousOccupancy: BedOccupancy;
    newOccupancy: BedOccupancy;
  }> {
    const currentProps = params.currentOccupancy.toProps();
    const newProps = params.newOccupancy.toProps();
    const prisma = db();
    const fromBedStatus = params.fromBedNextStatus ?? "AVAILABLE";

    const txOps: any[] = [
      prisma.bedOccupancy.update({
        where: { id: currentProps.id },
        data: {
          status: "TRANSFERRED",
          checkOutAt: currentProps.checkOutAt ?? new Date(),
          checkedOutById: currentProps.checkedOutById,
          transferReason: currentProps.transferReason,
          updatedAt: currentProps.updatedAt,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bedOccupancy.create({
        data: {
          id: newProps.id,
          tenantId: newProps.tenantId,
          bedId: newProps.bedId,
          patientId: newProps.patientId,
          admissionId: newProps.admissionId,
          encounterId: newProps.encounterId,
          checkedInById: newProps.checkedInById,
          checkInAt: newProps.checkInAt,
          status: "OCCUPIED",
          notes: newProps.notes,
        },
        include: this.defaultIncludes(),
      }),
      prisma.bed.update({
        where: { id: params.fromBedId, tenantId: params.tenantId },
        data: { status: fromBedStatus },
      }),
      prisma.bed.update({
        where: { id: params.toBedId, tenantId: params.tenantId },
        data: { status: "OCCUPIED" },
      }),
    ];

    if (currentProps.admissionId) {
      txOps.push(
        prisma.admission.updateMany({
          where: { id: currentProps.admissionId, tenantId: params.tenantId },
          data: {
            bedId: params.toBedId,
          },
        }),
      );
    } else {
      txOps.push(
        prisma.admission.updateMany({
          where: {
            patientId: currentProps.patientId,
            bedId: params.fromBedId,
            tenantId: params.tenantId,
            status: "ADMITTED",
          },
          data: {
            bedId: params.toBedId,
          },
        }),
      );
    }

    const [updatedPrev, createdNew] = await prisma.$transaction(txOps);

    return {
      previousOccupancy: this.toDomain(updatedPrev),
      newOccupancy: this.toDomain(createdNew),
    };
  }

  async getBedOccupancyStats(
    tenantId: string,
    query?: { locationId?: string; wardId?: string },
  ): Promise<BedOccupancyStatsResult> {
    const prisma = db();

    const bedWhere: any = {
      tenantId,
      deletedAt: null,
      ward: { deletedAt: null },
    };

    if (query?.wardId) {
      bedWhere.wardId = query.wardId;
    }
    if (query?.locationId) {
      bedWhere.ward.locationId = query.locationId;
    }

    const [beds, wards] = await Promise.all([
      prisma.bed.findMany({
        where: bedWhere,
        select: {
          id: true,
          status: true,
          wardId: true,
          roomId: true,
          ward: {
            select: {
              id: true,
              name: true,
              code: true,
            },
          },
          room: {
            select: {
              id: true,
              code: true,
              wardId: true,
              ward: {
                select: {
                  id: true,
                  name: true,
                  code: true,
                },
              },
            },
          },
        },
      }),
      prisma.ward.findMany({
        where: {
          tenantId,
          deletedAt: null,
          ...(query?.wardId && { id: query.wardId }),
          ...(query?.locationId && { locationId: query.locationId }),
        },
        select: {
          id: true,
          name: true,
          code: true,
          capacity: true,
        },
      }),
    ]);

    const totalBeds = beds.length;
    let occupiedBeds = 0;
    let availableBeds = 0;
    let maintenanceBeds = 0;
    let reservedBeds = 0;

    const wardStatsMap = new Map<
      string,
      {
        wardId: string;
        wardName: string;
        wardCode: string;
        totalBeds: number;
        occupiedBeds: number;
        availableBeds: number;
      }
    >();

    // Initialise ward stats
    for (const w of wards) {
      wardStatsMap.set(w.id, {
        wardId: w.id,
        wardName: w.name,
        wardCode: w.code,
        totalBeds: 0,
        occupiedBeds: 0,
        availableBeds: 0,
      });
    }

    const roomStatsMap = new Map<
      string,
      {
        roomId: string;
        roomCode: string;
        wardName: string;
        totalBeds: number;
        occupiedBeds: number;
        availableBeds: number;
      }
    >();

    for (const bed of beds) {
      if (bed.status === "OCCUPIED") occupiedBeds++;
      else if (bed.status === "AVAILABLE") availableBeds++;
      else if (bed.status === "MAINTENANCE") maintenanceBeds++;
      else if (bed.status === "RESERVED") reservedBeds++;

      const wardId = bed.wardId;
      const wardName = bed.ward?.name ?? "Unknown Ward";
      const wardCode = bed.ward?.code ?? "UNK";

      if (wardId) {
        let ws = wardStatsMap.get(wardId);
        if (!ws) {
          ws = {
            wardId,
            wardName,
            wardCode,
            totalBeds: 0,
            occupiedBeds: 0,
            availableBeds: 0,
          };
          wardStatsMap.set(wardId, ws);
        }
        ws.totalBeds++;
        if (bed.status === "OCCUPIED") ws.occupiedBeds++;
        if (bed.status === "AVAILABLE") ws.availableBeds++;
      }

      if (bed.roomId) {
        const roomId = bed.roomId;
        const roomCode = bed.room?.code ?? "UNK";
        let rs = roomStatsMap.get(roomId);
        if (!rs) {
          rs = {
            roomId,
            roomCode,
            wardName,
            totalBeds: 0,
            occupiedBeds: 0,
            availableBeds: 0,
          };
          roomStatsMap.set(roomId, rs);
        }
        rs.totalBeds++;
        if (bed.status === "OCCUPIED") rs.occupiedBeds++;
        if (bed.status === "AVAILABLE") rs.availableBeds++;
      }
    }

    const byWard = Array.from(wardStatsMap.values()).map((w) => ({
      ...w,
      occupancyRatePercentage:
        w.totalBeds > 0
          ? Math.round((w.occupiedBeds / w.totalBeds) * 1000) / 10
          : 0,
    }));

    const byRoom = Array.from(roomStatsMap.values());

    const occupancyRatePercentage =
      totalBeds > 0
        ? Math.round((occupiedBeds / totalBeds) * 1000) / 10
        : 0;

    return {
      totalBeds,
      occupiedBeds,
      availableBeds,
      maintenanceBeds,
      reservedBeds,
      occupancyRatePercentage,
      byWard,
      byRoom,
    };
  }
}
