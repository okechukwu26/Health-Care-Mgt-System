import { Router, Request, Response, NextFunction } from "express";
import { AuthContext } from "../../types/express";
import { successHandler } from "../../shared/middleware/successHandler";
import { BedStatus } from "../../generated/prisma/enums";
import { bedUseCases } from "./index";

const WardRouter = Router();
const RoomRouter = Router();
const BedRouter = Router();

// ================= WARDS =================
WardRouter.post(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { locationId, name, wardType, capacity } = req.body;
      const ward = await bedUseCases.createWard({
        tenantId,
        locationId: String(locationId),

        name: String(name),
        wardType: wardType ? String(wardType) : undefined,
        capacity: capacity ? Number(capacity) : undefined,
      });
      successHandler(res, {
        data: ward.toJSON(),
        message: "Ward created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

// WardRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const { tenantId } = req.auth as AuthContext;
//     const { locationId, wardType, isActive } = req.query as {
//       locationId?: string;
//       wardType?: string;
//       isActive?: string;
//     };
//     const filter: { locationId?: string | undefined; wardType?: string | undefined; isActive?: boolean | undefined } = {};
//     if (locationId) filter.locationId = String(locationId);
//     if (wardType) filter.wardType = String(wardType);
//     if (isActive !== undefined) filter.isActive = isActive === "true";

//     const wards = await bedUseCases.listWards(tenantId, filter);
//     successHandler(res, { data: wards.map((w) => w.toJSON()), message: "Wards retrieved successfully", statusCode: 200 });
//   } catch (error) {
//     next(error);
//   }
// });
WardRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, search, isActive, locationId, wardType } =
      req.query as unknown as {
        page: number;
        limit: number;
        search: string;
        isActive: string;
        locationId: string;
        wardType: string;
      };
    const { tenantId } = req.auth as AuthContext;

    const data = await bedUseCases.listWards({
      page: Number(page),
      limit: Number(limit),
      search,
      tenantId,
      isActive: isActive !== undefined ? isActive === "true" : undefined,
      locationId,
      wardType,
    });

    successHandler(res, {
      data,
      message: "Wards retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

WardRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const ward = await bedUseCases.getWardById(
        tenantId,
        String(req.params.id),
      );
      successHandler(res, {
        data: ward.toJSON(),
        message: "Ward retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

WardRouter.patch(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const ward = await bedUseCases.updateWard(
        tenantId,
        String(req.params.id),
        req.body,
      );
      successHandler(res, {
        data: ward.toJSON(),
        message: "Ward updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

WardRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      await bedUseCases.deleteWard(tenantId, String(req.params.id));
      successHandler(res, {
        data: { success: true },
        message: "Ward deleted successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// ================= ROOMS =================
RoomRouter.post(
  "/",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { wardId, name, roomType } = req.body;
      const room = await bedUseCases.createRoom({
        tenantId,
        wardId: String(wardId),

        name: name,
        roomType: roomType ? String(roomType) : undefined,
      });
      successHandler(res, {
        data: room.toJSON(),
        message: "Room created successfully",
        statusCode: 201,
      });
    } catch (error) {
      next(error);
    }
  },
);

RoomRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { wardId, isActive } = req.query as {
      wardId?: string;
      isActive?: string;
    };
    const filter: {
      wardId?: string | undefined;
      isActive?: boolean | undefined;
    } = {};
    if (wardId) filter.wardId = String(wardId);
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const rooms = await bedUseCases.listRooms(tenantId, filter);
    successHandler(res, {
      data: rooms.map((r) => r.toJSON()),
      message: "Rooms retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

RoomRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const room = await bedUseCases.getRoomById(
        tenantId,
        String(req.params.id),
      );
      successHandler(res, {
        data: room.toJSON(),
        message: "Room retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

RoomRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      await bedUseCases.deleteRoom(tenantId, String(req.params.id));
      successHandler(res, {
        data: { success: true },
        message: "Room deleted successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

// ================= BEDS =================
BedRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { wardId, roomId, name, bedType } = req.body;
    const bed = await bedUseCases.createBed({
      tenantId,
      wardId: String(wardId),
      roomId: roomId ? String(roomId) : undefined,
      name: name,
      bedType: bedType ? String(bedType) : undefined,
    });
    successHandler(res, {
      data: bed.toJSON(),
      message: "Bed created successfully",
      statusCode: 201,
    });
  } catch (error) {
    next(error);
  }
});

BedRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { tenantId } = req.auth as AuthContext;
    const { roomId, wardId, status, bedType, isActive } = req.query as {
      roomId?: string;
      wardId?: string;
      status?: string;
      bedType?: string;
      isActive?: string;
    };
    const filter: {
      roomId?: string | undefined;
      wardId?: string | undefined;
      status?: BedStatus | undefined;
      bedType?: string | undefined;
      isActive?: boolean | undefined;
    } = {};
    if (roomId) filter.roomId = String(roomId);
    if (wardId) filter.wardId = String(wardId);
    if (status) filter.status = status as BedStatus;
    if (bedType) filter.bedType = String(bedType);
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const beds = await bedUseCases.listBeds(tenantId, filter);
    successHandler(res, {
      data: beds.map((b) => b.toJSON()),
      message: "Beds retrieved successfully",
      statusCode: 200,
    });
  } catch (error) {
    next(error);
  }
});

BedRouter.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const bed = await bedUseCases.getBedById(tenantId, String(req.params.id));
      successHandler(res, {
        data: bed.toJSON(),
        message: "Bed retrieved successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

BedRouter.patch(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const bed = await bedUseCases.updateBed(
        tenantId,
        String(req.params.id),
        req.body,
      );
      successHandler(res, {
        data: bed.toJSON(),
        message: "Bed updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

BedRouter.patch(
  "/:id/status",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      const { status } = req.body;
      const bed = await bedUseCases.updateBedStatus(
        tenantId,
        String(req.params.id),
        status as BedStatus,
      );
      successHandler(res, {
        data: bed.toJSON(),
        message: "Bed status updated successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

BedRouter.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { tenantId } = req.auth as AuthContext;
      await bedUseCases.deleteBed(tenantId, String(req.params.id));
      successHandler(res, {
        data: { success: true },
        message: "Bed deleted successfully",
        statusCode: 200,
      });
    } catch (error) {
      next(error);
    }
  },
);

export { WardRouter, RoomRouter, BedRouter };
