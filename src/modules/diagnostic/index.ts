import { PrismaDiagnosticRepository } from "./infrastructure/prismaDiagnostic.repository";
import {
  GetLabCatalogsUseCase,
  CreateLabCatalogUseCase,
  GetLabWorklistUseCase,
  CreateLabOrderUseCase,
  RecordLabResultUseCase,
  GetRadiologyCatalogsUseCase,
  GetRadiologyWorklistUseCase,
  CreateRadiologyOrderUseCase,
  RecordRadiologyReportUseCase,
} from "./application/diagnostic.usecases";

export const diagnosticRepository = new PrismaDiagnosticRepository();

export const getLabCatalogsUseCase = new GetLabCatalogsUseCase(diagnosticRepository);
export const createLabCatalogUseCase = new CreateLabCatalogUseCase(diagnosticRepository);
export const getLabWorklistUseCase = new GetLabWorklistUseCase(diagnosticRepository);
export const createLabOrderUseCase = new CreateLabOrderUseCase(diagnosticRepository);
export const recordLabResultUseCase = new RecordLabResultUseCase(diagnosticRepository);
export const getRadiologyCatalogsUseCase = new GetRadiologyCatalogsUseCase(diagnosticRepository);
export const getRadiologyWorklistUseCase = new GetRadiologyWorklistUseCase(diagnosticRepository);
export const createRadiologyOrderUseCase = new CreateRadiologyOrderUseCase(diagnosticRepository);
export const recordRadiologyReportUseCase = new RecordRadiologyReportUseCase(diagnosticRepository);

export * from "./domain/diagnostic.entity";
export * from "./domain/diagnostic.repository";
export * from "./domain/diagnostic.errors";
export * from "./application/diagnostic.usecases";
export * from "./diagnostic.routes";
