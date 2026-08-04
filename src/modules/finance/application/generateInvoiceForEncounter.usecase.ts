import { prisma } from '../../../shared/kernel/prisma';
import { runWithTenantContext } from '../../../shared/kernel/tenantContext';
import { DomainEvents } from '../../../shared/kernel/eventBus';

// This runs inside an event handler, outside the original HTTP request's
// async context — so it re-establishes tenant context from the event
// payload rather than relying on currentTenantId() still being set.
export async function generateInvoiceForEncounter(
  payload: DomainEvents['encounter.closed'],
): Promise<void> {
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
