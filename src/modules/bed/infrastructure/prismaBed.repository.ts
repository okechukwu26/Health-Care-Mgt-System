import { db } from "../../../shared/kernel/prisma";
import { BedStatus } from "../../../generated/prisma/enums";
import {
  IBedRepository,
  CreateWardDto,
  CreateRoomDto,
  CreateBedDto,
} from "../domain/bed.repository";
import {
  BedEntity,
  BedProps,
  RoomEntity,
  RoomProps,
  WardEntity,
  WardProps,
} from "../domain/bed.entity";
import { Prisma } from "../../../generated/prisma/client";
import { paginate, PaginatedResult } from "../../../shared/pagination";

export class PrismaBedRepository implements IBedRepository {
  async createWard(dto: CreateWardDto & { code: string }): Promise<WardEntity> {
    const ward = await db().ward.create({
      data: {
        tenantId: dto.tenantId,
        locationId: dto.locationId,
        code: dto.code,
        name: dto.name,
        wardType: dto.wardType ?? null,
        capacity: Number(dto.capacity) || 0,
        isActive: true,
      },
      include: {
        rooms: {
          include: {
            beds: true,
          },
        },
        beds: { where: { deletedAt: null } },
      },
    });
    return new WardEntity(ward as any);
  }
  async wardCodeExists(tenantId: string, code: string): Promise<boolean> {
    const existing = await db().ward.findFirst({
      where: { tenantId, code, deletedAt: null },
      select: { id: true },
    });
    return !!existing;
  }
  async roomCodeExists(tenantId: string, code: string): Promise<boolean> {
    const existing = await db().room.findFirst({
      where: { tenantId, code, deletedAt: null },
      select: { id: true },
    });
    return !!existing;
  }
  async bedCodeExists(tenantId: string, code: string): Promise<boolean> {
    const existing = await db().bed.findFirst({
      where: { tenantId, code, deletedAt: null },
      select: { id: true },
    });
    return !!existing;
  }

  async getWardById(tenantId: string, id: string): Promise<WardEntity | null> {
    const ward = await db().ward.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        rooms: {
          where: { deletedAt: null },
          include: {
            beds: {
              where: { deletedAt: null },
            },
          },
        },
        beds: { where: { deletedAt: null } },
      },
    });
    return ward ? new WardEntity(ward as any) : null;
  }

  async listWards(
    tenantId: string,
    filter?:
      | {
          locationId?: string | undefined;
          wardType?: string | undefined;
          isActive?: boolean | undefined;
        }
      | undefined,
  ): Promise<WardEntity[]> {
    const where: any = { tenantId, deletedAt: null };
    if (filter?.locationId) where.locationId = String(filter.locationId);
    if (filter?.wardType) where.wardType = String(filter.wardType);
    if (filter?.isActive !== undefined) where.isActive = filter.isActive;

    const wards = await db().ward.findMany({
      where,
      include: {
        rooms: {
          where: { deletedAt: null },
          include: {
            beds: {
              where: { deletedAt: null },
            },
          },
        },
        beds: { where: { deletedAt: null } },
      },
      orderBy: { name: "asc" },
    });
    return wards.map((w) => new WardEntity(w as any));
  }
  async findAllWardsByTenantId(
    where: Prisma.WardWhereInput,
    include: Prisma.WardInclude,
  ): Promise<WardEntity[]> {
    const wards = await db().ward.findMany({
      where,
      include,
      orderBy: { name: "asc" },
    });
    return wards.map((w) => new WardEntity(w as any));
  }

  async getAllPaginatedWardsByTenantId(
    page: number,
    limit: number,
    where: Prisma.WardWhereInput,
    include: Prisma.WardInclude,
  ): Promise<PaginatedResult<WardEntity>> {
    return await paginate("ward", {
      page,
      limit,
      where,
      include,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async updateWard(
    tenantId: string,
    id: string,
    data: Partial<CreateWardDto & { isActive?: boolean | undefined }>,
  ): Promise<WardEntity> {
    const ward = await db().ward.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.wardType && { wardType: data.wardType }),
        ...(data.capacity !== undefined && { capacity: Number(data.capacity) }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
      include: {
        rooms: {
          include: { beds: true },
        },
        beds: { where: { deletedAt: null } },
      },
    });
    return new WardEntity(ward as any);
  }

  async deleteWard(tenantId: string, id: string): Promise<boolean> {
    await db().ward.updateMany({
      where: { id, tenantId },
      data: { deletedAt: new Date() },
    });
    return true;
  }

  async createRoom(dto: CreateRoomDto & { code: string }): Promise<RoomEntity> {
    const room = await db().room.create({
      data: {
        tenantId: dto.tenantId,
        wardId: dto.wardId,
        code: dto.code,
        name: dto.name ?? null,
        roomType: dto.roomType ?? null,
        isActive: true,
      },
      include: {
        beds: true,
      },
    });
    return new RoomEntity(room as any);
  }

  async getRoomById(tenantId: string, id: string): Promise<RoomEntity | null> {
    const room = await db().room.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        beds: { where: { deletedAt: null } },
      },
    });
    return room ? new RoomEntity(room as any) : null;
  }
  async getRoomByName(
    tenantId: string,
    name: string,
  ): Promise<RoomProps | null> {
    const row = await db().room.findFirst({
      where: {
        name,
        tenantId,
      },
    });
    return row ? this.toRoomDomain(row).toJSON() : null;
  }
  async getBedByName(tenantId: string, name: string): Promise<BedProps | null> {
    const row = await db().bed.findFirst({
      where: {
        name,
        tenantId,
      },
    });
    return row ? this.toBedDomain(row).toJSON() : null;
  }

  async listRooms(
    tenantId: string,
    filter?:
      | { wardId?: string | undefined; isActive?: boolean | undefined }
      | undefined,
  ): Promise<RoomEntity[]> {
    const where: any = { tenantId, deletedAt: null };
    if (filter?.wardId) where.wardId = String(filter.wardId);
    if (filter?.isActive !== undefined) where.isActive = filter.isActive;

    const rooms = await db().room.findMany({
      where,
      include: {
        beds: { where: { deletedAt: null } },
      },
      orderBy: { code: "asc" },
    });
    return rooms.map((r) => new RoomEntity(r as any));
  }

  async deleteRoom(tenantId: string, id: string): Promise<boolean> {
    await db().room.updateMany({
      where: { id, tenantId },
      data: { deletedAt: new Date() },
    });
    return true;
  }

  async createBed(dto: CreateBedDto & { code: string }): Promise<BedEntity> {
    const bed = await db().bed.create({
      data: {
        tenantId: dto.tenantId,
        wardId: dto.wardId,
        roomId: dto.roomId ?? null,
        code: dto.code,
        name: dto.name ?? null,
        bedType: dto.bedType ?? null,
        status: BedStatus.AVAILABLE,
      },
      include: {
        ward: true,
        room: { include: { ward: true } },
      },
    });
    return new BedEntity(bed as any);
  }

  async getBedById(tenantId: string, id: string): Promise<BedEntity | null> {
    const bed = await db().bed.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        ward: true,
        room: {
          include: { ward: true },
        },
      },
    });
    return bed ? new BedEntity(bed as any) : null;
  }

  async listBeds(
    tenantId: string,
    filter?:
      | {
          roomId?: string | undefined;
          wardId?: string | undefined;
          status?: BedStatus | undefined;
          bedType?: string | undefined;
          isActive?: boolean | undefined;
        }
      | undefined,
  ): Promise<BedEntity[]> {
    const where: any = { tenantId, deletedAt: null };
    if (filter?.roomId) where.roomId = String(filter.roomId);
    if (filter?.wardId) where.wardId = String(filter.wardId);
    if (filter?.status) where.status = filter.status;
    if (filter?.bedType) where.bedType = String(filter.bedType);

    const beds = await db().bed.findMany({
      where,
      include: {
        ward: true,
        room: {
          include: {
            ward: true,
          },
        },
      },
      orderBy: { code: "asc" },
    });
    return beds.map((b) => new BedEntity(b as any));
  }

  async updateBed(
    tenantId: string,
    id: string,
    data: Partial<
      CreateBedDto & {
        status?: BedStatus | undefined;
        isActive?: boolean | undefined;
      }
    >,
  ): Promise<BedEntity> {
    const bed = await db().bed.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name ?? null }),
        ...(data.bedType !== undefined && { bedType: data.bedType ?? null }),
        ...(data.status && { status: data.status }),
      },
      include: {
        ward: true,
        room: { include: { ward: true } },
      },
    });
    return new BedEntity(bed as any);
  }

  async updateBedStatus(
    tenantId: string,
    id: string,
    status: BedStatus,
  ): Promise<BedEntity> {
    const bed = await db().bed.update({
      where: { id },
      data: { status },
      include: { ward: true, room: { include: { ward: true } } },
    });
    return new BedEntity(bed as any);
  }

  async deleteBed(tenantId: string, id: string): Promise<boolean> {
    await db().bed.updateMany({
      where: { id, tenantId },
      data: { deletedAt: new Date() },
    });
    return true;
  }
  private toWardDomain(row: any): WardEntity {
    const props: WardProps = {
      id: row.id,
      tenantId: row.tenantId,
      locationId: row.locationId,
      code: row.code,
      name: row.name,
      wardType: row.wardType,
      capacity: row.capacity,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      rooms: row.rooms
        ? row.rooms.map((r: any) => this.toRoomDomain(r).toJSON())
        : row.rooms,
      beds: row.beds
        ? row.beds.map((b: any) => this.toBedDomain(b).toJSON())
        : row.beds,
    };
    return new WardEntity(props);
  }

  private toRoomDomain(row: any): RoomEntity {
    const props: RoomProps = {
      id: row.id,
      tenantId: row.tenantId,
      wardId: row.wardId,
      code: row.code,
      name: row.name,
      roomType: row.roomType,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      ward: row.ward ? this.toWardDomain(row.ward).toJSON() : row.ward,
      beds: row.beds
        ? row.beds.map((b: any) => this.toBedDomain(b).toJSON())
        : row.beds,
    };
    return new RoomEntity(props);
  }

  private toBedDomain(row: any): BedEntity {
    const props: BedProps = {
      id: row.id,
      tenantId: row.tenantId,
      wardId: row.wardId,
      roomId: row.roomId,
      code: row.code,
      name: row.name,
      bedType: row.bedType,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      ward: row.ward ? this.toWardDomain(row.ward).toJSON() : row.ward,
      room: row.room ? this.toRoomDomain(row.room).toJSON() : row.room,
    };
    return new BedEntity(props);
  }
}
