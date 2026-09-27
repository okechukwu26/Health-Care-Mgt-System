import { NextFunction, Request, Response, Router } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import {
  appointmentRepo,
  departmentRepo,
  locationRepo,
  patientRepo,
  subscriptionEntitlementServiceRepo,
  userRepo,
} from "../repo";
import { BookAppointmentUsecase } from "./application/bookAppointment.usecase";
import { RescheduleAppointmentUsecase } from "./application/rescheduleAppointment.usecase";
import { UpdateAppointmentStatusUsecase } from "./application/updateAppointmentStatus.usecase";
import { UpdateAppointmentDetailsUsecase } from "./application/updateAppointmentDetails.usecase";
import { GetAppointmentUsecase } from "./application/getAppointment.usecase";
import {
  bookAppointmentSchema,
  rescheduleAppointmentSchema,
  updateAppointmentDetailsSchema,
  cancelAppointmentSchema,
  getAppointmentsQuerySchema,
  getQueueQuerySchema,
  walkInSchema,
} from "./appointment.validation";
import { validatePermission } from "../../shared/middleware/permission";
import { PermissionCode } from "../role/permission.enum";
import { GetQueueUsecase } from "./application/getQueue.usecase";
import { WalkInUsecase } from "./application/walkIn.usecase";
import { ManageAppointmentChangeRequestUsecase } from "./application/manageAppointmentChangeRequest.usecase";
import { eventBus } from "../../shared/kernel/eventBus";
import {
  appointmentChangeRequestSchema,
  respondToAppointmentChangeRequestSchema,
} from "./appointment.validation";

const router = Router();

const bookAppointmentUsecase = new BookAppointmentUsecase(
  appointmentRepo,
  userRepo,
  departmentRepo,
  locationRepo,
  patientRepo,
  subscriptionEntitlementServiceRepo,
);
const rescheduleAppointmentUsecase = new RescheduleAppointmentUsecase(
  appointmentRepo,
);
const updateAppointmentStatusUsecase = new UpdateAppointmentStatusUsecase(
  appointmentRepo,
);
const updateAppointmentDetailsUsecase = new UpdateAppointmentDetailsUsecase(
  appointmentRepo,
);
const getAppointmentUsecase = new GetAppointmentUsecase(appointmentRepo);
const getQueueUsecase = new GetQueueUsecase(appointmentRepo);
const walkInUsecase = new WalkInUsecase(appointmentRepo);
const manageAppointmentChangeRequestUsecase =
  new ManageAppointmentChangeRequestUsecase(appointmentRepo);

/**
 * @openapi
 * /api/v1/appointments:
 *   post:
 *     tags:
 *       - Appointments
 *     summary: Book a new appointment
 *     description: >
 *       Books an appointment scoped to the authenticated user's tenant.
 *       If clinicianId is provided, the booking is rejected with a 409 if
 *       the clinician already has an active appointment overlapping the
 *       requested time window.
 *     operationId: bookAppointment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *               - locationId
 *               - scheduledAt
 *             properties:
 *               patientId:
 *                 type: string
 *                 format: uuid
 *               locationId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *               clinicianId:
 *                 type: string
 *                 format: uuid
 *               reason:
 *                 type: string
 *                 example: Follow-up on hypertension
 *               scheduledAt:
 *                 type: string
 *                 format: date-time
 *               durationMinutes:
 *                 type: integer
 *                 default: 30
 *                 minimum: 5
 *                 maximum: 480
 *               notes:
 *                 type: string
 *     responses:
 *       "201":
 *         description: Appointment booked successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: appointment booked successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     tenantId:
 *                       type: string
 *                       format: uuid
 *                     patientId:
 *                       type: string
 *                       format: uuid
 *                     locationId:
 *                       type: string
 *                       format: uuid
 *                     departmentId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     clinicianId:
 *                       type: string
 *                       format: uuid
 *                       nullable: true
 *                     status:
 *                       type: string
 *                       example: PENDING
 *                     reason:
 *                       type: string
 *                       nullable: true
 *                     scheduledAt:
 *                       type: string
 *                       format: date-time
 *                     durationMinutes:
 *                       type: integer
 *                       example: 30
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "409":
 *         description: Clinician already has an overlapping appointment
 */
router.post(
  "/",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = bookAppointmentSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await bookAppointmentUsecase.execute({
        locationId: parsed.locationId!,
        patientId: parsed.patientId!,
        departmentId: parsed.departmentId!,
        clinicianId: parsed.clinicianId!,
        scheduledAt: parsed.scheduledAt!,
        reason: parsed.reason!,
        durationMinutes: parsed.durationMinutes!,
        notes: parsed.notes!,
        tenantId,
      });
      eventBus.emit("appointment.changed", {
        appointmentId: data.id,
        action: "BOOKED",
      });
      successHandler(res, {
        data,
        message: "appointment booked successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments:
 *   get:
 *     tags:
 *       - Appointments
 *     summary: Get all appointments for a tenant
 *     description: >
 *       Returns a paginated list of appointments scoped to the
 *       authenticated user's tenant, filterable by location, department,
 *       clinician, status, and date range.
 *     operationId: getAllAppointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: locationId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: departmentId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: clinicianId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum:
 *             - PENDING
 *             - CONFIRMED
 *             - CHECKED_IN
 *             - IN_PROGRESS
 *             - COMPLETED
 *             - CANCELLED
 *             - NO_SHOW
 *       - in: query
 *         name: fromDate
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: toDate
 *         schema:
 *           type: string
 *           format: date-time
 *     responses:
 *       "200":
 *         description: Appointments retrieved successfully
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/",
  validatePermission(PermissionCode.AppointmentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = getAppointmentsQuerySchema.parse(req.query);
      const { tenantId } = req.auth as AuthContext;
      const {
        page,
        limit,
        search,
        clinicianId,
        departmentId,
        fromDate,
        locationId,
        status,
        toDate,
      } = parsed;

      const data = await getAppointmentUsecase.getAllTenantAppointments({
        limit: Number(limit),
        page: Number(page),
        search,
        locationId,
        clinicianId,
        status,
        departmentId,
        fromDate,
        toDate,

        tenantId,
      });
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

/**
 * @openapi
 * /api/v1/appointments/{id}:
 *   get:
 *     tags:
 *       - Appointments
 *     summary: Get an appointment by ID
 *     operationId: getAppointmentById
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Appointment retrieved successfully
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.get(
  "/:id",
  validatePermission(PermissionCode.AppointmentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await getAppointmentUsecase.getById(id, tenantId);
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

/**
 * @openapi
 * /api/v1/appointments/patient/{patientId}:
 *   get:
 *     tags:
 *       - Appointments
 *     summary: Get all appointments for a patient
 *     operationId: getAppointmentsForPatient
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Patient appointments retrieved successfully
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/patient/:patientId",
  validatePermission(PermissionCode.AppointmentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { patientId } = req.params as { patientId: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await getAppointmentUsecase.getForPatient(
        patientId,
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

/**
 * @openapi
 * /api/v1/appointments/{id}:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Update appointment details
 *     description: >
 *       Updates reason, notes, clinician, or department on an appointment
 *       without changing its status or schedule.
 *     operationId: updateAppointmentDetails
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *               notes:
 *                 type: string
 *               clinicianId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       "200":
 *         description: Appointment updated successfully
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = updateAppointmentDetailsSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentDetailsUsecase.execute(id, tenantId, {
        clinicianId: parsed.clinicianId!,
        departmentId: parsed.departmentId!,
        notes: parsed.notes!,
        reason: parsed.reason!,
      });
      successHandler(res, {
        data,
        message: "appointment updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/reschedule:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Reschedule an appointment
 *     description: >
 *       Changes the scheduled time of an appointment that is still PENDING
 *       or CONFIRMED. Resets status back to PENDING. Re-checks clinician
 *       availability for the new time window if a clinician is assigned.
 *     operationId: rescheduleAppointment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - scheduledAt
 *             properties:
 *               scheduledAt:
 *                 type: string
 *                 format: date-time
 *               durationMinutes:
 *                 type: integer
 *                 minimum: 5
 *                 maximum: 480
 *     responses:
 *       "200":
 *         description: Appointment rescheduled successfully
 *       "400":
 *         description: >
 *           Invalid request body, or appointment is not in a reschedulable
 *           status (must be PENDING or CONFIRMED)
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 *       "409":
 *         description: Clinician already has an overlapping appointment at the new time
 */
router.patch(
  "/:id/reschedule",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = rescheduleAppointmentSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await rescheduleAppointmentUsecase.execute(id, tenantId, {
        scheduledAt: parsed.scheduledAt,
        durationMinutes: parsed.durationMinutes!,
      });
      eventBus.emit("appointment.changed", {
        appointmentId: data.id,
        action: "RESCHEDULED",
      });
      successHandler(res, {
        data,
        message: "appointment rescheduled successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/confirm:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Confirm a pending appointment
 *     operationId: confirmAppointment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Appointment confirmed successfully
 *       "400":
 *         description: Appointment is not in a confirmable status
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id/confirm",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentStatusUsecase.confirm(id, tenantId);
      successHandler(res, {
        data,
        message: "appointment confirmed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/check-in:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Check in a patient for their appointment
 *     operationId: checkInAppointment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Patient checked in successfully
 *       "400":
 *         description: Appointment is not in a check-in-able status
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id/check-in",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentStatusUsecase.checkIn(id, tenantId);
      successHandler(res, {
        data,
        message: "patient checked in successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/start:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Start the consultation for a checked-in appointment
 *     operationId: startAppointment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Appointment started successfully
 *       "400":
 *         description: Appointment is not in a startable status
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id/start",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentStatusUsecase.start(id, tenantId);
      successHandler(res, {
        data,
        message: "appointment started successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/complete:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Complete an in-progress appointment
 *     operationId: completeAppointment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Appointment completed successfully
 *       "400":
 *         description: Appointment is not in a completable status
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id/complete",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentStatusUsecase.complete(id, tenantId);
      successHandler(res, {
        data,
        message: "appointment completed successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/cancel:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Cancel an appointment
 *     operationId: cancelAppointment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *                 example: Patient requested cancellation
 *     responses:
 *       "200":
 *         description: Appointment cancelled successfully
 *       "400":
 *         description: Appointment is not in a cancellable status
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id/cancel",
  validatePermission(PermissionCode.AppointmentCancel),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = cancelAppointmentSchema.parse(req.body ?? {});
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentStatusUsecase.cancel(
        id,
        tenantId,
        parsed.reason,
      );
      eventBus.emit("appointment.changed", {
        appointmentId: data.id,
        action: "CANCELLED",
      });
      successHandler(res, {
        data,
        message: "appointment cancelled successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/{id}/no-show:
 *   patch:
 *     tags:
 *       - Appointments
 *     summary: Mark an appointment as a no-show
 *     operationId: markAppointmentNoShow
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       "200":
 *         description: Appointment marked as no-show successfully
 *       "400":
 *         description: Appointment is not in a no-show-able status
 *       "401":
 *         description: Unauthorized
 *       "404":
 *         description: Appointment not found
 */
router.patch(
  "/:id/no-show",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId } = req.auth as AuthContext;

      const data = await updateAppointmentStatusUsecase.markNoShow(
        id,
        tenantId,
      );
      successHandler(res, {
        data,
        message: "appointment marked as no-show successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);
/**
 * @openapi
 * /api/v1/appointments/walk-in:
 *   post:
 *     tags:
 *       - Appointments
 *     summary: Register a walk-in patient and add them to the queue
 *     description: >
 *       Creates an appointment for a walk-in patient and immediately
 *       checks them in, assigning the next queue number for that
 *       location and day.
 *     operationId: registerWalkIn
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *               - locationId
 *             properties:
 *               patientId:
 *                 type: string
 *                 format: uuid
 *               locationId:
 *                 type: string
 *                 format: uuid
 *               departmentId:
 *                 type: string
 *                 format: uuid
 *               clinicianId:
 *                 type: string
 *                 format: uuid
 *               reason:
 *                 type: string
 *     responses:
 *       "201":
 *         description: Walk-in registered and added to queue successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: walk-in added to queue
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                     status:
 *                       type: string
 *                       example: CHECKED_IN
 *                     queueNumber:
 *                       type: integer
 *                       example: 14
 *       "400":
 *         description: Invalid request body
 *       "401":
 *         description: Unauthorized
 */
router.post(
  "/walk-in",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = walkInSchema.parse(req.body);
      const { tenantId } = req.auth as AuthContext;

      const data = await walkInUsecase.execute({
        locationId: parsed.locationId,
        patientId: parsed.patientId,
        departmentId: parsed.departmentId!,
        clinicianId: parsed.clinicianId!,

        tenantId,
      });
      successHandler(res, {
        data,
        message: "walk-in added to queue",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

/**
 * @openapi
 * /api/v1/appointments/location/queue:
 *   get:
 *     tags:
 *       - Appointments
 *     summary: Get the current queue for a location
 *     description: >
 *       Returns patients currently waiting (CHECKED_IN) and in progress
 *       (IN_PROGRESS) for a location on a given day, ordered by queue
 *       number. Department is applied as a display filter over the
 *       location-wide queue, not a separate queue.
 *     operationId: getQueue
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: locationId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: departmentId
 *         required: false
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: date
 *         required: false
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Defaults to today if omitted.
 *     responses:
 *       "200":
 *         description: Queue retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: okay
 *                 data:
 *                   type: object
 *                   properties:
 *                     waiting:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           patientId:
 *                             type: string
 *                             format: uuid
 *                           queueNumber:
 *                             type: integer
 *                             example: 14
 *                           checkInAt:
 *                             type: string
 *                             format: date-time
 *                     inProgress:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             format: uuid
 *                           patientId:
 *                             type: string
 *                             format: uuid
 *                           queueNumber:
 *                             type: integer
 *       "400":
 *         description: Invalid query parameters
 *       "401":
 *         description: Unauthorized
 */
router.get(
  "/location/queue",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = getQueueQuerySchema.parse(req.query);
      const { tenantId } = req.auth as AuthContext;

      const data = await getQueueUsecase.execute({
        date: parsed.date!,
        locationId: parsed.locationId!,
        departmentId: parsed.departmentId!,
        tenantId,
      });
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

// The current slot remains intact until the other party answers this request.
router.post(
  "/:id/change-requests",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const parsed = appointmentChangeRequestSchema.parse(req.body);
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await manageAppointmentChangeRequestUsecase.propose(
        id,
        tenantId,
        { type: "CLINICIAN", userId },
        parsed,
      );
      eventBus.emit("appointment.changed", {
        appointmentId: id,
        action: "CHANGE_REQUESTED",
      });
      successHandler(res, {
        data,
        message: "appointment change request sent",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.get(
  "/:id/change-requests",
  validatePermission(PermissionCode.AppointmentRead),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await manageAppointmentChangeRequestUsecase.list(
        id,
        tenantId,
        { type: "CLINICIAN", userId },
      );
      successHandler(res, {
        data,
        message: "appointment change requests returned",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.patch(
  "/:id/change-requests/:requestId/respond",
  validatePermission(PermissionCode.AppointmentWrite),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, requestId } = req.params as {
        id: string;
        requestId: string;
      };
      const parsed = respondToAppointmentChangeRequestSchema.parse(req.body);
      const { tenantId, userId } = req.auth as AuthContext;
      const data = await manageAppointmentChangeRequestUsecase.respond(
        requestId,
        tenantId,
        { type: "CLINICIAN", userId },
        parsed,
      );
      if (data.changeRequest.appointmentId !== id) {
        throw new Error(
          "Appointment change request does not belong to this appointment",
        );
      }
      eventBus.emit("appointment.changed", {
        appointmentId: id,
        action: parsed.accept ? "CHANGE_ACCEPTED" : "CHANGE_REJECTED",
      });
      successHandler(res, {
        data,
        message: parsed.accept
          ? "appointment change request accepted"
          : "appointment change request declined",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { router as AppointmentRouter };
