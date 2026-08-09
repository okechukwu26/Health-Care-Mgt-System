import { NextFunction, Request, Response, Router } from "express";
import { MembershipUsecase } from "./application/member.usecase";
import { membershipRepo } from "../repo";
import { MembershipStatus } from "../../generated/prisma/enums";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";

const router = Router();

const membershipUsecase = new MembershipUsecase(membershipRepo);
/**
 * @openapi
 * /api/v1/membership:
 *   get:
 *     tags:
 *       - Membership
 *     summary: Get memberships
 *     description: >
 *       Retrieves a paginated list of memberships belonging to the
 *       authenticated user's tenant. Results can be filtered by search
 *       term and membership status.
 *     operationId: getMemberships
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number.
 *         example: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 20
 *         description: Number of memberships to return per page.
 *         example: 20
 *
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Search term used to filter memberships.
 *         example: John
 *
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - ACTIVE
 *             - INACTIVE
 *         description: Filter memberships by their status.
 *         example: ACTIVE
 *
 *     responses:
 *       "200":
 *         description: Memberships returned successfully.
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
 *                   example: member returned successfully
 *                 data:
 *                   type: object
 *                   description: Paginated membership data.
 *                   properties:
 *                     data:
 *                       type: array
 *                       description: List of memberships.
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                             example: 95af29bc-9ad5-4f5b-b6d2-8c4df6c24d8f
 *                           userId:
 *                             type: string
 *                             format: uuid
 *                             example: 7f8c9d12-3456-7890-abcd-ef1234567890
 *                           tenantId:
 *                             type: string
 *                             format: uuid
 *                             example: 3f8c9d12-3456-7890-abcd-ef1234567890
 *                           status:
 *                             type: string
 *                             example: ACTIVE
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 20
 *                     total:
 *                       type: integer
 *                       example: 45
 *                     totalPages:
 *                       type: integer
 *                       example: 3
 *       "400":
 *         description: Invalid query parameters.
 *       "401":
 *         description: Unauthorized. Authentication is required.
 *       "403":
 *         description: Forbidden. The authenticated user does not have access to the tenant's memberships.
 *       "500":
 *         description: Internal server error.
 */

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, search, status } = req.query as unknown as {
      page: number;
      limit: number;
      search: string;
      status: MembershipStatus;
    };
    const { tenantId } = req.auth as AuthContext;

    const data = await membershipUsecase.getAllPaginatedMembership({
      page,
      limit,
      search,
      status,
      tenantId,
    });
    successHandler(res, {
      data,
      message: "member returned successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

export { router as MembershipRouter };
