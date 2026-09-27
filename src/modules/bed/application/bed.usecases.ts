import { BedStatus } from "../../../generated/prisma/enums";
import {
  IBedRepository,
  CreateWardDto,
  CreateRoomDto,
  CreateBedDto,
} from "../domain/bed.repository";
import {
  BedValidationError,
  BedNotFoundError,
  WardNotFoundError,
  RoomNotFoundError,
} from "../domain/bed.errors";
import { Prisma } from "../../../generated/prisma/client";
import { BadRequestError } from "../../../errors";
export interface WardQuery {
  page?: number | undefined;
  limit?: number | undefined;
  search?: string | undefined;
  tenantId: string;
  isActive?: boolean | undefined;
  locationId?: string | undefined;
  wardType?: string | undefined;
}
export class BedUseCases {
  constructor(private readonly repo: IBedRepository) {}

  // Wards
  async createWard(dto: CreateWardDto) {
    if (!dto.name || !dto.locationId) {
      throw new BedValidationError("Location ID, code, and name are required");
    }
    const code = await this.generateWardCode(dto.name, dto.tenantId);
    return this.repo.createWard({ ...dto, code });
  }
  private randomDigits(length = 3): string {
    const max = 10 ** length;
    return String(Math.floor(Math.random() * max)).padStart(length, "0");
  }

  private async generateWardCode(
    name: string,
    tenantId: string,
  ): Promise<string> {
    const initials = name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 4);

    const base = initials || "WD";

    let candidate = `${base}-${this.randomDigits()}`;

    while (await this.repo.wardCodeExists(candidate, tenantId)) {
      candidate = `${base}-${this.randomDigits()}`;
    }

    return candidate;
  }

  private async generateRoomCode(
    name: string,
    tenantId: string,
  ): Promise<string> {
    const initials = name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 4);

    const base = initials || "RM";

    let candidate = `${base}-${this.randomDigits()}`;

    while (await this.repo.roomCodeExists(candidate, tenantId)) {
      candidate = `${base}-${this.randomDigits()}`;
    }

    return candidate;
  }

  private async generateBedCode(
    name: string,
    tenantId: string,
  ): Promise<string> {
    const initials = name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 4);

    const base = initials || "WD";

    let candidate = `${base}-${this.randomDigits()}`;

    while (await this.repo.bedCodeExists(candidate, tenantId)) {
      candidate = `${base}-${this.randomDigits()}`;
    }

    return candidate;
  }

  async getWardById(tenantId: string, id: string) {
    const ward = await this.repo.getWardById(tenantId, id);
    if (!ward) throw new WardNotFoundError();
    return ward;
  }

  async listWards(payload: WardQuery) {
    const { page, limit, search, tenantId, isActive, locationId, wardType } =
      payload;

    const where: Prisma.WardWhereInput = {
      tenantId,
      deletedAt: null,
    };

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { code: { contains: search } },
      ];
    }
    if (isActive !== undefined) where.isActive = isActive;
    if (locationId) where.locationId = locationId;
    if (wardType) where.wardType = wardType;

    const include: Prisma.WardInclude = {
      beds: {
        where: { deletedAt: null },
      },
      rooms: {
        where: { deletedAt: null },
        include: {
          beds: {
            where: { deletedAt: null },
          },
        },
      },
    };

    if (!page || !limit) {
      return this.repo.findAllWardsByTenantId(where, include);
    }

    return this.repo.getAllPaginatedWardsByTenantId(
      Number(page),
      Number(limit),
      where,
      include,
    );
  }

  async updateWard(
    tenantId: string,
    id: string,
    data: Partial<CreateWardDto & { isActive?: boolean | undefined }>,
  ) {
    return this.repo.updateWard(tenantId, id, data);
  }

  async deleteWard(tenantId: string, id: string) {
    return this.repo.deleteWard(tenantId, id);
  }

  // Rooms
  async createRoom(dto: CreateRoomDto) {
    if (!dto.wardId || !dto.name) {
      throw new BedValidationError("Ward ID and name are required");
    }
    const roomExist = await this.repo.getRoomByName(dto.tenantId, dto.name);
    if (roomExist) {
      throw new BadRequestError(
        `A room with this name ${dto.name} already exist`,
      );
    }
    const code = await this.generateRoomCode(dto.name, dto.tenantId);
    console.log({ dto, code });
    return this.repo.createRoom({ ...dto, code });
  }

  async getRoomById(tenantId: string, id: string) {
    const room = await this.repo.getRoomById(tenantId, id);
    if (!room) throw new RoomNotFoundError();
    return room;
  }

  async listRooms(
    tenantId: string,
    filter?:
      | { wardId?: string | undefined; isActive?: boolean | undefined }
      | undefined,
  ) {
    return this.repo.listRooms(tenantId, filter);
  }

  async deleteRoom(tenantId: string, id: string) {
    return this.repo.deleteRoom(tenantId, id);
  }

  // Beds
  async createBed(dto: CreateBedDto) {
    if (!dto.wardId || !dto.name) {
      throw new BedValidationError("Ward ID and bed name are required");
    }
    const ward = await this.repo.getWardById(dto.tenantId, dto.wardId);
    if (!ward) throw new WardNotFoundError();
    if (dto.roomId) {
      const room = await this.repo.getRoomById(dto.tenantId, dto.roomId);
      if (!room) throw new RoomNotFoundError();
      if (room.wardId !== dto.wardId) {
        throw new BedValidationError("The selected room does not belong to the selected ward");
      }
    }
    const code = await this.generateBedCode(dto.name, dto.tenantId);
    return this.repo.createBed({ ...dto, code });
  }

  async getBedById(tenantId: string, id: string) {
    const bed = await this.repo.getBedById(tenantId, id);
    if (!bed) throw new BedNotFoundError();
    return bed;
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
  ) {
    return this.repo.listBeds(tenantId, filter);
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
  ) {
    return this.repo.updateBed(tenantId, id, data);
  }

  async updateBedStatus(tenantId: string, id: string, status: BedStatus) {
    return this.repo.updateBedStatus(tenantId, id, status);
  }

  async deleteBed(tenantId: string, id: string) {
    return this.repo.deleteBed(tenantId, id);
  }
}
