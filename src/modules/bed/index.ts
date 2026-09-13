import { PrismaBedRepository } from "./infrastructure/prismaBed.repository";
import { BedUseCases } from "./application/bed.usecases";

export const bedRepository = new PrismaBedRepository();
export const bedUseCases = new BedUseCases(bedRepository);

export * from "./domain/bed.entity";
export * from "./domain/bed.repository";
export * from "./domain/bed.errors";
export * from "./application/bed.usecases";
export * from "./bed.routes";
