import { InvoiceStatus } from "../../../generated/prisma/enums";
import { PaginatedResult } from "../../../shared/pagination";
import { Invoice, InvoiceProps } from "./invoice.entity";

export interface InvoiceFilters {
  status?: InvoiceStatus | undefined;
  patientId?: string | undefined;
  locationId?: string | undefined;
  search?: string | undefined;
  startDate?: Date | undefined;
  endDate?: Date | undefined;
  minAmount?: number | undefined;
  maxAmount?: number | undefined;
}

export interface RevenueMetricsResult {
  currentMonthTotal: number;
  previousMonthTotal: number;
  percentChange: number;
  currency: string;
  dailyTrend: {
    date: string;
    total: number;
  }[];
}

export interface InvoiceStatsResult {
  totalInvoiced: number;
  totalPaid: number;
  totalOutstanding: number;
  invoiceCount: number;
  paidCount: number;
  pendingCount: number;
  overdueCount: number;
  voidCount: number;
}

export interface IInvoiceRepository {
  save(invoice: Invoice): Promise<Invoice>;
  findById(id: string, tenantId: string): Promise<Invoice | null>;
  findByInvoiceNo(invoiceNo: string, tenantId: string): Promise<Invoice | null>;
  findAll(
    tenantId: string,
    filters: InvoiceFilters,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<InvoiceProps>>;
  getNextInvoiceNumber(tenantId: string): Promise<string>;
  getRevenueMetrics(tenantId: string): Promise<RevenueMetricsResult>;
  getInvoiceStats(tenantId: string): Promise<InvoiceStatsResult>;
}
