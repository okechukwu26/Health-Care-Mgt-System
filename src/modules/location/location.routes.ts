import { NextFunction, Request, Response, Router } from "express";
import { CreateLocationUseCase } from "./application/createLocation.usecase";
import {
  locationRepo,
  subscriptionEntitlementServiceRepo,
  tenantRepo,
} from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { GetAllLocationsUseCase } from "./application/getAllLocation.usecase";
import { GetLocationUseCase } from "./application/getLocation.usecase";
import { LocationStatus } from "../../generated/prisma/enums";
import { LocationUpdateUsecase } from "./application/updateLocation.usecase";

import {
  createLocationSchema,
  updateLocationSchema,
  updateLocationStatusSchema,
} from "./validation";
import { validate } from "../../shared/middleware/validate";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import {
  extractFileKey,
  extractFileUrl,
  getUploader,
  UploadProvider,
} from "../../config/upload";
import { parseFormDataBody } from "../../shared/middleware/parseFormDataBody";
import { LocationStatsUsecase } from "./application/locationStats.usecase";
import { uploadFilesToCloudinary } from "../../config/upload/cloudinaryUpload";
import { configs } from "../../config/app.config";

const router = Router();

const createLocationUseCase = new CreateLocationUseCase(
  tenantRepo,
  locationRepo,
  subscriptionEntitlementServiceRepo,
);
const getAllPaginatedLocation = new GetAllLocationsUseCase(locationRepo);
const getLocation = new GetLocationUseCase(locationRepo);
const locationUpdateCase = new LocationUpdateUsecase(locationRepo);
const locationStats = new LocationStatsUsecase(locationRepo);
/**
 * @openapi
 * /api/v1/locations:
 *   post:
 *     tags:
 *       - Location
 *     summary: Create a location
 *     description: >
 *       Creates a new location for the authenticated tenant, with optional
 *       image uploads. The tenant ID and membership ID are obtained from the
 *       authenticated user's access token and do not need to be provided in
 *       the request body.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - type
 *               - status
 *               - isOperational
 *               - country
 *             properties:
 *               parentLocationId:
 *                 type: string
 *                 example: cmj8x9k2a0001abc123def456
 *               name:
 *                 type: string
 *                 example: Lagos Headquarters
 *               type:
 *                 type: string
 *                 enum: [HEADQUARTERS, REGIONAL_OFFICE, HOSPITAL, CLINIC, SPECIALIST_CENTER, DIAGNOSTIC_CENTER, LABORATORY, PHARMACY, WAREHOUSE, ADMIN_OFFICE, OTHER]
 *                 example: HOSPITAL
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, INACTIVE, SUSPENDED, UNDER_MAINTENANCE, PENDING, CLOSED, ARCHIVED]
 *                 example: ACTIVE
 *               isOperational:
 *                 type: string
 *                 enum: ["true", "false"]
 *                 description: Sent as a string field in multipart form data
 *                 example: "true"
 *               country:
 *                 type: string
 *                 example: Nigeria
 *               stateProvince:
 *                 type: string
 *                 example: Lagos
 *               city:
 *                 type: string
 *                 example: Ikeja
 *               addressLine1:
 *                 type: string
 *                 example: 15 Allen Avenue
 *               addressLine2:
 *                 type: string
 *                 example: Ikeja GRA
 *               postalCode:
 *                 type: string
 *                 example: "100271"
 *               timezone:
 *                 type: string
 *                 example: Africa/Lagos
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *               latitude:
 *                 type: string
 *                 example: "6.6018"
 *               longitude:
 *                 type: string
 *                 example: "3.3515"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: location@example.com
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Optional location images (max 5, 5MB each)
 *     responses:
 *       201:
 *         description: Location created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: location created successfully
 *                 data:
 *                   type: object
 *                   nullable: true
 *       400:
 *         description: Invalid request or tenant not found.
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       409:
 *         description: A location with the provided code already exists.
 *       500:
 *         description: Internal server error.
 */

router.post(
  "/",
  // validatePermission(PermissionCode.OrgLocationCreate),
  getUploader().array("images", 5),
  parseFormDataBody,
  validate({ body: createLocationSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, membershipId } = req.auth as AuthContext;
      const files = (req.files as Express.Multer.File[]) ?? [];
      const provider = (configs.UPLOAD_PROVIDER as UploadProvider) || "s3";
      const images = await (async () => {
        if (provider === "cloudinary") {
          // Files are memory-buffered — push to Cloudinary now
          const uploaded = await uploadFilesToCloudinary(files);
          return uploaded.map((f) => ({
            url: f.url,
            fileName: f.originalName,
            mimeType: f.mimeType,
            size: f.size,
          }));
        }

        // S3: multer-s3 has already uploaded, files have `location` + `key`
        return files.map((file) => ({
          url: extractFileUrl(file),
          fileName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
        }));
      })();

      const payload = {
        ...req.body,
        tenantId,
        memberCreatedById: membershipId,
        images,
      };

      const data = await createLocationUseCase.execute(payload);
      successHandler(res, {
        data,
        message: "location created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/locations:
 *   get:
 *     tags:
 *       - Location
 *     summary: List locations
 *     description: >
 *       Returns a paginated list of locations for the authenticated tenant.
 *       The tenant ID is obtained from the authenticated user's access token
 *       and does not need to be provided in the request.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         required: false
 *         description: Page number to retrieve.
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         required: false
 *         description: Number of locations to return per page.
 *         example: 20
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         required: false
 *         description: Filters locations by name or code (case-insensitive partial match).
 *         example: Lagos
 *     responses:
 *       200:
 *         description: Locations retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: location return successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                       description: Number of locations in this page's result.
 *                       example: 20
 *                     totalInDb:
 *                       type: integer
 *                       description: Total number of matching locations across all pages.
 *                       example: 143
 *                     totalPages:
 *                       type: integer
 *                       description: Total number of pages available.
 *                       example: 8
 *                     result:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             example: cmj8x9k2a0001abc123def456
 *                           code:
 *                             type: string
 *                             example: LAG-HQ
 *                           name:
 *                             type: string
 *                             example: Lagos Headquarters
 *                           type:
 *                             type: string
 *                             enum:
 *                               - OFFICE
 *                               - WAREHOUSE
 *                               - SITE
 *                               - BRANCH
 *                             example: OFFICE
 *                           isOperational:
 *                             type: boolean
 *                             example: true
 *                           country:
 *                             type: string
 *                             example: Nigeria
 *                           stateProvince:
 *                             type: string
 *                             example: Lagos
 *                           city:
 *                             type: string
 *                             example: Ikeja
 *                           addressLine1:
 *                             type: string
 *                             example: 15 Allen Avenue
 *                           addressLine2:
 *                             type: string
 *                             example: Ikeja GRA
 *                           postalCode:
 *                             type: string
 *                             example: 100271
 *                           timezone:
 *                             type: string
 *                             example: Africa/Lagos
 *                           phone:
 *                             type: string
 *                             example: "+2348012345678"
 *                           email:
 *                             type: string
 *                             format: email
 *                             example: location@example.com
 *                           latitude:
 *                             type: number
 *                             format: double
 *                             example: 6.6018
 *                           longitude:
 *                             type: number
 *                             format: double
 *                             example: 3.3515
 *                           parentLocationId:
 *                             type: string
 *                             nullable: true
 *                             example: cmj8x9k2a0001abc123def456
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       500:
 *         description: Internal server error.
 */
router.get(
  "/",
  // validatePermission(PermissionCode.OrgLocationRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, search, status } = req.query as unknown as {
        page: number;
        limit: number;
        search: string;
        status: LocationStatus;
      };
      const { tenantId } = req.auth as AuthContext;
      const data = await getAllPaginatedLocation.execute({
        page: Number(page),
        limit: Number(limit),
        search,
        tenantId,
        status,
      });
      successHandler(res, {
        data,
        message: "location return successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/locations/{locationId}:
 *   get:
 *     tags:
 *       - Location
 *     summary: Get a single location
 *     description: >
 *       Returns a single location by ID, scoped to the authenticated tenant.
 *       The tenant ID is obtained from the authenticated user's access token
 *       and does not need to be provided in the request.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: locationId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the location to retrieve.
 *         example: cmj8x9k2a0001abc123def456
 *     responses:
 *       200:
 *         description: Location retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: location returned successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: cmj8x9k2a0001abc123def456
 *                     code:
 *                       type: string
 *                       example: LAG-HQ
 *                     name:
 *                       type: string
 *                       example: Lagos Headquarters
 *                     type:
 *                       type: string
 *                       enum:
 *                         - OFFICE
 *                         - WAREHOUSE
 *                         - SITE
 *                         - BRANCH
 *                       example: OFFICE
 *                     isOperational:
 *                       type: boolean
 *                       example: true
 *                     country:
 *                       type: string
 *                       example: Nigeria
 *                     stateProvince:
 *                       type: string
 *                       example: Lagos
 *                     city:
 *                       type: string
 *                       example: Ikeja
 *                     addressLine1:
 *                       type: string
 *                       example: 15 Allen Avenue
 *                     addressLine2:
 *                       type: string
 *                       example: Ikeja GRA
 *                     postalCode:
 *                       type: string
 *                       example: 100271
 *                     timezone:
 *                       type: string
 *                       example: Africa/Lagos
 *                     phone:
 *                       type: string
 *                       example: "+2348012345678"
 *                     email:
 *                       type: string
 *                       format: email
 *                       example: location@example.com
 *                     latitude:
 *                       type: number
 *                       format: double
 *                       example: 6.6018
 *                     longitude:
 *                       type: number
 *                       format: double
 *                       example: 3.3515
 *                     parentLocationId:
 *                       type: string
 *                       nullable: true
 *                       example: cmj8x9k2a0001abc123def456
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       404:
 *         description: Location not found.
 *       500:
 *         description: Internal server error.
 */
router.get(
  "/:locationId",
  // validatePermission(PermissionCode.OrgLocationRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { locationId } = req.params as { locationId: string };
      const data = await getLocation.execute(locationId, tenantId);
      successHandler(res, {
        data,
        message: "location returned successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/locations/edit/{locationId}:
 *   patch:
 *     tags:
 *       - Location
 *     summary: Update a location
 *     description: >
 *       Updates address and contact details for an existing location,
 *       scoped to the authenticated tenant. To change only the location's
 *       operational status, use PATCH /locations/edit/status/{locationId} instead.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: locationId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the location to update.
 *         example: cmj8x9k2a0001abc123def456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *                 example: LAG-HQ
 *               name:
 *                 type: string
 *                 example: Lagos Headquarters
 *               country:
 *                 type: string
 *                 example: Nigeria
 *               stateProvince:
 *                 type: string
 *                 example: Lagos
 *               city:
 *                 type: string
 *                 example: Ikeja
 *               addressLine1:
 *                 type: string
 *                 example: 15 Allen Avenue
 *               addressLine2:
 *                 type: string
 *                 example: Ikeja GRA
 *               postalCode:
 *                 type: string
 *                 example: 100271
 *               timeZone:
 *                 type: string
 *                 example: Africa/Lagos
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *               latitude:
 *                 type: number
 *                 format: double
 *                 example: 6.6018
 *               longitude:
 *                 type: number
 *                 format: double
 *                 example: 3.3515
 *     responses:
 *       201:
 *         description: Location updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: location updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: cmj8x9k2a0001abc123def456
 *                     code:
 *                       type: string
 *                       example: LAG-HQ
 *                     name:
 *                       type: string
 *                       example: Lagos Headquarters
 *                     country:
 *                       type: string
 *                       example: Nigeria
 *                     stateProvince:
 *                       type: string
 *                       example: Lagos
 *                     city:
 *                       type: string
 *                       example: Ikeja
 *                     addressLine1:
 *                       type: string
 *                       example: 15 Allen Avenue
 *                     addressLine2:
 *                       type: string
 *                       example: Ikeja GRA
 *                     postalCode:
 *                       type: string
 *                       example: 100271
 *                     timezone:
 *                       type: string
 *                       example: Africa/Lagos
 *                     phone:
 *                       type: string
 *                       example: "+2348012345678"
 *                     latitude:
 *                       type: number
 *                       format: double
 *                       example: 6.6018
 *                     longitude:
 *                       type: number
 *                       format: double
 *                       example: 3.3515
 *       400:
 *         description: Location not found, or invalid request body.
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       500:
 *         description: Internal server error.
 */

/**
 * @openapi
 * /api/v1/locations/edit/status/{locationId}:
 *   patch:
 *     tags:
 *       - Location
 *     summary: Update a location's status
 *     description: >
 *       Changes the operational status of a location (e.g. suspend, close,
 *       reactivate), scoped to the authenticated tenant. This does not affect
 *       any other location fields.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: locationId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the location to update.
 *         example: cmj8x9k2a0001abc123def456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - ACTIVE
 *                   - INACTIVE
 *                   - SUSPENDED
 *                   - UNDER_MAINTENANCE
 *                   - PENDING
 *                   - CLOSED
 *                 example: SUSPENDED
 *                 description: New operational status for the location.
 *     responses:
 *       201:
 *         description: Location status updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: location updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: cmj8x9k2a0001abc123def456
 *                     status:
 *                       type: string
 *                       enum:
 *                         - ACTIVE
 *                         - INACTIVE
 *                         - SUSPENDED
 *                         - UNDER_MAINTENANCE
 *                         - PENDING
 *                         - CLOSED
 *                       example: SUSPENDED
 *       400:
 *         description: Location not found, or invalid status value.
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       500:
 *         description: Internal server error.
 */
/**
 * @openapi
 * /api/v1/locations/edit/{locationId}:
 *   patch:
 *     tags:
 *       - Location
 *     summary: Update a location
 *     description: >
 *       Updates address and contact details for an existing location,
 *       scoped to the authenticated tenant. To change only the location's
 *       operational status, use PATCH /locations/edit/status/{locationId} instead.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: locationId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the location to update.
 *         example: cmj8x9k2a0001abc123def456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *                 example: LAG-HQ
 *               name:
 *                 type: string
 *                 example: Lagos Headquarters
 *               country:
 *                 type: string
 *                 example: Nigeria
 *               stateProvince:
 *                 type: string
 *                 example: Lagos
 *               city:
 *                 type: string
 *                 example: Ikeja
 *               addressLine1:
 *                 type: string
 *                 example: 15 Allen Avenue
 *               addressLine2:
 *                 type: string
 *                 example: Ikeja GRA
 *               postalCode:
 *                 type: string
 *                 example: 100271
 *               timeZone:
 *                 type: string
 *                 example: Africa/Lagos
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *               latitude:
 *                 type: number
 *                 format: double
 *                 example: 6.6018
 *               longitude:
 *                 type: number
 *                 format: double
 *                 example: 3.3515
 *     responses:
 *       201:
 *         description: Location updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: location updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: cmj8x9k2a0001abc123def456
 *                     code:
 *                       type: string
 *                       example: LAG-HQ
 *                     name:
 *                       type: string
 *                       example: Lagos Headquarters
 *                     country:
 *                       type: string
 *                       example: Nigeria
 *                     stateProvince:
 *                       type: string
 *                       example: Lagos
 *                     city:
 *                       type: string
 *                       example: Ikeja
 *                     addressLine1:
 *                       type: string
 *                       example: 15 Allen Avenue
 *                     addressLine2:
 *                       type: string
 *                       example: Ikeja GRA
 *                     postalCode:
 *                       type: string
 *                       example: 100271
 *                     timezone:
 *                       type: string
 *                       example: Africa/Lagos
 *                     phone:
 *                       type: string
 *                       example: "+2348012345678"
 *                     latitude:
 *                       type: number
 *                       format: double
 *                       example: 6.6018
 *                     longitude:
 *                       type: number
 *                       format: double
 *                       example: 3.3515
 *       400:
 *         description: Location not found, or invalid request body.
 *       401:
 *         description: Unauthorized. Missing or invalid access token.
 *       500:
 *         description: Internal server error.
 */

router.patch(
  "/edit/:locationId",
  // validatePermission(PermissionCode.OrgLocationUpdate),
  getUploader().array("images", 5),
  // parseFormDataBody,
  validate({ body: updateLocationSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { locationId } = req.params as { locationId: string };
      const { tenantId } = req.auth as AuthContext;
      const files = (req.files as Express.Multer.File[]) ?? [];
      const provider = (configs.UPLOAD_PROVIDER as UploadProvider) || "s3";
      const images = await (async () => {
        if (provider === "cloudinary") {
          // Files are memory-buffered — push to Cloudinary now
          const uploaded = await uploadFilesToCloudinary(files);
          return uploaded.map((f) => ({
            url: f.url,
            fileName: f.originalName,
            mimeType: f.mimeType,
            size: f.size,
          }));
        }

        // S3: multer-s3 has already uploaded, files have `location` + `key`
        return files.map((file) => ({
          url: extractFileUrl(file),
          fileName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
        }));
      })();
      // const payload = files.map((img) => ({
      //   url: extractFileUrl(img),
      //   fileName: img.originalname,
      //   mimeType: img.mimetype,
      //   size: img.size,
      // }));

      const data = await locationUpdateCase.updateLocation(
        locationId,
        tenantId,
        req.body,
        images,
      );

      successHandler(res, {
        data,
        message: "location updated successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.patch(
  "/edit/status/:locationId",
  // validatePermission(PermissionCode.OrgLocationUpdate),
  validate({ body: updateLocationStatusSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { locationId } = req.params as { locationId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await locationUpdateCase.updateLocationStatus(
        locationId,
        tenantId,
        req.body,
      );
      successHandler(res, {
        data,
        message: "location updated successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/all/stats",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await locationStats.execute(tenantId);
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.delete(
  "/:locationId/images/:imageId",
  // validatePermission(PermissionCode.OrgLocationUpdate),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { locationId, imageId } = req.params as {
        locationId: string;
        imageId: string;
      };
      const { tenantId } = req.auth as AuthContext;

      await locationUpdateCase.deleteLocationImage(
        locationId,
        imageId,
        tenantId,
      );

      successHandler(res, {
        data: null,
        message: "location image deleted successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
router.get(
  "/all/locations",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId, isSuperAdmin, assignedLocationId } = req.auth as AuthContext;

      let data = await getAllPaginatedLocation.getLocations(tenantId);
      if (!isSuperAdmin && assignedLocationId) {
        data = data.filter((loc: any) => loc.id === assignedLocationId);
      }
      successHandler(res, {
        data,
        message: "okay",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as LocationRouter };
