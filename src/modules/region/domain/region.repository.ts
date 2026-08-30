import { GeographyRef } from "../../location/domain/location.entity";

export interface RegionRepository {
  getCountries(): Promise<GeographyRef[]>;
  getStates(): Promise<GeographyRef[]>;
  getStateByCountryId(countryId: string): Promise<GeographyRef[]>;
  getCities(): Promise<GeographyRef[]>;
  getCityByStateId(stateId: string): Promise<GeographyRef[]>;
}
