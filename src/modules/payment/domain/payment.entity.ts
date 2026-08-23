import { v7 as uuidv7 } from "uuid";
import { customAlphabet } from "nanoid";
import {
  PaymentMethod,
  PaymentProvider,
  PaymentStatus,
} from "../../../generated/prisma/enums";

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const randomSuffix = customAlphabet(ALPHABET, 6);

export function generateInternalRef(context: "SUB" | "INV"): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `PAY-${context}-${yy}${mm}${dd}-${randomSuffix()}`;
}

export interface PaymentProps {
  id: string;
  tenantId: string;
  invoiceId: string | null;
  locationId: string | null;
  patientId: string | null;
  subscriptionId: string | null;
  internalRef: string;
  providerTransactionRef: string | null;
  provider: PaymentProvider | null;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod | null;
  paidAt: Date | null;
  refundedAmount: number | null;
  refundReason: string | null;
  refundedAt: Date | null;
  webhookEventId: string | null;
  createdById: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  renewalKey: string | null;
}

export class Payment {
  private constructor(private props: PaymentProps) {}

  static create(input: {
    tenantId: string;
    invoiceId?: string;
    locationId?: string;
    patientId?: string;
    subscriptionId?: string;
    context: "SUB" | "INV";
    provider: PaymentProvider;
    amount: number;
    currency: string;
    createdById?: string;
    renewalKey?: string;
  }): Payment {
    const now = new Date();
    return new Payment({
      id: uuidv7(),
      tenantId: input.tenantId,
      invoiceId: input.invoiceId ?? null,
      locationId: input.locationId ?? null,
      patientId: input.patientId ?? null,
      subscriptionId: input.subscriptionId ?? null,
      internalRef: generateInternalRef(input.context),
      providerTransactionRef: null,
      provider: input.provider,
      amount: input.amount,
      currency: input.currency,
      status: "PENDING",
      method: null,
      paidAt: null,
      refundedAmount: null,
      refundReason: null,
      refundedAt: null,
      webhookEventId: null,
      createdById: input.createdById ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      renewalKey: input.renewalKey ?? null,
    });
  }

  static reconstitute(props: PaymentProps): Payment {
    return new Payment(props);
  }

  get id(): string {
    return this.props.id;
  }
  get internalRef(): string {
    return this.props.internalRef;
  }
  get status(): PaymentStatus {
    return this.props.status;
  }
  get subscriptionId(): string | null {
    return this.props.subscriptionId;
  }
  get amount(): number {
    return this.props.amount;
  }

  markProcessing(providerTransactionRef: string): void {
    this.props.providerTransactionRef = providerTransactionRef;
    this.props.status = "PROCESSING";
    this.props.updatedAt = new Date();
  }

  markSucceeded(input: {
    method?: PaymentMethod;
    paidAt: Date;
    webhookEventId?: string;
  }): void {
    this.props.status = "SUCCEEDED";
    this.props.method = input.method ?? this.props.method;
    this.props.paidAt = input.paidAt;
    if (input.webhookEventId) this.props.webhookEventId = input.webhookEventId;
    this.props.updatedAt = new Date();
  }

  markFailed(webhookEventId?: string): void {
    this.props.status = "FAILED";
    if (webhookEventId) this.props.webhookEventId = webhookEventId;
    this.props.updatedAt = new Date();
  }

  refund(input: { amount: number; reason?: string }): void {
    this.props.refundedAmount = input.amount;
    this.props.refundReason = input.reason ?? null;
    this.props.refundedAt = new Date();
    this.props.status =
      input.amount >= this.props.amount ? "REFUNDED" : "PARTIALLY_REFUNDED";
    this.props.updatedAt = new Date();
  }

  toProps(): Readonly<PaymentProps> {
    return this.props;
  }
}
