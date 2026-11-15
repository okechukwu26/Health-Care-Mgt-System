import { db } from "../../../shared/kernel/prisma";
import { GeographyRef } from "../../location/domain/location.entity";
import { RegionRepository } from "../domain/region.repository";

export class PrismaRegionRepository implements RegionRepository {
  async getCountries(): Promise<GeographyRef[]> {
    const row = await db().country.findMany({
      select: {
        id: true,
        name: true,
        normalizedName: true,
      },
      orderBy: {
        name: "asc",
      },
    });
    return row;
  }
  getStates(): Promise<GeographyRef[]> {
    return db().state.findMany({
      select: {
        id: true,
        name: true,
        normalizedName: true,
      },
    });
  }
  getCities(): Promise<GeographyRef[]> {
    return db().city.findMany({
      select: {
        id: true,
        name: true,
      },
    });
  }
  getStateByCountryId(countryId: string): Promise<GeographyRef[]> {
    return db().state.findMany({
      where: {
        countryId,
      },
      select: {
        id: true,
        name: true,
        normalizedName: true,
      },
    });
  }
  getCityByStateId(stateId: string): Promise<GeographyRef[]> {
    return db().city.findMany({
      where: {
        stateId,
      },
      select: {
        id: true,
        name: true,
        normalizedName: true,
      },
    });
  }
}
