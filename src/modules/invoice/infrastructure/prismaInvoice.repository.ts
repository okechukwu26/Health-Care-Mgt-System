import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { Invoice, InvoiceProps } from "../domain/invoice.entity";
import {
  IInvoiceRepository,
  InvoiceFilters,
  RevenueMetricsResult,
  InvoiceStatsResult,
} from "../domain/invoice.repository";

export class PrismaInvoiceRepository implements IInvoiceRepository {
  private toDomain(row: any): Invoice {
    return Invoice.reconstitute({
      id: row.id,
      tenantId: row.tenantId,
      patientId: row.patientId ?? null,
      locationId: row.locationId ?? null,
      subscriptionId: row.subscriptionId ?? null,
      invoiceNo: row.invoiceNo,
      status: row.status,
      currency: row.currency,
      subTotal: Number(row.subTotal),
      taxTotal: Number(row.taxTotal),
      discountTotal: Number(row.discountTotal),
      grandTotal: Number(row.grandTotal),
      balanceDue: Number(row.balanceDue),
      issuedAt: row.issuedAt,
      dueAt: row.dueAt ?? null,
      notes: row.notes ?? null,
      createdById: row.createdById ?? null,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt ?? null,
      items: row.items
        ? row.items.map((i: any) => ({
            id: i.id,
            tenantId: i.tenantId,
            invoiceId: i.invoiceId,
            description: i.description,
            quantity: Number(i.quantity),
            unitPrice: Number(i.unitPrice),
            lineTotal: Number(i.lineTotal),
            itemType: i.itemType ?? null,
            createdAt: i.createdAt,
            deletedAt: i.deletedAt ?? null,
          }))
        : [],
      patient: row.patient ?? null,
      location: row.location ?? null,
      payments: row.payments
        ? row.payments.map((p: any) => ({
            id: p.id,
            amount: Number(p.amount),
            status: p.status,
            paymentMethod: p.method,
            paidAt: p.paidAt,
          }))
        : [],
      createdBy: row.createdBy ?? null,
    });
  }

  private defaultIncludes() {
    return {
      items: {
        where: { deletedAt: null },
      },
      patient: {
        select: {
          id: true,
          medicalRecordNo: true,
          firstName: true,
          lastName: true,
          phone: true,
        },
      },
      location: {
        select: {
          id: true,
          name: true,
        },
      },
      payments: {
        select: {
          id: true,
          amount: true,
          status: true,
          method: true,
          paidAt: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    };
  }

  async save(invoice: Invoice): Promise<Invoice> {
    const props = invoice.toProps();
    const prisma = db();

    const row = await prisma.invoice.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        patientId: props.patientId,
        locationId: props.locationId,
        subscriptionId: props.subscriptionId,
        invoiceNo: props.invoiceNo,
        status: props.status,
        currency: props.currency,
        subTotal: props.subTotal,
        taxTotal: props.taxTotal,
        discountTotal: props.discountTotal,
        grandTotal: props.grandTotal,
        balanceDue: props.balanceDue,
        issuedAt: props.issuedAt,
        dueAt: props.dueAt,
        notes: props.notes,
        createdById: props.createdById,
        items: {
          create: (props.items ?? []).map((item) => ({
            id: item.id,
            tenantId: props.tenantId,
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
            itemType: item.itemType,
          })),
        },
      },
      update: {
        status: props.status,
        balanceDue: props.balanceDue,
        notes: props.notes,
        dueAt: props.dueAt,
        updatedAt: props.updatedAt,
        deletedAt: props.deletedAt,
      },
      include: this.defaultIncludes(),
    });

    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<Invoice | null> {
    const prisma = db();
    const row = await prisma.invoice.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findByInvoiceNo(
    invoiceNo: string,
    tenantId: string,
  ): Promise<Invoice | null> {
    const prisma = db();
    const row = await prisma.invoice.findFirst({
      where: { invoiceNo, tenantId, deletedAt: null },
      include: this.defaultIncludes(),
    });
    return row ? this.toDomain(row) : null;
  }

  async findAll(
    tenantId: string,
    filters: InvoiceFilters,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<InvoiceProps>> {
    const where: any = {
      tenantId,
      deletedAt: null,
    };

    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.patientId) {
      where.patientId = filters.patientId;
    }
    if (filters.locationId) {
      where.locationId = filters.locationId;
    }
    if (filters.startDate || filters.endDate) {
      where.issuedAt = {};
      if (filters.startDate) {
        where.issuedAt.gte = filters.startDate;
      }
      if (filters.endDate) {
        where.issuedAt.lte = filters.endDate;
      }
    }
    if (filters.minAmount !== undefined || filters.maxAmount !== undefined) {
      where.grandTotal = {};
      if (filters.minAmount !== undefined) {
        where.grandTotal.gte = filters.minAmount;
      }
      if (filters.maxAmount !== undefined) {
        where.grandTotal.lte = filters.maxAmount;
      }
    }
    if (filters.search) {
      where.OR = [
        { invoiceNo: { contains: filters.search, mode: "insensitive" } },
        {
          patient: {
            OR: [
              { firstName: { contains: filters.search, mode: "insensitive" } },
              { lastName: { contains: filters.search, mode: "insensitive" } },
              { medicalRecordNo: { contains: filters.search, mode: "insensitive" } },
            ],
          },
        },
      ];
    }


    const paginated = await paginate<any>("invoice", {
      where,
      include: this.defaultIncludes(),
      orderBy: { issuedAt: "desc" },
      page,
      limit,
    });

    return {
      ...paginated,
      result: paginated.result.map((r) => this.toDomain(r).toProps()),
    };
  }

  async getNextInvoiceNumber(tenantId: string): Promise<string> {
    const prisma = db();
    const count = await prisma.invoice.count({
      where: { tenantId },
    });
    const now = new Date();
    const yearMonth = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
    const sequence = String(count + 1).padStart(5, "0");
    return `INV-${yearMonth}-${sequence}`;
  }

  async getRevenueMetrics(tenantId: string): Promise<RevenueMetricsResult> {
    const prisma = db();
    const now = new Date();
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const [currentMonthAgg, prevMonthAgg, dailyRows] = await Promise.all([
      prisma.invoice.aggregate({
        where: {
          tenantId,
          deletedAt: null,
          status: { in: ["PAID", "PARTIALLY_PAID"] },
          issuedAt: { gte: startOfCurrentMonth },
        },
        _sum: { grandTotal: true, balanceDue: true },
      }),
      prisma.invoice.aggregate({
        where: {
          tenantId,
          deletedAt: null,
          status: { in: ["PAID", "PARTIALLY_PAID"] },
          issuedAt: { gte: startOfPrevMonth, lt: startOfCurrentMonth },
        },
        _sum: { grandTotal: true, balanceDue: true },
      }),
      prisma.$queryRaw<{ date: Date; total: bigint }[]>`
        SELECT DATE(issuedAt) as date, SUM(grandTotal - balanceDue) as total
        FROM Invoice
        WHERE tenantId = ${tenantId}
          AND status IN ('PAID', 'PARTIALLY_PAID')
          AND issuedAt >= DATE_SUB(NOW(), INTERVAL 30 DAY)
        GROUP BY DATE(issuedAt)
        ORDER BY date ASC
      `,
    ]);

    const currentGrand = Number(currentMonthAgg._sum.grandTotal ?? 0);
    const currentBalance = Number(currentMonthAgg._sum.balanceDue ?? 0);
    const currentMonthTotal = Math.max(0, currentGrand - currentBalance);

    const prevGrand = Number(prevMonthAgg._sum.grandTotal ?? 0);
    const prevBalance = Number(prevMonthAgg._sum.balanceDue ?? 0);
    const previousMonthTotal = Math.max(0, prevGrand - prevBalance);

    const percentChange =
      previousMonthTotal > 0
        ? Math.round(
            ((currentMonthTotal - previousMonthTotal) / previousMonthTotal) *
              100,
          )
        : currentMonthTotal > 0
          ? 100
          : 0;

    const dailyTrend = dailyRows.map((r) => ({
      date: r.date.toISOString().slice(0, 10),
      total: Number(r.total),
    }));

    return {
      currentMonthTotal,
      previousMonthTotal,
      percentChange,
      currency: "USD",
      dailyTrend,
    };
  }

  async getInvoiceStats(tenantId: string): Promise<InvoiceStatsResult> {
    const prisma = db();

    const [allInvoices, totalAgg] = await Promise.all([
      prisma.invoice.findMany({
        where: { tenantId, deletedAt: null },
        select: { status: true, grandTotal: true, balanceDue: true },
      }),
      prisma.invoice.aggregate({
        where: { tenantId, deletedAt: null },
        _sum: { grandTotal: true, balanceDue: true },
      }),
    ]);

    const totalInvoiced = Number(totalAgg._sum.grandTotal ?? 0);
    const totalOutstanding = Number(totalAgg._sum.balanceDue ?? 0);
    const totalPaid = Math.max(0, totalInvoiced - totalOutstanding);

    let paidCount = 0;
    let pendingCount = 0;
    let overdueCount = 0;
    let voidCount = 0;

    for (const inv of allInvoices) {
      if (inv.status === "PAID") paidCount++;
      else if (inv.status === "PENDING" || inv.status === "PARTIALLY_PAID")
        pendingCount++;
      else if (inv.status === "OVERDUE") overdueCount++;
      else if (inv.status === "VOID") voidCount++;
    }

    return {
      totalInvoiced,
      totalPaid,
      totalOutstanding,
      invoiceCount: allInvoices.length,
      paidCount,
      pendingCount,
      overdueCount,
      voidCount,
    };
  }
}
