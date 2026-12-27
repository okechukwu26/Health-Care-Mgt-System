// prisma/seed-locations.ts

import { Country, State } from "country-state-city";
import { prisma } from "./shared/kernel/prisma";

function normalizeName(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

async function seedCountries() {
  const countries = Country.getAllCountries();

  for (const country of countries) {
    await prisma.country.upsert({
      where: { isoCode: country.isoCode },
      update: {},
      create: {
        name: country.name,
        normalizedName: normalizeName(country.name),
        isoCode: country.isoCode,
      },
    });
  }

  console.log(`Seeded ${countries.length} countries`);
}

async function seedStates() {
  const dbCountries = await prisma.country.findMany();
  let total = 0;

  for (const dbCountry of dbCountries) {
    const states = State.getStatesOfCountry(dbCountry.isoCode);

    for (const state of states) {
      await prisma.state.upsert({
        where: {
          countryId_normalizedName: {
            countryId: dbCountry.id,
            normalizedName: normalizeName(state.name),
          },
        },
        update: {},
        create: {
          countryId: dbCountry.id,
          name: state.name,
          normalizedName: normalizeName(state.name),
          isoCode: state.isoCode,
        },
      });
      total++;
    }
  }

  console.log(`Seeded ${total} states`);
}

export async function RegionSeeder() {
  // await seedCountries();
  await seedStates();
}
