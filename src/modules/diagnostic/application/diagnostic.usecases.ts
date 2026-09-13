import { IDiagnosticRepository, CreateLabCatalogDto } from "../domain/diagnostic.repository";
import { LabTestCatalogEntity } from "../domain/diagnostic.entity";
import { DiagnosticValidationError } from "../domain/diagnostic.errors";

export class CreateLabCatalogUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(dto: CreateLabCatalogDto): Promise<LabTestCatalogEntity> {
    if (!dto.code || !dto.name) {
      throw new DiagnosticValidationError("Code and name are required");
    }
    return this.diagnosticRepo.createLabCatalog(dto);
  }
}

export class GetLabCatalogsUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(tenantId: string): Promise<LabTestCatalogEntity[]> {
    return this.diagnosticRepo.getLabCatalogs(tenantId);
  }
}

export class GetLabWorklistUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(tenantId: string, filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined } | undefined) {
    return this.diagnosticRepo.getLabWorklist(tenantId, filter);
  }
}

export class CreateLabOrderUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(dto: { tenantId: string; encounterId: string; locationId?: string | undefined; orderedById?: string | undefined; notes?: string | undefined; testCatalogIds: string[] }) {
    if (!dto.encounterId) {
      throw new DiagnosticValidationError("Encounter ID is required to place a lab order");
    }
    if (!dto.testCatalogIds || dto.testCatalogIds.length === 0) {
      throw new DiagnosticValidationError("At least one test catalog must be selected");
    }
    return this.diagnosticRepo.createLabOrder(dto);
  }
}

export class RecordLabResultUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(dto: { tenantId: string; itemId: string; result?: string | undefined; resultValue?: string | undefined; unit?: string | undefined; referenceRange?: string | undefined; clinicalNotes?: string | undefined }) {
    if (!dto.itemId) {
      throw new DiagnosticValidationError("Item ID is required to record lab result");
    }
    return this.diagnosticRepo.recordLabResult(dto);
  }
}

export class GetRadiologyCatalogsUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(tenantId: string) {
    return this.diagnosticRepo.getRadiologyCatalogs(tenantId);
  }
}

export class GetRadiologyWorklistUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(tenantId: string, filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined } | undefined) {
    return this.diagnosticRepo.getRadiologyWorklist(tenantId, filter);
  }
}

export class CreateRadiologyOrderUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(dto: { tenantId: string; encounterId: string; locationId?: string | undefined; orderedById?: string | undefined; notes?: string | undefined; testCatalogIds: string[] }) {
    if (!dto.encounterId) {
      throw new DiagnosticValidationError("Encounter ID is required for radiology order");
    }
    if (!dto.testCatalogIds || dto.testCatalogIds.length === 0) {
      throw new DiagnosticValidationError("At least one radiology examination must be selected");
    }
    return this.diagnosticRepo.createRadiologyOrder(dto);
  }
}

export class RecordRadiologyReportUseCase {
  constructor(private readonly diagnosticRepo: IDiagnosticRepository) {}

  async execute(dto: { tenantId: string; itemId: string; resultSummary?: string | undefined; reportUrl?: string | undefined; reportNotes?: string | undefined }) {
    if (!dto.itemId) {
      throw new DiagnosticValidationError("Item ID is required to record radiology report");
    }
    return this.diagnosticRepo.recordRadiologyReport(dto);
  }
}
