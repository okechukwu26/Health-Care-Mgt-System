import { NextFunction, Request, Response, Router } from "express";
import { CreateLocationUseCase } from "./application/createLocation.usecase";
import { locationRepo, tenantRepo } from "../repo";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";

const router = Router();

const createLocationUseCase = new CreateLocationUseCase(
  tenantRepo,
  locationRepo,
);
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

export { router as LocationRouter };
