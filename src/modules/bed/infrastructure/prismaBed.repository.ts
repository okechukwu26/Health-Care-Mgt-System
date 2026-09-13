import { db } from "../../../shared/kernel/prisma";
import { BedStatus } from "../../../generated/prisma/enums";
import {
  IBedRepository,
  CreateWardDto,
  CreateRoomDto,
  CreateBedDto,
} from "../domain/bed.repository";
import { BedEntity, RoomEntity, WardEntity } from "../domain/bed.entity";

export class PrismaBedRepository implements IBedRepository {
  async createWard(dto: CreateWardDto): Promise<WardEntity> {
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
      },
    });
    return new WardEntity(ward as any);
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
      },
    });
    return ward ? new WardEntity(ward as any) : null;
  }

  async listWards(
    tenantId: string,
    filter?: { locationId?: string | undefined; wardType?: string | undefined; isActive?: boolean | undefined } | undefined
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
      },
      orderBy: { name: "asc" },
    });
    return wards.map((w) => new WardEntity(w as any));
  }

  async updateWard(
    tenantId: string,
    id: string,
    data: Partial<CreateWardDto & { isActive?: boolean | undefined }>
  ): Promise<WardEntity> {
    const ward = await db().ward.update({
      where: { id },
      data: {
        ...(data.code && { code: data.code }),
        ...(data.name && { name: data.name }),
        ...(data.wardType && { wardType: data.wardType }),
        ...(data.capacity !== undefined && { capacity: Number(data.capacity) }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
      include: {
        rooms: {
          include: { beds: true },
        },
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

  async createRoom(dto: CreateRoomDto): Promise<RoomEntity> {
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

  async listRooms(
    tenantId: string,
    filter?: { wardId?: string | undefined; isActive?: boolean | undefined } | undefined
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

  async createBed(dto: CreateBedDto): Promise<BedEntity> {
    const bed = await db().bed.create({
      data: {
        tenantId: dto.tenantId,
        roomId: dto.roomId,
        code: dto.code,
        name: dto.name ?? null,
        bedType: dto.bedType ?? null,
        status: BedStatus.AVAILABLE,
      },
      include: {
        room: true,
      },
    });
    return new BedEntity(bed as any);
  }

  async getBedById(tenantId: string, id: string): Promise<BedEntity | null> {
    const bed = await db().bed.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        room: {
          include: { ward: true },
        },
      },
    });
    return bed ? new BedEntity(bed as any) : null;
  }

  async listBeds(
    tenantId: string,
    filter?: { roomId?: string | undefined; wardId?: string | undefined; status?: BedStatus | undefined; bedType?: string | undefined; isActive?: boolean | undefined } | undefined
  ): Promise<BedEntity[]> {
    const where: any = { tenantId, deletedAt: null };
    if (filter?.roomId) where.roomId = String(filter.roomId);
    if (filter?.wardId) where.room = { wardId: String(filter.wardId) };
    if (filter?.status) where.status = filter.status;
    if (filter?.bedType) where.bedType = String(filter.bedType);

    const beds = await db().bed.findMany({
      where,
      include: {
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
    data: Partial<CreateBedDto & { status?: BedStatus | undefined; isActive?: boolean | undefined }>
  ): Promise<BedEntity> {
    const bed = await db().bed.update({
      where: { id },
      data: {
        ...(data.code && { code: data.code }),
        ...(data.name !== undefined && { name: data.name ?? null }),
        ...(data.bedType !== undefined && { bedType: data.bedType ?? null }),
        ...(data.status && { status: data.status }),
      },
      include: {
        room: true,
      },
    });
    return new BedEntity(bed as any);
  }

  async updateBedStatus(tenantId: string, id: string, status: BedStatus): Promise<BedEntity> {
    const bed = await db().bed.update({
      where: { id },
      data: { status },
      include: { room: true },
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
}
