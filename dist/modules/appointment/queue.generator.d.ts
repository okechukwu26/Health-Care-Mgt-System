/**
 * Atomically generates the next queue number for a tenant+location+day.
 * Same pattern as generateMrn — Prisma's { increment: 1 } compiles to a
 * single atomic UPDATE, so concurrent check-ins can't collide on the
 * same queue number.
 */
export declare function generateQueueNumber(tenantId: string, locationId: string, date?: Date): Promise<number>;
//# sourceMappingURL=queue.generator.d.ts.map