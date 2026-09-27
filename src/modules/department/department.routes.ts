import { departmentProps } from "./domain/department.entity";
import { NextFunction, Request, Response, Router } from "express";
import { CreateDepartmentUsecase } from "./application/createDepartment.usecase";
import { departmentRepo, subscriptionEntitlementServiceRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { GetDepartmentUseCase } from "./application/getDepartment";
import { validate } from "../../shared/middleware/validate";
import { createDepartmentSchema, updateDepartmentSchema } from "./validation";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import {
  extractFileUrl,
  getUploader,
  UploadProvider,
} from "../../config/upload";
import { parseFormDataBody } from "../../shared/middleware/parseFormDataBody";
import { UpdateDepartmentUseCase } from "./application/updateLocation";
import { uploadFilesToCloudinary } from "../../config/upload/cloudinaryUpload";
import { configs } from "../../config/app.config";

const router = Router();

const createDepartmentUsecase = new CreateDepartmentUsecase(
  departmentRepo,
  subscriptionEntitlementServiceRepo,
);
const getDepartmentUsecase = new GetDepartmentUseCase(departmentRepo);
const updateDepartment = new UpdateDepartmentUseCase(departmentRepo);
/**
 * @openapi
 * /api/v1/departments:
 *   post:
 *     tags:
 *       - Department
 *     summary: Create a department
 *     description: >
 *       Creates a new department for the authenticated tenant, with optional
 *       image uploads. The tenant ID is obtained from the authenticated
 *       user's access token and does not need to be provided in the request
 *       body.
 *     operationId: createDepartment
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
 *               - isActive
 *             properties:
 *               name:
 *                 type: string
 *                 example: Cardiology
 *               description:
 *                 type: string
 *                 nullable: true
 *                 example: Department responsible for cardiovascular care.
 *               isActive:
 *                 type: string
 *                 enum: ["true", "false"]
 *                 description: Sent as a string field in multipart form data
 *                 example: "true"
 *               locationId:
 *                 type: string
 *                 nullable: true
 *                 example: clx123456789
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Optional department images (max 5, 5MB each)
 *     responses:
 *       201:
 *         description: Department created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   description: The newly created department.
 *                 message:
 *                   type: string
 *                   example: department created
 *                 statusCode:
 *                   type: integer
 *                   example: 201
 *       400:
 *         description: Invalid request data.
 *       401:
 *         description: Unauthorized. Authentication is required.
 *       403:
 *         description: Forbidden. The authenticated user does not have permission to create a department.
 *       404:
 *         description: Location not found.
 *       409:
 *         description: A department with the same code already exists.
 *       500:
 *         description: Internal server error.
 */
router.post(
  "/",
  // validatePermission(PermissionCode.OrgDepartmentCreate),
  getUploader().array("images", 5),
  parseFormDataBody,
  validate({ body: createDepartmentSchema }),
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
        departmentImages: images,
      };

      const data = await createDepartmentUsecase.execute(payload);
      successHandler(res, {
        data,
        message: "department created",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/departments:
 *   get:
 *     tags:
 *       - Department
 *     summary: Get departments
 *     description: >
 *       Retrieves a paginated list of departments belonging to the authenticated
 *       tenant. The tenant ID is obtained from the authenticated user's access
 *       token and does not need to be provided as a query parameter.
 *
 *       Supports pagination, searching by department information, filtering by
 *       location, and filtering by active status.
 *     operationId: getDepartments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         description: Page number to retrieve.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *           example: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Number of departments to return per page.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *           example: 10
 *
 *       - in: query
 *         name: search
 *         required: false
 *         description: Search departments by name or other supported department fields.
 *         schema:
 *           type: string
 *           example: Cardiology
 *
 *       - in: query
 *         name: locationId
 *         required: false
 *         description: Filter departments by location ID.
 *         schema:
 *           type: string
 *           example: clx1234567890
 *
 *       - in: query
 *         name: active
 *         required: false
 *         description: >
 *           Filter departments by their active status. Use true to return active
 *           departments or false to return inactive departments.
 *         schema:
 *           type: boolean
 *           example: true
 *
 *     responses:
 *       200:
 *         description: Departments retrieved successfully.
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
 *                   example: department return successfully
 *                 data:
 *                   type: object
 *                   description: Paginated department results.
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Department'
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     total:
 *                       type: integer
 *                       example: 25
 *                     totalPages:
 *                       type: integer
 *                       example: 3
 *
 *       400:
 *         description: Invalid query parameters.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *       401:
 *         description: Unauthorized. Authentication is required.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

router.get(
  "/",
  // validatePermission(PermissionCode.OrgDepartmentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, search, locationId, status } =
        req.query as unknown as {
          page: number;
          limit: number;
          search: string;
          locationId: string;
          status: string;
        };
      const { tenantId } = req.auth as AuthContext;

      const payload = {
        page,
        limit,
        tenantId,
        locationId,
        search,
        status,
      };
      const data = await getDepartmentUsecase.getAllDepartments(payload);
      successHandler(res, {
        data,
        message: "department return successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**

 * @openapi

 * /api/v1/departments/{departmentId}:

 *   get:

 *     tags:

 *       - Department

 *     summary: Get a department

 *     description: >

 *       Retrieves a specific department belonging to the authenticated tenant.

 *       The tenant ID is obtained from the authenticated user's access token

 *       and does not need to be provided in the request.

 *     operationId: getDepartment

 *     security:

 *       - bearerAuth: []

 *     parameters:

 *       - in: path

 *         name: departmentId

 *         required: true

 *         description: The unique identifier of the department.

 *         schema:

 *           type: string

 *           example: "clx1234567890"

 *     responses:

 *       200:

 *         description: Department retrieved successfully

 *         content:

 *           application/json:

 *             schema:

 *               type: object

 *               properties:

 *                 data:

 *                   type: object

 *                   description: The requested department.

 *                 message:

 *                   type: string

 *                   example: department return

 *                 statusCode:

 *                   type: integer

 *                   example: 200

 *       401:

 *         description: Unauthorized - authentication is required

 *       404:

 *         description: Department not found

 *       500:

 *         description: Internal server error

 */

router.get(
  "/:departmentId",
  // validatePermission(PermissionCode.OrgDepartmentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const data = await getDepartmentUsecase.getDepartment(
        req.params.departmentId as string,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "department return",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/departments/edit/{id}:
 *   patch:
 *     summary: Update a department
 *     tags: [Departments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateDepartmentBody'
 *     responses:
 *       200:
 *         description: Department updated
 *       404:
 *         description: Department not found
 *       409:
 *         description: Department code already in use
 */
router.patch(
  "/edit/:id",
  getUploader().array("images", 5),
  parseFormDataBody,
  validate({ body: updateDepartmentSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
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

      const { id } = req.params as { id: string };
      const data = await updateDepartment.execute({
        tenantId,
        departmentId: id,
        ...req.body,
        newImages: images,
      });
      successHandler(res, {
        data,
        message: "department update",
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
      const data = await getDepartmentUsecase.getDepartmentStats(tenantId);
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
router.get(
  "/:locationId/all",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { locationId } = req.params as { locationId: string };
      const { tenantId } = req.auth as AuthContext;
      const data = await getDepartmentUsecase.getDepartmentByLocationId(
        locationId,
        tenantId,
      );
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

export { router as DepartmentRouter };
