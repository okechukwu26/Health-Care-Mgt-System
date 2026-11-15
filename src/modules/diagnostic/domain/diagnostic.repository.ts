import {
  LabTestCatalogEntity,
  RadiologyTestCatalogEntity,
} from "./diagnostic.entity";

export interface LabWorklistItem {
  id: string;
  orderId: string;
  patient: string;
  patientId?: string | undefined;
  mrn: string;
  test: string;
  testCode: string;
  doctor: string;
  specimen: string;
  ordered: string;
  status: string;
  result?: string | null | undefined;
  resultValue?: string | null | undefined;
  unit?: string | null | undefined;
  referenceRange?: string | null | undefined;
  reportedAt?: Date | null | undefined;
}

export interface RadiologyWorklistItem {
  id: string;
  orderId: string;
  patient: string;
  patientId?: string | undefined;
  mrn: string;
  modality: string;
  doctor: string;
  indication: string;
  status: string;
  resultSummary?: string | null | undefined;
  reportUrl?: string | null | undefined;
  reportedAt?: Date | null | undefined;
  ordered: string;
}

export interface CreateLabCatalogDto {
  tenantId: string;
  code: string;
  name: string;
  category?: string | undefined;
  specimenType?: string | undefined;
  price: number;
  turnaroundTimeMinutes?: number | undefined;
}

export interface CreateLabOrderDto {
  tenantId: string;
  encounterId: string;
  locationId?: string | undefined;
  orderedById?: string | undefined;
  notes?: string | undefined;
  testCatalogIds: string[];
}

export interface RecordLabResultDto {
  tenantId: string;
  itemId: string;
  result?: string | undefined;
  resultValue?: string | undefined;
  unit?: string | undefined;
  referenceRange?: string | undefined;
  clinicalNotes?: string | undefined;
}

export interface CreateRadiologyCatalogDto {
  tenantId: string;
  code: string;
  name: string;
  modality?: string | undefined;
  description?: string | undefined;
  price: number;
}

export interface CreateRadiologyOrderDto {
  tenantId: string;
  encounterId: string;
  locationId?: string | undefined;
  orderedById?: string | undefined;
  notes?: string | undefined;
  testCatalogIds: string[];
}

export interface RecordRadiologyReportDto {
  tenantId: string;
  itemId: string;
  resultSummary?: string | undefined;
  reportUrl?: string | undefined;
  reportNotes?: string | undefined;
}

export interface IDiagnosticRepository {
  // Lab Catalogs
  getLabCatalogs(tenantId: string): Promise<LabTestCatalogEntity[]>;
  createLabCatalog(dto: CreateLabCatalogDto): Promise<LabTestCatalogEntity>;

  // Lab Worklist & Orders
  getLabWorklist(tenantId: string, filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined; search?: string | undefined } | undefined): Promise<LabWorklistItem[]>;
  createLabOrder(dto: CreateLabOrderDto): Promise<any>;
  recordLabResult(dto: RecordLabResultDto): Promise<boolean>;
  updateLabItemStatus(tenantId: string, itemId: string, status: string): Promise<boolean>;

  // Radiology Catalogs
  getRadiologyCatalogs(tenantId: string): Promise<RadiologyTestCatalogEntity[]>;
  createRadiologyCatalog(dto: CreateRadiologyCatalogDto): Promise<RadiologyTestCatalogEntity>;

  // Radiology Worklist & Orders
  getRadiologyWorklist(tenantId: string, filter?: { status?: string | undefined; encounterId?: string | undefined; patientId?: string | undefined; search?: string | undefined } | undefined): Promise<RadiologyWorklistItem[]>;
  createRadiologyOrder(dto: CreateRadiologyOrderDto): Promise<any>;
  recordRadiologyReport(dto: RecordRadiologyReportDto): Promise<boolean>;
  updateRadiologyItemStatus(tenantId: string, itemId: string, status: string): Promise<boolean>;
}

