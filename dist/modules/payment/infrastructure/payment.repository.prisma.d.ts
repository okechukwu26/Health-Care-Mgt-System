import { Payment } from "../domain/payment.entity";
import { PaymentRepository } from "../domain/payment.repository";
export declare class PrismaPaymentRepository implements PaymentRepository {
    create(payment: Payment): Promise<Payment>;
    update(payment: Payment): Promise<Payment>;
    findById(id: string, tenantId: string): Promise<Payment | null>;
    findByInternalRef(internalRef: string, tenantId: string): Promise<Payment | null>;
    findByProviderTransactionRef(provider: string, providerTransactionRef: string): Promise<Payment | null>;
    findByInternalRefUnscoped(internalRef: string): Promise<Payment | null>;
    private toDomain;
}
//# sourceMappingURL=payment.repository.prisma.d.ts.map