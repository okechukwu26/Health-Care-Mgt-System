import { RegionRepository } from "../domain/region.repository";

export class GetRegionUseCase {
  constructor(private regionRepo: RegionRepository) {}

  async getCountries() {
    return this.regionRepo.getCountries();
  }
  async getStates() {
    return this.regionRepo.getStates;
  }
  async getCities() {
    return this.regionRepo.getCities;
  }
  async getStateByCountryId(countryId: string) {
    return this.regionRepo.getStateByCountryId(countryId);
  }
  async getCityByStateId(stateId: string) {
    return this.regionRepo.getCityByStateId(stateId);
  }
}
