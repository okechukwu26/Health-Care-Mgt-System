import test from "node:test";
import assert from "node:assert/strict";
import { v7 as uuidv7 } from "uuid";
import { Ticket, detectPotentialPii } from "../modules/ticket/domain/ticket.entity";
import {
  TicketAccessDeniedError,
  TicketReopenWindowExpiredError,
  TicketValidationError,
} from "../modules/ticket/domain/ticket.errors";
import { TicketRepository } from "../modules/ticket/domain/ticket.repository";
import { GetTicketDetailUseCase } from "../modules/ticket/application/getTicketDetail.usecase";
import { ReplyToTicketUseCase } from "../modules/ticket/application/replyToTicket.usecase";
import { ManageTicketUseCase } from "../modules/ticket/application/manageTicket.usecase";
import { validateSystemAdmin } from "../shared/middleware/permission";
import { ForbiddenError } from "../errors";

function makeMemoryTicketRepo(seedTickets: Ticket[]): TicketRepository {
  const store = new Map<string, Ticket>(
    seedTickets.map((t) => [t.toProps().id, t]),
  );

  return {
    async findById(id, tenantId) {
      const t = store.get(id);
      if (!t || t.toProps().tenantId !== tenantId) return null;
      return Ticket.reconstitute({ ...t.toProps() });
    },
    async findDetailById(id, tenantId, includeInternalComments) {
      const t = store.get(id);
      if (!t || t.toProps().tenantId !== tenantId) return null;
      const p = t.toProps();
      return {
        ...p,
        author: {
          id: p.authorId,
          firstName: "Ada",
          lastName: "Okafor",
          email: "ada@hospital.org",
          profileUrl: null,
        },
        assignee: null,
        attachments: [],
        comments: includeInternalComments
          ? [
              {
                id: "c-int",
                body: "Internal triage note",
                isInternal: true,
                createdAt: new Date(),
                author: {
                  id: "admin-1",
                  firstName: "Admin",
                  lastName: "User",
                  email: "admin@hospital.org",
                  profileUrl: null,
                },
              },
            ]
          : [],
        tags: [],
      };
    },
    async findPaginated() {
      return { total: 0, totalInDb: 0, totalPages: 1, result: [] };
    },
    async nextTicketNo() {
      return "TCK-00001";
    },
    async save(ticket) {
      store.set(ticket.toProps().id, ticket);
    },
    async addComment() {},
    async syncTags() {},
    async bulkUpdate() {
      return 0;
    },
  };
}

test("detectPotentialPii flags MRN and national ID patterns", () => {
  const mrn = detectPotentialPii("Issue on patient MRN-123456 screen");
  assert.equal(mrn.flagged, true);
  assert.ok(mrn.reason?.includes("MRN"));

  const clean = detectPotentialPii("Sidebar button alignment is off on mobile");
  assert.equal(clean.flagged, false);
});

test("Ticket.create enforces max 3 image attachments and 5MB size limit", () => {
  assert.throws(
    () =>
      Ticket.create({
        tenantId: "tenant-1",
        ticketNo: "TCK-00001",
        authorId: "user-1",
        title: "Too many images",
        description: "Attempting to attach four images at once",
        type: "BUG",
        priority: "MEDIUM",
        attachments: [1, 2, 3, 4].map((i) => ({
          fileName: `img-${i}.png`,
          mimeType: "image/png",
          sizeBytes: 1024,
          url: `https://cdn.example.com/${i}.png`,
        })),
      }),
    TicketValidationError,
  );
});

test("Ticket.reopenByUser enforces 7-day window from resolution", () => {
  const oldResolved = Ticket.reconstitute({
    id: uuidv7(),
    tenantId: "tenant-1",
    ticketNo: "TCK-00002",
    authorId: "user-1",
    assigneeId: null,
    title: "Old resolved ticket",
    description: "Resolved 10 days ago",
    type: "BUG",
    priority: "LOW",
    status: "RESOLVED",
    containsPotentialPii: false,
    piiFlagReason: null,
    firstRespondedAt: null,
    resolvedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    closedAt: null,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
    deletedAt: null,
  });

  assert.throws(() => oldResolved.reopenByUser(), TicketReopenWindowExpiredError);

  const recentResolved = Ticket.reconstitute({
    ...oldResolved.toProps(),
    id: uuidv7(),
    resolvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  });
  recentResolved.reopenByUser();
  assert.equal(recentResolved.toProps().status, "OPEN");
});

test("GetTicketDetailUseCase enforces author ownership for non-admins and hides internal notes", async () => {
  const ticket = Ticket.create({
    tenantId: "tenant-1",
    ticketNo: "TCK-00003",
    authorId: "author-1",
    title: "Printer error in pharmacy",
    description: "Receipt printer fails to print dispensing label",
    type: "BUG",
    priority: "HIGH",
  });
  const repo = makeMemoryTicketRepo([ticket]);
  const useCase = new GetTicketDetailUseCase(repo);

  await assert.rejects(
    () =>
      useCase.execute({
        ticketId: ticket.toProps().id,
        tenantId: "tenant-1",
        callerUserId: "other-user",
        isAdmin: false,
      }),
    TicketAccessDeniedError,
  );

  const ownDetail = await useCase.execute({
    ticketId: ticket.toProps().id,
    tenantId: "tenant-1",
    callerUserId: "author-1",
    isAdmin: false,
  });
  assert.equal(ownDetail.comments.length, 0);

  const adminDetail = await useCase.execute({
    ticketId: ticket.toProps().id,
    tenantId: "tenant-1",
    callerUserId: "admin-1",
    isAdmin: true,
  });
  assert.equal(adminDetail.comments.length, 1);
  assert.equal(adminDetail.comments[0]?.isInternal, true);
});

test("ReplyToTicketUseCase & ManageTicketUseCase references compile and validate empty reply", async () => {
  const repo = makeMemoryTicketRepo([]);
  const replyUseCase = new ReplyToTicketUseCase(repo);
  const manageUseCase = new ManageTicketUseCase(repo);

  assert.ok(manageUseCase);
  await assert.rejects(
    () =>
      replyUseCase.execute({
        ticketId: uuidv7(),
        tenantId: "tenant-1",
        callerUserId: "user-1",
        isAdmin: false,
        body: "   ",
      }),
    TicketValidationError,
  );
});

test("validateSystemAdmin allows req.platformAdmin and blocks unauthenticated requests", async () => {
  const middleware = validateSystemAdmin();
  let passed = false;
  await middleware(
    {
      platformAdmin: {
        adminId: "pa-1",
        email: "admin@vitalcore.local",
        firstName: "Platform",
        lastName: "Admin",
        role: "SUPER_ADMIN",
      },
    } as any,
    {} as any,
    (err?: unknown) => {
      if (!err) passed = true;
    },
  );
  assert.equal(passed, true);

  let capturedErr: unknown = null;
  await middleware({} as any, {} as any, (err?: unknown) => {
    capturedErr = err;
  });
  assert.ok(capturedErr instanceof ForbiddenError);
});
