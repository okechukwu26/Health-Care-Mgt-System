import { BedStatus } from "../../../generated/prisma/enums";
import { IBedRepository, CreateWardDto, CreateRoomDto, CreateBedDto } from "../domain/bed.repository";
import { BedValidationError, BedNotFoundError, WardNotFoundError, RoomNotFoundError } from "../domain/bed.errors";

export class BedUseCases {
  constructor(private readonly repo: IBedRepository) {}

  // Wards
  async createWard(dto: CreateWardDto) {
    if (!dto.code || !dto.name || !dto.locationId) {
      throw new BedValidationError("Location ID, code, and name are required");
    }
    return this.repo.createWard(dto);
  }

  async getWardById(tenantId: string, id: string) {
    const ward = await this.repo.getWardById(tenantId, id);
    if (!ward) throw new WardNotFoundError();
    return ward;
  }

  async listWards(tenantId: string, filter?: { locationId?: string | undefined; wardType?: string | undefined; isActive?: boolean | undefined } | undefined) {
    return this.repo.listWards(tenantId, filter);
  }

  async updateWard(tenantId: string, id: string, data: Partial<CreateWardDto & { isActive?: boolean | undefined }>) {
    return this.repo.updateWard(tenantId, id, data);
  }

  async deleteWard(tenantId: string, id: string) {
    return this.repo.deleteWard(tenantId, id);
  }

  // Rooms
  async createRoom(dto: CreateRoomDto) {
    if (!dto.wardId || !dto.code) {
      throw new BedValidationError("Ward ID and code are required");
    }
    return this.repo.createRoom(dto);
  }

  async getRoomById(tenantId: string, id: string) {
    const room = await this.repo.getRoomById(tenantId, id);
    if (!room) throw new RoomNotFoundError();
    return room;
  }

  async listRooms(tenantId: string, filter?: { wardId?: string | undefined; isActive?: boolean | undefined } | undefined) {
    return this.repo.listRooms(tenantId, filter);
  }

  async deleteRoom(tenantId: string, id: string) {
    return this.repo.deleteRoom(tenantId, id);
  }

  // Beds
  async createBed(dto: CreateBedDto) {
    if (!dto.roomId || !dto.code) {
      throw new BedValidationError("Room ID and code are required");
    }
    return this.repo.createBed(dto);
  }

  async getBedById(tenantId: string, id: string) {
    const bed = await this.repo.getBedById(tenantId, id);
    if (!bed) throw new BedNotFoundError();
    return bed;
  }

  async listBeds(tenantId: string, filter?: { roomId?: string | undefined; wardId?: string | undefined; status?: BedStatus | undefined; bedType?: string | undefined; isActive?: boolean | undefined } | undefined) {
    return this.repo.listBeds(tenantId, filter);
  }

  async updateBed(tenantId: string, id: string, data: Partial<CreateBedDto & { status?: BedStatus | undefined; isActive?: boolean | undefined }>) {
    return this.repo.updateBed(tenantId, id, data);
  }

  async updateBedStatus(tenantId: string, id: string, status: BedStatus) {
    return this.repo.updateBedStatus(tenantId, id, status);
  }

  async deleteBed(tenantId: string, id: string) {
    return this.repo.deleteBed(tenantId, id);
  }
}
