process.env.DATABASE_URL ??= "mysql://test:test@localhost:3306/test";
import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { JwtTokenService } from "../modules/auth/infrastructure/jwtTokenService";
import { JwtPatientTokenService } from "../modules/patientAccount/infrastructure/jwtPatientTokenService";
import { createRateLimiter } from "../shared/middleware/rateLimit";
import { errorHandler } from "../shared/middleware/errorHandler";

test("JwtTokenService signs with HS256 and rejects alg:none or patient tokens", () => {
  const service = new JwtTokenService();
  const access = service.signAccess({
    userId: "u1",
    tenantId: "t1",
    membershipId: "m1",
    jti: "j1",
  });

  const decodedHeader = JSON.parse(
    Buffer.from(access.split(".")[0]!, "base64url").toString("utf8"),
  );
  assert.equal(decodedHeader.alg, "HS256");

  const verified = service.verifyAccess(access);
  assert.equal(verified.userId, "u1");
  assert.equal(verified.tenantId, "t1");

  // Refresh token must not verify as access token
  const refresh = service.signRefresh({
    userId: "u1",
    tenantId: "t1",
    membershipId: "m1",
    jti: "j1",
  });
  assert.throws(() => service.verifyAccess(refresh));

  // Unsigned alg:none token must be rejected
  const unsigned =
    Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString("base64url") +
    "." +
    Buffer.from(JSON.stringify({ userId: "u1", tokenType: "access" })).toString("base64url") +
    ".";
  assert.throws(() => service.verifyAccess(unsigned));
});

test("JwtPatientTokenService rejects staff tokens", () => {
  const staffService = new JwtTokenService();
  const patientService = new JwtPatientTokenService();

  const staffToken = staffService.signAccess({
    userId: "u1",
    tenantId: "t1",
    membershipId: "m1",
    jti: "j1",
  });
  assert.throws(() => patientService.verifyAccess(staffToken));

  const wrongType = jwt.sign(
    { patientAccountId: "pa1", tenantId: "t1", type: "staff", tokenType: "access" },
    (process.env.JWT_SECRET || process.env.JWT_AUTH_SECRET || "dev-only-local-secret-do-not-use-in-prod"),
    { algorithm: "HS256" },
  );
  assert.throws(() => patientService.verifyAccess(wrongType));
});

test("createRateLimiter blocks requests exceeding max with 429", async () => {
  const limiter = createRateLimiter({ windowMs: 60_000, max: 2 });
  let nextCount = 0;
  let lastStatus = 0;
  let lastBody: any = null;

  const req: any = { ip: "127.0.0.1", baseUrl: "/api/v1/auth", socket: {} };
  const makeRes = () => ({
    setHeader() { },
    status(code: number) {
      lastStatus = code;
      return {
        json(body: any) {
          lastBody = body;
        },
      };
    },
  });

  await limiter(req, makeRes() as any, () => { nextCount += 1; });
  await limiter(req, makeRes() as any, () => { nextCount += 1; });
  await limiter(req, makeRes() as any, () => { nextCount += 1; });

  assert.equal(nextCount, 2);
  assert.equal(lastStatus, 429);
  assert.equal(lastBody?.statusCode, 429);
});

test("errorHandler masks 500 error details in production", async () => {
  const prevEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";
  const origErr = console.error;
  console.error = () => { };

  let statusCode = 0;
  let jsonBody: any = null;
  const res: any = {
    status(code: number) {
      statusCode = code;
      return {
        json(body: any) {
          jsonBody = body;
          return body;
        },
      };
    },
  };

  try {
    await errorHandler(
      new Error("SELECT * FROM sensitive_table failed") as any,
      { method: "GET", originalUrl: "/api/v1/test" } as any,
      res,
      (() => { }) as any,
    );
    assert.equal(statusCode, 500);
    assert.equal(jsonBody.message, "Internal server error");
  } finally {
    console.error = origErr;
    process.env.NODE_ENV = prevEnv;
  }
});

test("AssignRoleToMembershipUseCase rejects cross-tenant membership IDOR", async () => {
  const { AssignRoleToMembershipUseCase } = await import("../modules/memberRole/application/assignRoleToMembership.usecase");
  const { db } = await import("../shared/kernel/prisma");
  const prismaAny = db() as any;
  const origFindFirst = prismaAny.membership.findFirst;
  prismaAny.membership.findFirst = async () => null;

  const uc = new AssignRoleToMembershipUseCase(
    { hasRole: async () => false, assign: async () => { } } as any,
    { findById: async () => ({ id: "role-1" }) } as any,
  );

  try {
    await assert.rejects(
      () => uc.execute("foreign-membership-id", "role-1", "tenant-a"),
      /Membership not found in this workspace/,
    );
  } finally {
    prismaAny.membership.findFirst = origFindFirst;
  }
});

test("Stripe and Flutterwave gateways are registered and validate webhooks", async () => {
  const { getPaymentGateway } = await import("../modules/payment/adapter/paymentGateway.factory");
  const { PaymentProvider } = await import("../generated/prisma/enums");

  const stripe = getPaymentGateway(PaymentProvider.STRIPE);
  const flw = getPaymentGateway(PaymentProvider.FLUTTERWAVE);
  assert.equal(stripe.provider, "STRIPE");
  assert.equal(flw.provider, "FLUTTERWAVE");

  process.env.FLUTTERWAVE_WEBHOOK_HASH = "test-flw-hash";
  assert.throws(() =>
    flw.constructWebhookEvent(Buffer.from("{}"), { "verif-hash": "wrong" }),
  );
  const parsed = flw.constructWebhookEvent(Buffer.from(JSON.stringify({ event: "charge.completed" })), {
    "verif-hash": "test-flw-hash",
  });
  assert.deepEqual(parsed, { event: "charge.completed" });
});
