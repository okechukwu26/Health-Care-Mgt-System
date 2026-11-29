import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { staffCredentialRepo } from "../repo";
import { UploadCredentialUsecase } from "./application/uploadCredential.usecase";
import { ReviewCredentialUsecase } from "./application/reviewCredential.usecase";
import { GetCredentialsUsecase } from "./application/getCredentials.usecase";
import { DeleteCredentialUsecase } from "./application/deleteCredential.usecase";
import {
  uploadCredentialSchema,
  reviewCredentialSchema,
  paginationSchema,
} from "./validation";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";

const router = Router();

const uploadUsecase = new UploadCredentialUsecase(staffCredentialRepo);
const reviewUsecase = new ReviewCredentialUsecase(staffCredentialRepo);
const getUsecase = new GetCredentialsUsecase(staffCredentialRepo);
const deleteUsecase = new DeleteCredentialUsecase(staffCredentialRepo);

/**
 * POST /api/v1/staff-credentials
 * Upload a new staff credential
 */
router.post(
  "/",
  validatePermission(PermissionCode.StaffCredentialUpload),
  validate({ body: uploadCredentialSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const parsed = uploadCredentialSchema.parse(req.body);

      const data = await uploadUsecase.execute({
        staffProfileId: parsed.staffProfileId,
        type: parsed.type,
        title: parsed.title,
        description: parsed.description,
        fileUrl: parsed.fileUrl,
        fileKey: parsed.fileKey,
        issuedBy: parsed.issuedBy,
        issuedDate: parsed.issuedDate,
        expiryDate: parsed.expiryDate,
        tenantId,
      });
      successHandler(res, {
        data,
        message: "Credential uploaded successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * GET /api/v1/staff-credentials/staff/:staffProfileId
 * Get all credentials for a staff member
 */
router.get(
  "/staff/:staffProfileId",
  validatePermission(PermissionCode.StaffCredentialRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { staffProfileId } = req.params as { staffProfileId: string };

      const data = await getUsecase.getByStaffProfile(
        staffProfileId,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "Credentials retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * GET /api/v1/staff-credentials/pending
 * Get all pending credentials for the tenant (for approvers)
 */
router.get(
  "/pending",
  validatePermission(PermissionCode.StaffCredentialApprove),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { page, limit } = paginationSchema.parse(req.query);

      const data = await getUsecase.getPending(tenantId, page, limit);
      successHandler(res, {
        data,
        message: "Pending credentials retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * PATCH /api/v1/staff-credentials/:id/review
 * Approve or reject a staff credential
 */
router.patch(
  "/:id/review",
  validatePermission(PermissionCode.StaffCredentialApprove),
  validate({ body: reviewCredentialSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };
      const parsed = reviewCredentialSchema.parse(req.body);

      const data = await reviewUsecase.execute({
        credentialId: id,
        tenantId,
        reviewerMembershipId: membershipId,
        action: parsed.action,
        rejectionReason: parsed.rejectionReason,
      });
      successHandler(res, {
        data,
        message: `Credential ${parsed.action}d successfully`,
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * DELETE /api/v1/staff-credentials/:id
 * Delete a pending credential
 */
router.delete(
  "/:id",
  validatePermission(PermissionCode.StaffCredentialUpload),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      await deleteUsecase.execute({ credentialId: id, tenantId });
      successHandler(res, {
        data: null,
        message: "Credential deleted successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as StaffCredentialRouter };
