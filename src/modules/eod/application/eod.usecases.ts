// src/modules/eod/application/eod.usecases.ts
import { PaginatedEodProps, ShiftEodReportProps } from "../domain/eod.entity";
import {
  CreateEodReportInput,
  EodReportFilterInput,
  EodRepository,
  UpdateEodReportInput,
} from "../domain/eod.repository";

export class EodUseCases {
  constructor(private readonly eodRepo: EodRepository) { }

  async getEodReports(
    tenantId: string,
    filter: EodReportFilterInput,
  ): Promise<PaginatedEodProps> {
    return this.eodRepo.findEodReports({ ...filter, tenantId });
  }

  async getMyEodReports(
    tenantId: string,
    userId: string,
    filter?: Omit<EodReportFilterInput, "tenantId" | "userId">,
  ): Promise<PaginatedEodProps> {
    return this.eodRepo.findEodReports({
      ...filter,
      tenantId,
      userId,
    });
  }

  async getEodReportList(
    tenantId: string,
    filter: EodReportFilterInput,
  ): Promise<ShiftEodReportProps[]> {
    return this.eodRepo.findEodReportList({ ...filter, tenantId });
  }

  async getEodReportById(
    tenantId: string,
    id: string,
  ): Promise<ShiftEodReportProps> {
    const report = await this.eodRepo.findEodReportById(tenantId, id);
    if (!report) {
      throw new Error(`EOD report ${id} not found`);
    }
    return report;
  }

  async getEodReportByAttendanceId(
    tenantId: string,
    attendanceId: string,
  ): Promise<ShiftEodReportProps | null> {
    return this.eodRepo.findEodReportByAttendanceId(tenantId, attendanceId);
  }

  async createEodReport(
    tenantId: string,
    userId: string,
    data: Omit<CreateEodReportInput, "tenantId" | "userId">,
  ): Promise<ShiftEodReportProps> {
    if (data.attendanceId) {
      const existing = await this.eodRepo.findEodReportByAttendanceId(
        tenantId,
        data.attendanceId,
      );
      if (existing) {
        throw new Error(
          "An End of Day report has already been submitted for this attendance session.",
        );
      }
    }

    return this.eodRepo.createEodReport({
      ...data,
      tenantId,
      userId,
    });
  }

  async updateEodReport(
    tenantId: string,
    userId: string,
    id: string,
    data: UpdateEodReportInput,
  ): Promise<ShiftEodReportProps> {
    const report = await this.eodRepo.findEodReportById(tenantId, id);
    if (!report) throw new Error("EOD report not found");

    if (report.userId !== userId) {
      throw new Error("You can only edit your own End of Day report");
    }

    if (report.reviewStatus === "APPROVED") {
      throw new Error(
        "Cannot edit an EOD report that has already been approved by a supervisor",
      );
    }

    return this.eodRepo.updateEodReport(tenantId, id, data);
  }

  async reviewEodReport(
    tenantId: string,
    supervisorUserId: string,
    id: string,
    status: "APPROVED" | "CHANGES_REQUESTED",
    supervisorFeedback?: string,
  ): Promise<ShiftEodReportProps> {
    return this.eodRepo.reviewEodReport(
      tenantId,
      id,
      supervisorUserId,
      status,
      supervisorFeedback,
    );
  }

  async deleteEodReport(tenantId: string, id: string): Promise<boolean> {
    return this.eodRepo.deleteEodReport(tenantId, id);
  }

  async canSubmitEod(
    tenantId: string,
    userId: string,
    date?: string | Date,
  ): Promise<{
    canSubmit: boolean;
    reason?: string | undefined;
    hasActiveSession: boolean;
    hasPendingShifts: boolean;
    alreadySubmitted: boolean;
  }> {
    return this.eodRepo.canSubmitEod(tenantId, userId, date);
  }
}
