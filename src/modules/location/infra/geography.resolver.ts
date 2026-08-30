import { Prisma } from "../../../generated/prisma/client";
import { BadRequestError } from "../../../errors";
import { normalizeName } from "../../../util/normalizeName";
export interface LocationGeographyInput {
  countryId?: string;
  countryName?: string;
  stateId?: string;
  stateName?: string;
  cityId?: string;
  cityName?: string;
}

export interface ResolvedGeography {
  countryId: string;
  stateId?: string | undefined;
  cityId?: string | undefined;
}

export class GeographyResolver {
  private async resolveCountryByName(
    tx: Prisma.TransactionClient,
    name: string,
  ): Promise<string> {
    const normalizedName = normalizeName(name);

    const country = await tx.country.upsert({
      where: { normalizedName },
      update: {},
      create: { name: name.trim(), normalizedName, isoCode: "" },
    });

    return country.id;
  }

  private async resolveStateByName(
    tx: Prisma.TransactionClient,
    countryId: string,
    name: string,
  ): Promise<string> {
    const normalizedName = normalizeName(name);

    const state = await tx.state.upsert({
      where: { countryId_normalizedName: { countryId, normalizedName } },
      update: {},
      create: { countryId, name: name.trim(), normalizedName },
    });

    return state.id;
  }

  private async resolveCityByName(
    tx: Prisma.TransactionClient,
    stateId: string,
    name: string,
  ): Promise<string> {
    const normalizedName = normalizeName(name);

    const city = await tx.city.upsert({
      where: { stateId_normalizedName: { stateId, normalizedName } },
      update: {},
      create: { stateId, name: name.trim(), normalizedName },
    });

    return city.id;
  }

  private async resolveCountry(
    tx: Prisma.TransactionClient,
    input: LocationGeographyInput,
  ): Promise<string> {
    if (input.countryId) {
      const country = await tx.country.findUnique({
        where: { id: input.countryId },
        select: { id: true },
      });
      if (!country) {
        throw new BadRequestError("countryId does not exist");
      }
      return country.id;
    }

    if (input.countryName) {
      return this.resolveCountryByName(tx, input.countryName);
    }

    throw new BadRequestError("countryId or countryName is required");
  }

  private async resolveState(
    tx: Prisma.TransactionClient,
    countryId: string,
    input: LocationGeographyInput,
  ): Promise<string | undefined> {
    if (input.stateId) {
      const state = await tx.state.findFirst({
        where: { id: input.stateId, countryId },
        select: { id: true },
      });
      if (!state) {
        throw new BadRequestError(
          "stateId does not exist or does not belong to the given country",
        );
      }
      return state.id;
    }

    if (input.stateName) {
      return this.resolveStateByName(tx, countryId, input.stateName);
    }

    return undefined;
  }

  private async resolveCity(
    tx: Prisma.TransactionClient,
    stateId: string | undefined,
    input: LocationGeographyInput,
  ): Promise<string | undefined> {
    if (input.cityId) {
      if (!stateId) {
        throw new BadRequestError("cityId requires a resolved state");
      }
      const city = await tx.city.findFirst({
        where: { id: input.cityId, stateId },
        select: { id: true },
      });
      if (!city) {
        throw new BadRequestError(
          "cityId does not exist or does not belong to the given state",
        );
      }
      return city.id;
    }

    if (input.cityName) {
      if (!stateId) {
        throw new BadRequestError("a state is required to specify a city");
      }
      return this.resolveCityByName(tx, stateId, input.cityName);
    }

    return undefined;
  }

  /**
   * Resolves country/state/city to IDs. Each level independently accepts
   * either an existing id (validated — and, for state/city, checked to
   * belong to its resolved parent) or a name (find-or-create). If both
   * an id and a name are given for the same level, the id wins and the
   * name is ignored, since the id is the more specific, unambiguous signal.
   */
  async resolve(
    tx: Prisma.TransactionClient,
    input: LocationGeographyInput,
  ): Promise<ResolvedGeography> {
    const countryId = await this.resolveCountry(tx, input);
    const stateId = await this.resolveState(tx, countryId, input);
    const cityId = await this.resolveCity(tx, stateId, input);

    return { countryId, stateId, cityId };
  }
}
