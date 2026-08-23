import { PaymentMethod, PaymentProvider, PaymentStatus } from "../../../generated/prisma/enums";
export declare function generateInternalRef(context: "SUB" | "INV"): string;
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
export declare class Payment {
    private props;
    private constructor();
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
    }): Payment;
    static reconstitute(props: PaymentProps): Payment;
    get id(): string;
    get internalRef(): string;
    get status(): PaymentStatus;
    get subscriptionId(): string | null;
    get amount(): number;
    markProcessing(providerTransactionRef: string): void;
    markSucceeded(input: {
        method?: PaymentMethod;
        paidAt: Date;
        webhookEventId?: string;
    }): void;
    markFailed(webhookEventId?: string): void;
    refund(input: {
        amount: number;
        reason?: string;
    }): void;
    toProps(): Readonly<PaymentProps>;
}
//# sourceMappingURL=payment.entity.d.ts.map