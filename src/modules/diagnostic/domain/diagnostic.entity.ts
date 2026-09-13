export interface LabTestCatalogProps {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  category?: string | null | undefined;
  specimenType?: string | null | undefined;
  price: any;
  turnaroundTimeMinutes?: number | null | undefined;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null | undefined;
}

export class LabTestCatalogEntity {
  constructor(private readonly props: LabTestCatalogProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get code(): string { return this.props.code; }
  get name(): string { return this.props.name; }
  get category(): string | null | undefined { return this.props.category; }
  get specimenType(): string | null | undefined { return this.props.specimenType; }
  get price(): number { return Number(this.props.price) || 0; }
  get turnaroundTimeMinutes(): number | null | undefined { return this.props.turnaroundTimeMinutes; }

  toJSON(): LabTestCatalogProps {
    return { ...this.props, price: Number(this.props.price) || 0 };
  }
}

export interface LabOrderItemProps {
  id: string;
  tenantId: string;
  labOrderId: string;
  labTestCatalogId: string;
  labTestCatalog?: LabTestCatalogProps | null | undefined;
  status: string;
  result?: string | null | undefined;
  resultValue?: string | null | undefined;
  unit?: string | null | undefined;
  referenceRange?: string | null | undefined;
  reportedAt?: Date | null | undefined;
  createdAt: Date;
  updatedAt: Date;
}

export class LabOrderItemEntity {
  constructor(private readonly props: LabOrderItemProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get labOrderId(): string { return this.props.labOrderId; }
  get status(): string { return this.props.status; }
  get result(): string | null | undefined { return this.props.result; }
  get resultValue(): string | null | undefined { return this.props.resultValue; }
  get unit(): string | null | undefined { return this.props.unit; }
  get referenceRange(): string | null | undefined { return this.props.referenceRange; }
  get reportedAt(): Date | null | undefined { return this.props.reportedAt; }
  get labTestCatalog(): LabTestCatalogProps | null | undefined { return this.props.labTestCatalog; }

  toJSON(): LabOrderItemProps {
    return { ...this.props };
  }
}

export interface RadiologyTestCatalogProps {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  modality?: string | null | undefined;
  price: any;
  bodySite?: string | null | undefined;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null | undefined;
}

export class RadiologyTestCatalogEntity {
  constructor(private readonly props: RadiologyTestCatalogProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get code(): string { return this.props.code; }
  get name(): string { return this.props.name; }
  get modality(): string | null | undefined { return this.props.modality; }
  get price(): number { return Number(this.props.price) || 0; }
  get bodySite(): string | null | undefined { return this.props.bodySite; }

  toJSON(): RadiologyTestCatalogProps {
    return { ...this.props, price: Number(this.props.price) || 0 };
  }
}

export interface RadiologyOrderItemProps {
  id: string;
  tenantId: string;
  radiologyOrderId: string;
  radiologyTestCatalogId: string;
  radiologyTestCatalog?: RadiologyTestCatalogProps | null | undefined;
  status: string;
  resultSummary?: string | null | undefined;
  reportUrl?: string | null | undefined;
  reportedAt?: Date | null | undefined;
  createdAt: Date;
  updatedAt: Date;
}

export class RadiologyOrderItemEntity {
  constructor(private readonly props: RadiologyOrderItemProps) {}

  get id(): string { return this.props.id; }
  get tenantId(): string { return this.props.tenantId; }
  get radiologyOrderId(): string { return this.props.radiologyOrderId; }
  get status(): string { return this.props.status; }
  get resultSummary(): string | null | undefined { return this.props.resultSummary; }
  get reportUrl(): string | null | undefined { return this.props.reportUrl; }
  get reportedAt(): Date | null | undefined { return this.props.reportedAt; }
  get radiologyTestCatalog(): RadiologyTestCatalogProps | null | undefined { return this.props.radiologyTestCatalog; }

  toJSON(): RadiologyOrderItemProps {
    return { ...this.props };
  }
}
