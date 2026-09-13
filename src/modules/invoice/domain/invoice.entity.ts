import { v7 as uuidv7 } from "uuid";
import { InvoiceStatus, Currency } from "../../../generated/prisma/enums";
import {
  InvalidInvoiceStatusTransitionError,
  InvoiceAlreadyPaidError,
  InvoiceVoidedError,
} from "./invoice.errors";

export interface InvoiceItemProps {
  id: string;
  tenantId: string;
  invoiceId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  itemType: string | null;
  createdAt: Date;
  deletedAt: Date | null;
}

export interface InvoiceProps {
  id: string;
  tenantId: string;
  patientId: string | null;
  locationId: string | null;
  subscriptionId: string | null;
  invoiceNo: string;
  status: InvoiceStatus;
  currency: Currency;
  subTotal: number;
  taxTotal: number;
  discountTotal: number;
  grandTotal: number;
  balanceDue: number;
  issuedAt: Date;
  dueAt: Date | null;
  notes: string | null;
  createdById: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  items?: InvoiceItemProps[];
  patient?: any;
  location?: any;
  payments?: any[];
  createdBy?: any;
}

export class Invoice {
  private constructor(private props: InvoiceProps) {}

  static create(input: {
    tenantId: string;
    invoiceNo: string;
    patientId?: string | null | undefined;
    locationId?: string | null | undefined;
    subscriptionId?: string | null | undefined;
    currency?: Currency | undefined;
    taxTotal?: number | undefined;
    discountTotal?: number | undefined;
    issuedAt?: Date | undefined;
    dueAt?: Date | null | undefined;
    notes?: string | null | undefined;
    createdById?: string | null | undefined;
    items: {
      description: string;
      quantity: number;
      unitPrice: number;
      itemType?: string | null | undefined;
    }[];
  }): Invoice {
    const now = new Date();
    const invoiceId = uuidv7();
    const currency = input.currency ?? "USD";
    const tax = input.taxTotal ?? 0;
    const discount = input.discountTotal ?? 0;

    let subTotal = 0;
    const items: InvoiceItemProps[] = input.items.map((item) => {
      const lineTotal = Math.round(item.quantity * item.unitPrice);
      subTotal += lineTotal;
      return {
        id: uuidv7(),
        tenantId: input.tenantId,
        invoiceId,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal,
        itemType: item.itemType ?? null,
        createdAt: now,
        deletedAt: null,
      };
    });

    const grandTotal = Math.max(0, subTotal + tax - discount);
    const balanceDue = grandTotal;

    return new Invoice({
      id: invoiceId,
      tenantId: input.tenantId,
      patientId: input.patientId ?? null,
      locationId: input.locationId ?? null,
      subscriptionId: input.subscriptionId ?? null,
      invoiceNo: input.invoiceNo,
      status: "DRAFT",
      currency,
      subTotal,
      taxTotal: tax,
      discountTotal: discount,
      grandTotal,
      balanceDue,
      issuedAt: input.issuedAt ? new Date(input.issuedAt) : now,
      dueAt: input.dueAt ? new Date(input.dueAt) : null,
      notes: input.notes ?? null,
      createdById: input.createdById ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      items,
    });
  }

  static reconstitute(props: InvoiceProps): Invoice {
    return new Invoice(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get invoiceNo(): string {
    return this.props.invoiceNo;
  }
  get patientId(): string | null {
    return this.props.patientId;
  }
  get status(): InvoiceStatus {
    return this.props.status;
  }
  get grandTotal(): number {
    return this.props.grandTotal;
  }
  get balanceDue(): number {
    return this.props.balanceDue;
  }
  get items(): InvoiceItemProps[] {
    return this.props.items ?? [];
  }
  get isPaid(): boolean {
    return this.props.status === "PAID" || this.props.balanceDue <= 0;
  }
  get isVoid(): boolean {
    return this.props.status === "VOID";
  }

  markPending(): void {
    if (this.props.status === "VOID") {
      throw new InvoiceVoidedError();
    }
    if (this.props.status === "PAID") {
      throw new InvoiceAlreadyPaidError();
    }
    this.props.status = "PENDING";
    this.props.updatedAt = new Date();
  }

  recordPayment(paidAmount: number): void {
    if (this.props.status === "VOID") {
      throw new InvoiceVoidedError();
    }
    if (this.props.status === "PAID") {
      throw new InvoiceAlreadyPaidError();
    }

    const newBalance = Math.max(0, this.props.balanceDue - paidAmount);
    this.props.balanceDue = newBalance;

    if (newBalance === 0) {
      this.props.status = "PAID";
    } else {
      this.props.status = "PARTIALLY_PAID";
    }
    this.props.updatedAt = new Date();
  }

  void(reason?: string): void {
    if (this.props.status === "PAID") {
      throw new InvalidInvoiceStatusTransitionError(
        this.props.status,
        "VOID",
      );
    }
    this.props.status = "VOID";
    if (reason) {
      this.props.notes = this.props.notes
        ? `${this.props.notes} | Void Reason: ${reason}`
        : `Void Reason: ${reason}`;
    }
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<InvoiceProps> {
    return this.props;
  }
}
