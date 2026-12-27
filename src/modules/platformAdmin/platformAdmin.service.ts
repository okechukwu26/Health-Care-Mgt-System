import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v7 as uuidv7 } from "uuid";
import { ForbiddenError, UnauthorizedError } from "../../errors";
import { prisma } from "../../shared/kernel/prisma";

const ACCESS_TTL = "1h";
const REFRESH_DAYS = 7;

function getPlatformSecret(): string {
  return (
    process.env.PLATFORM_ADMIN_JWT_SECRET ||
    process.env.JWT_ACCESS_SECRET ||
    "dev-platform-admin-secret"
  );
}

function hashToken(raw: string): string {
  return crypto.createHash("sha256").update(raw).digest("hex");
}

export interface PlatformAdminAccessPayload {
  sub: string;
  email: string;
  role: string;
  tokenType: "PLATFORM_ADMIN";
}

export function verifyPlatformAdminToken(
  token: string,
): PlatformAdminAccessPayload | null {
  try {
    const decoded = jwt.verify(token, getPlatformSecret(), {
      algorithms: ["HS256"],
    }) as Partial<PlatformAdminAccessPayload>;
    if (decoded.tokenType !== "PLATFORM_ADMIN" || !decoded.sub) {
      return null;
    }
    return decoded as PlatformAdminAccessPayload;
  } catch {
    return null;
  }
}

export class PlatformAdminService {
  private signAccess(admin: {
    id: string;
    email: string;
    role: string;
  }): string {
    return jwt.sign(
      {
        sub: admin.id,
        email: admin.email,
        role: admin.role,
        tokenType: "PLATFORM_ADMIN",
      },
      getPlatformSecret(),
      { algorithm: "HS256", expiresIn: ACCESS_TTL },
    );
  }

  async login(input: {
    email: string;
    password: string;
    userAgent?: string | undefined;
    ipAddress?: string | undefined;
  }) {
    const email = input.email.trim().toLowerCase();
    const admin = await prisma.platformAdmin.findUnique({ where: { email } });
    if (!admin) {
      throw new UnauthorizedError("Invalid admin credentials");
    }
    if (!admin.isActive) {
      throw new ForbiddenError("Platform admin account is disabled");
    }

    const valid = await bcrypt.compare(input.password, admin.passwordHash);
    if (!valid) {
      throw new UnauthorizedError("Invalid admin credentials");
    }

    const refreshToken = crypto.randomBytes(48).toString("hex");
    const expiresAt = new Date(
      Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000,
    );

    await prisma.$transaction([
      prisma.platformAdminSession.create({
        data: {
          id: uuidv7(),
          adminId: admin.id,
          refreshTokenHash: hashToken(refreshToken),
          userAgent: input.userAgent ?? null,
          ipAddress: input.ipAddress ?? null,
          expiresAt,
        },
      }),
      prisma.platformAdmin.update({
        where: { id: admin.id },
        data: { lastLoginAt: new Date() },
      }),
    ]);

    const tenants = await this.listTenants();

    return {
      accessToken: this.signAccess(admin),
      refreshToken,
      admin: {
        id: admin.id,
        email: admin.email,
        firstName: admin.firstName,
        lastName: admin.lastName,
        role: admin.role,
      },
      tenants,
    };
  }

  async refresh(refreshToken: string) {
    const hash = hashToken(refreshToken);
    const session = await prisma.platformAdminSession.findUnique({
      where: { refreshTokenHash: hash },
      include: { admin: true },
    });

    if (
      !session ||
      session.revokedAt ||
      session.expiresAt < new Date() ||
      !session.admin.isActive
    ) {
      throw new UnauthorizedError("Invalid or expired admin refresh token");
    }

    const nextRefresh = crypto.randomBytes(48).toString("hex");
    const nextExpires = new Date(
      Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000,
    );

    await prisma.$transaction([
      prisma.platformAdminSession.update({
        where: { id: session.id },
        data: { revokedAt: new Date() },
      }),
      prisma.platformAdminSession.create({
        data: {
          id: uuidv7(),
          adminId: session.adminId,
          refreshTokenHash: hashToken(nextRefresh),
          expiresAt: nextExpires,
        },
      }),
    ]);

    return {
      accessToken: this.signAccess(session.admin),
      refreshToken: nextRefresh,
    };
  }

  async logout(refreshToken: string) {
    await prisma.platformAdminSession.updateMany({
      where: { refreshTokenHash: hashToken(refreshToken), revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { loggedOut: true };
  }

  async listTenants() {
    return prisma.tenant.findMany({
      where: { deletedAt: null },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        slug: true,
        status: true,
      },
    });
  }
}
