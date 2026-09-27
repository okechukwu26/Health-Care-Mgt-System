import { Prisma } from "../../../generated/prisma/client";
import { BedStatus } from "../../../generated/prisma/enums";
import { PaginatedResult } from "../../../shared/pagination";
import { BedEntity, BedProps, RoomEntity, RoomProps, WardEntity } from "./bed.entity";

export interface CreateWardDto {
  tenantId: string;
  locationId: string;

  name: string;
  wardType?: string | undefined;
  capacity?: number | undefined;
}

export interface CreateRoomDto {
  tenantId: string;
  wardId: string;

  name: string;
  roomType?: string | undefined;
}

export interface CreateBedDto {
  tenantId: string;
  wardId: string;
  roomId?: string | undefined;

  name: string;
  bedType?: string | undefined;
}

export interface IBedRepository {
  // Wards
  createWard(dto: CreateWardDto & { code: string }): Promise<WardEntity>;
  getWardById(tenantId: string, id: string): Promise<WardEntity | null>;
  findAllWardsByTenantId(
    where: Prisma.WardWhereInput,
    include?: Prisma.WardInclude,
  ): Promise<WardEntity[]>;

  getAllPaginatedWardsByTenantId(
    page: number,
    limit: number,
    where: Prisma.WardWhereInput,
    include?: Prisma.WardInclude,
  ): Promise<PaginatedResult<WardEntity>>;
  listWards(
    tenantId: string,
    filter?:
      | {
          locationId?: string | undefined;
          wardType?: string | undefined;
          isActive?: boolean | undefined;
        }
      | undefined,
  ): Promise<WardEntity[]>;
  updateWard(
    tenantId: string,
    id: string,
    data: Partial<CreateWardDto & { isActive?: boolean | undefined }>,
  ): Promise<WardEntity>;
  deleteWard(tenantId: string, id: string): Promise<boolean>;
  wardCodeExists(tenantId: string, code: string): Promise<boolean>;
  roomCodeExists(tenantId: string, code: string): Promise<boolean>;
  bedCodeExists(tenantId: string, code: string): Promise<boolean>;

  // Rooms
  createRoom(dto: CreateRoomDto & { code: string }): Promise<RoomEntity>;
  getRoomById(tenantId: string, id: string): Promise<RoomEntity | null>;
  listRooms(
    tenantId: string,
    filter?:
      | { wardId?: string | undefined; isActive?: boolean | undefined }
      | undefined,
  ): Promise<RoomEntity[]>;
  deleteRoom(tenantId: string, id: string): Promise<boolean>;

  // Beds
  createBed(dto: CreateBedDto & { code: string }): Promise<BedEntity>;
  getBedById(tenantId: string, id: string): Promise<BedEntity | null>;
  listBeds(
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
  ): Promise<BedEntity[]>;
  updateBed(
    tenantId: string,
    id: string,
    data: Partial<
      CreateBedDto & {
        status?: BedStatus | undefined;
        isActive?: boolean | undefined;
      }
    >,
  ): Promise<BedEntity>;
  updateBedStatus(
    tenantId: string,
    id: string,
    status: BedStatus,
  ): Promise<BedEntity>;
  deleteBed(tenantId: string, id: string): Promise<boolean>;
  getRoomByName(tenantId:string, name:string):Promise<RoomProps| null>
  getBedByName(tenantId:string, name:string):Promise<BedProps| null>
}
