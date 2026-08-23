import { Payment } from "./payment.entity";
export interface PaymentRepository {
    create(payment: Payment): Promise<Payment>;
    update(payment: Payment): Promise<Payment>;
    findById(id: string, tenantId: string): Promise<Payment | null>;
    findByInternalRef(internalRef: string, tenantId: string): Promise<Payment | null>;
    findByProviderTransactionRef(provider: string, providerTransactionRef: string): Promise<Payment | null>;
    findByInternalRefUnscoped(internalRef: string): Promise<Payment | null>;
}
//# sourceMappingURL=payment.repository.d.ts.map