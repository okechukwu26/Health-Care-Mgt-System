import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { staffCredentialRepo, staffProfileRepo } from "../repo";
import { UploadCredentialUsecase } from "./application/uploadCredential.usecase";
import { ReviewCredentialUsecase } from "./application/reviewCredential.usecase";
import { GetCredentialsUsecase } from "./application/getCredentials.usecase";
import { DeleteCredentialUsecase } from "./application/deleteCredential.usecase";
import {
  uploadCredentialSchema,
  uploadMyCredentialSchema,
  reviewCredentialSchema,
  listCredentialsQuerySchema,
} from "./validation";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { db } from "../../shared/kernel/prisma";
import { ForbiddenError, NotFoundError } from "../../errors";
import { RoleCode } from "../role/roleEnum";

const router = Router();

const uploadUsecase = new UploadCredentialUsecase(staffCredentialRepo);
const reviewUsecase = new ReviewCredentialUsecase(staffCredentialRepo);
const getUsecase = new GetCredentialsUsecase(staffCredentialRepo);
const deleteUsecase = new DeleteCredentialUsecase(staffCredentialRepo);

function isPrivilegedAuth(auth: AuthContext): boolean {
  const flatRole = (auth.roles || []).flatMap((item) => [item.code, item.name]);
  return Boolean(
    auth.isSuperAdmin ||
      auth.membershipType === "OWNER" ||
      flatRole.includes(RoleCode.SUPER_ADMIN) ||
      flatRole.includes("SUPER_ADMIN") ||
      flatRole.includes("SUPER ADMIN") ||
      flatRole.includes("OWNER"),
  );
}

async function hasAnyTenantPermission(
  auth: AuthContext,
  codes: PermissionCode[],
): Promise<boolean> {
  if (isPrivilegedAuth(auth)) return true;
  const role = await db().role.findFirst({
    where: {
      tenantId: auth.tenantId,
      membershipRoles: { some: { membershipId: auth.membershipId } },
      rolePermissions: {
        some: {
          permission: { code: { in: codes } },
        },
      },
    },
    select: { id: true },
  });
  return Boolean(role);
}

/**
 * GET /api/v1/staff-credentials/me
 * List credentials belonging to the authenticated staff member
 */
router.get("/me", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId, membershipId } = req.auth as AuthContext;
    const profile = await staffProfileRepo.findByMembershipId(
      membershipId,
      tenantId,
    );
    if (!profile) {
      throw new NotFoundError("Staff profile not found for your account");
    }

    const data = await getUsecase.getByStaffProfile(profile.id, tenantId);
    successHandler(res, {
      data,
      message: "Credentials retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/v1/staff-credentials/me
 * Upload a credential for the authenticated staff member
 */
router.post(
  "/me",
  validate({ body: uploadMyCredentialSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;
      const profile = await staffProfileRepo.findByMembershipId(
        membershipId,
        tenantId,
      );
      if (!profile) {
        throw new NotFoundError("Staff profile not found for your account");
      }

      const parsed = uploadMyCredentialSchema.parse(req.body);
      const data = await uploadUsecase.execute({
        staffProfileId: profile.id,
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
        message: "Credential uploaded successfully and pending approval",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * POST /api/v1/staff-credentials
 * Upload a new staff credential (self-service OR StaffCredentialUpload permission)
 */
router.post(
  "/",
  validate({ body: uploadCredentialSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const parsed = uploadCredentialSchema.parse(req.body);

      const ownProfile = await staffProfileRepo.findByMembershipId(
        auth.membershipId,
        auth.tenantId,
      );
      const isSelf = ownProfile?.id === parsed.staffProfileId;

      if (
        !isSelf &&
        !(await hasAnyTenantPermission(auth, [
          PermissionCode.StaffCredentialUpload,
          PermissionCode.StaffProfileUpdate,
        ]))
      ) {
        throw new ForbiddenError(
          "You do not have permission to upload credentials for other staff",
        );
      }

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
        tenantId: auth.tenantId,
      });
      successHandler(res, {
        data,
        message: "Credential uploaded successfully and pending approval",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * GET /api/v1/staff-credentials/staff/:staffProfileId
 * Get all credentials for a staff member (self OR StaffCredentialRead/Approve/StaffProfileRead/Update)
 */
router.get(
  "/staff/:staffProfileId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const { staffProfileId } = req.params as { staffProfileId: string };

      const ownProfile = await staffProfileRepo.findByMembershipId(
        auth.membershipId,
        auth.tenantId,
      );
      const isSelf = ownProfile?.id === staffProfileId;

      if (
        !isSelf &&
        !(await hasAnyTenantPermission(auth, [
          PermissionCode.StaffCredentialRead,
          PermissionCode.StaffCredentialApprove,
          PermissionCode.StaffProfileRead,
          PermissionCode.StaffProfileUpdate,
        ]))
      ) {
        throw new ForbiddenError(
          "You do not have permission to view this staff member's credentials",
        );
      }

      const data = await getUsecase.getByStaffProfile(
        staffProfileId,
        auth.tenantId,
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
 * Get credentials for approval queue (filterable by status, defaults to PENDING)
 */
router.get(
  "/pending",
  validatePermission(PermissionCode.StaffCredentialApprove),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { page, limit, status } = listCredentialsQuerySchema.parse(req.query);

      const data = await getUsecase.getByTenant(
        tenantId,
        page,
        limit,
        status === "ALL" ? undefined : status,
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
 * PATCH /api/v1/staff-credentials/:id/review
 * Approve or reject a staff credential (strictly requires StaffCredentialApprove)
 */
router.patch(
  "/:id/review",
  validatePermission(PermissionCode.StaffCredentialApprove),
  validate({ body: reviewCredentialSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const { id } = req.params as { id: string };
      const parsed = reviewCredentialSchema.parse(req.body);

      const data = await reviewUsecase.execute({
        credentialId: id,
        tenantId: auth.tenantId,
        reviewerMembershipId: auth.membershipId,
        canSelfApprove: isPrivilegedAuth(auth),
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
 * Delete own pending/rejected credential, or with StaffCredentialUpload permission
 */
router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const auth = req.auth as AuthContext;
      const { id } = req.params as { id: string };

      const existing = await staffCredentialRepo.findById(id, auth.tenantId);
      if (!existing) {
        throw new NotFoundError("Staff credential not found");
      }

      const isSelf = existing.staffProfile?.membershipId === auth.membershipId;
      if (
        !isSelf &&
        !(await hasAnyTenantPermission(auth, [
          PermissionCode.StaffCredentialUpload,
          PermissionCode.StaffProfileUpdate,
        ]))
      ) {
        throw new ForbiddenError(
          "You do not have permission to delete this credential",
        );
      }

      await deleteUsecase.execute({ credentialId: id, tenantId: auth.tenantId });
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
