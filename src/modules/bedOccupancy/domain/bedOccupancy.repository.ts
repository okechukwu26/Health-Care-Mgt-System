import { BedStatus, BedOccupancyStatus } from "../../../generated/prisma/enums";
import { PaginatedResult } from "../../../shared/pagination";
import { BedOccupancy, BedOccupancyProps } from "./bedOccupancy.entity";

export interface BedOccupancyFilters {
  status?: BedOccupancyStatus | undefined;
  bedId?: string | undefined;
  patientId?: string | undefined;
  wardId?: string | undefined;
  roomId?: string | undefined;
  locationId?: string | undefined;
  search?: string | undefined;
  startDate?: Date | undefined;
  endDate?: Date | undefined;
}

export interface BedOccupancyStatsResult {
  totalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  maintenanceBeds: number;
  reservedBeds: number;
  occupancyRatePercentage: number;
  byWard: {
    wardId: string;
    wardName: string;
    wardCode: string;
    totalBeds: number;
    occupiedBeds: number;
    availableBeds: number;
    occupancyRatePercentage: number;
  }[];
  byRoom: {
    roomId: string;
    roomCode: string;
    wardName: string;
    totalBeds: number;
    occupiedBeds: number;
    availableBeds: number;
  }[];
}

export interface IBedOccupancyRepository {
  save(occupancy: BedOccupancy): Promise<BedOccupancy>;
  findById(id: string, tenantId: string): Promise<BedOccupancy | null>;
  findActiveByBedId(bedId: string, tenantId: string): Promise<BedOccupancy | null>;
  findActiveByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<BedOccupancy | null>;
  findHistoryByBedId(
    tenantId: string,
    bedId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<BedOccupancyProps>>;
  findHistoryByPatientId(
    tenantId: string,
    patientId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<BedOccupancyProps>>;
  findAllOccupancies(
    tenantId: string,
    filters: BedOccupancyFilters,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<BedOccupancyProps>>;
  findAvailableBeds(
    tenantId: string,
    query?: {
      wardId?: string | undefined;
      roomId?: string | undefined;
      locationId?: string | undefined;
      bedType?: string | undefined;
      search?: string | undefined;
    },
  ): Promise<any[]>;
  findBedById(bedId: string, tenantId: string): Promise<any | null>;
  updateBedStatus(
    bedId: string,
    tenantId: string,
    status: BedStatus,
  ): Promise<void>;
  executeCheckIn(
    occupancy: BedOccupancy,
    bedId: string,
    tenantId: string,
  ): Promise<BedOccupancy>;
  executeCheckOut(
    occupancy: BedOccupancy,
    bedId: string,
    tenantId: string,
    nextBedStatus?: BedStatus | undefined,
  ): Promise<BedOccupancy>;
  executeBedTransfer(params: {
    currentOccupancy: BedOccupancy;
    newOccupancy: BedOccupancy;
    fromBedId: string;
    toBedId: string;
    tenantId: string;
    fromBedNextStatus?: BedStatus | undefined;
  }): Promise<{
    previousOccupancy: BedOccupancy;
    newOccupancy: BedOccupancy;
  }>;
  getBedOccupancyStats(
    tenantId: string,
    query?: { locationId?: string | undefined; wardId?: string | undefined },
  ): Promise<BedOccupancyStatsResult>;
}
