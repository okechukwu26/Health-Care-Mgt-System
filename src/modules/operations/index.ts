import { PrismaOperationsRepository } from "./infrastructure/prismaOperations.repository";
import { OperationsUseCases } from "./application/operations.usecases";

export const operationsRepository = new PrismaOperationsRepository();
export const operationsUseCases = new OperationsUseCases(operationsRepository);

export * from "./domain/operations.entity";
export * from "./domain/operations.repository";
export * from "./domain/operations.errors";
export * from "./application/operations.usecases";
export * from "./operations.routes";
