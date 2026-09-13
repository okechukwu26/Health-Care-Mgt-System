import { BedStatus } from "../../../generated/prisma/enums";
import { BedEntity, RoomEntity, WardEntity } from "./bed.entity";

export interface CreateWardDto {
  tenantId: string;
  locationId: string;
  code: string;
  name: string;
  wardType?: string | undefined;
  capacity?: number | undefined;
}

export interface CreateRoomDto {
  tenantId: string;
  wardId: string;
  code: string;
  name?: string | undefined;
  roomType?: string | undefined;
}

export interface CreateBedDto {
  tenantId: string;
  roomId: string;
  code: string;
  name?: string | undefined;
  bedType?: string | undefined;
}

export interface IBedRepository {
  // Wards
  createWard(dto: CreateWardDto): Promise<WardEntity>;
  getWardById(tenantId: string, id: string): Promise<WardEntity | null>;
  listWards(tenantId: string, filter?: { locationId?: string | undefined; wardType?: string | undefined; isActive?: boolean | undefined } | undefined): Promise<WardEntity[]>;
  updateWard(tenantId: string, id: string, data: Partial<CreateWardDto & { isActive?: boolean | undefined }>): Promise<WardEntity>;
  deleteWard(tenantId: string, id: string): Promise<boolean>;

  // Rooms
  createRoom(dto: CreateRoomDto): Promise<RoomEntity>;
  getRoomById(tenantId: string, id: string): Promise<RoomEntity | null>;
  listRooms(tenantId: string, filter?: { wardId?: string | undefined; isActive?: boolean | undefined } | undefined): Promise<RoomEntity[]>;
  deleteRoom(tenantId: string, id: string): Promise<boolean>;

  // Beds
  createBed(dto: CreateBedDto): Promise<BedEntity>;
  getBedById(tenantId: string, id: string): Promise<BedEntity | null>;
  listBeds(tenantId: string, filter?: { roomId?: string | undefined; wardId?: string | undefined; status?: BedStatus | undefined; bedType?: string | undefined; isActive?: boolean | undefined } | undefined): Promise<BedEntity[]>;
  updateBed(tenantId: string, id: string, data: Partial<CreateBedDto & { status?: BedStatus | undefined; isActive?: boolean | undefined }>): Promise<BedEntity>;
  updateBedStatus(tenantId: string, id: string, status: BedStatus): Promise<BedEntity>;
  deleteBed(tenantId: string, id: string): Promise<boolean>;
}
