import { prisma } from '../../../shared/kernel/prisma';
import { runWithTenantContext } from '../../../shared/kernel/tenantContext';
// This runs inside an event handler, outside the original HTTP request's
// async context — so it re-establishes tenant context from the event
// payload rather than relying on currentTenantId() still being set.
export async function generateInvoiceForEncounter(payload) {
    await runWithTenantContext({ tenantId: payload.tenantId }, async () => {
        const invoiceNo = `INV-${Date.now()}`;
        await prisma.invoice.create({
            data: {
                tenantId: payload.tenantId,
                patientId: payload.patientId,
                invoiceNo,
                status: 'DRAFT',
            },
        });
    });
}
//# sourceMappingURL=generateInvoiceForEncounter.usecase.js.map