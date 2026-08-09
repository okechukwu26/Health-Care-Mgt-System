import { NextFunction, Request, Response, Router } from "express";
import { CreateLocationUseCase } from "./application/createLocation.usecase";
import { locationRepo, tenantRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { GetAllLocationsUseCase } from "./application/getAllLocation.usecase";

const router = Router();

const createLocationUseCase = new CreateLocationUseCase(
  tenantRepo,
  locationRepo,
);
const getAllPaginatedLocation = new GetAllLocationsUseCase(locationRepo);
/**
 * @openapi
 * /api/v1/locations:
 *   post:
 *     tags:
 *       - Location
 *     summary: Create a location
 *     description: >
 *       Creates a new location for the authenticated tenant.
 *       The tenant ID and membership ID are obtained from the authenticated
 *       user's access token and do not need to be provided in the request body.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *               - parentLocationId
 *               - name
 *               - type
 *               - isOperational
 *               - country
 *             properties:
 *               code:
 *                 type: string
 *                 example: LAG-HQ
 *                 description: Unique code identifying the location.
 *               parentLocationId:
 *                 type: string
 *                 example: cmj8x9k2a0001abc123def456
 *                 description: ID of the parent location.
 *               name:
 *                 type: string
 *                 example: Lagos Headquarters
 *                 description: Name of the location.
 *               type:
 *                 type: string
 *                 enum:
 *                   - OFFICE
 *                   - WAREHOUSE
 *                   - SITE
 *                   - BRANCH
 *                 example: OFFICE
 *                 description: Type of the location.
 *               isOperational:
 *                 type: boolean
 *                 example: true
 *                 description: Indicates whether the location is operational.
 *               country:
 *                 type: string
 *                 example: Nigeria
 *                 description: Country where the location is located.
 *               stateProvince:
 *                 type: string
 *                 example: Lagos
 *                 description: State or province where the location is located.
 *               city:
 *                 type: string
 *                 example: Ikeja
 *                 description: City where the location is located.
 *               addressLine1:
 *                 type: string
 *                 example: 15 Allen Avenue
 *                 description: Primary address line.
 *               addressLine2:
 *                 type: string
 *                 example: Ikeja GRA
 *                 description: Secondary address line.
 *               postalCode:
 *                 type: string
 *                 example: 100271
 *                 description: Postal or ZIP code.
 *               timezone:
 *                 type: string
 *                 example: Africa/Lagos
 *                 description: IANA timezone of the location.
 *               phone:
 *                 type: string
 *                 example: "+2348012345678"
 *                 description: Contact phone number.
 *               latitude:
 *                 type: number
 *                 format: double
 *                 example: 6.6018
 *                 description: Geographical latitude of the location.
 *               longitude:
 *                 type: number
 *                 format: double
 *                 example: 3.3515
 *                 description: Geographical longitude of the location.
 *               email:
 *                 type: string
 *                 format: email
 *                 example: location@example.com
 *                 description: Contact email address for the location.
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

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId, membershipId } = req.auth as AuthContext;

    const payload = {
      ...req.body,
      tenantId,
      membershipId,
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
});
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
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, search } = req.query as unknown as {
      page: number;
      limit: number;
      search: string;
    };
    const { tenantId } = req.auth as AuthContext;
    const data = await getAllPaginatedLocation.execute({
      page: Number(page),
      limit: Number(limit),
      search,
      tenantId,
    });
    successHandler(res, {
      data,
      message: "location return successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

export { router as LocationRouter };
