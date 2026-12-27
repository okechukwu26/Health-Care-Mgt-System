import { InviteEmailProps } from "./../../notification/emails/inviteEmail";
import { EventEmitter } from "node:events";
import { currentTenantId } from "./tenantContext";
import { OtpPurpose } from "../../generated/prisma/enums";
export interface PatientAccountEmail {
  email: string;
  firstName: string;
  lastName: string;
  temporaryPassword: string;
  tenantName: string;
  loginUrl: string;
}
/**
 * Domain events that cross module boundaries.
 * Add to this map as new cross-module flows appear — it's the contract
 * between modules, so treat changes to it like an API change.
 */
export interface DomainEvents {
  "member.role.changed": {
    membershipId: string;
    tenantId: string;
  };
  "compliance.break_glass.granted": {
    breakGlassId: string;
    userId: string;
    patientId: string;
    reason: string;
    expiresAt: string;
    tenantId: string;
  };
  "compliance.bulk_read.alert": {
    userId: string;
    entityType: string;
    recordCount: number;
    tenantId: string;
  };
  "compliance.breach.reported": {
    incidentId: string;
    title: string;
    severity: string;
    ndpcNotificationDueAt: string;
    tenantId: string;
  };
  "encounter.closed": {
    encounterId: string;
    patientId: string;
    tenantId: string;
  };
  "patient.registered": { patientId: string; tenantId: string };
  "invoice.paid": { invoiceId: string; tenantId: string };
  // Emitted once, right after a tenant + its owner user are created —
  // subscription listens for this to open the initial trial.
  "tenant.created": { tenantId: string; ownerUserId: string };
  "welcome.email": {
    userId: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  "invite.email": InviteEmailProps;
  "otp.email": {
    userId: string;
    tenantId: string;
    purpose: OtpPurpose;
    email: string;
    firstName: string;
    lastName: string;
    otp: string;
  };
  "password.reset": {
    firstName: string;
    lastName: string;
    expireAt: string;
    otpCode: string;
    email: string;
  };
  "create.role.tenant": {
    tenantId: string;
  };
  "patientAccount.created": PatientAccountEmail;
  "appointment.changed": {
    appointmentId: string;
    action: "BOOKED" | "RESCHEDULED" | "CANCELLED" | "CHANGE_REQUESTED" | "CHANGE_ACCEPTED" | "CHANGE_REJECTED";
    tenantId: string;
  };
}

class TypedEventBus {
  private emitter = new EventEmitter();

  constructor() {
    // Cross-module handlers can be slow (invoice generation, notifications).
    // Raise the default limit rather than silently swallowing a warning.
    this.emitter.setMaxListeners(50);
  }

  emit<K extends keyof DomainEvents>(
    event: K,
    payload: Omit<DomainEvents[K], "tenantId"> & { tenantId?: string },
  ): void {
    const fullPayload = {
      ...payload,
      tenantId: payload.tenantId ?? currentTenantId(),
    } as DomainEvents[K];
    this.emitter.emit(event, fullPayload);
  }

  on<K extends keyof DomainEvents>(
    event: K,
    handler: (payload: DomainEvents[K]) => void | Promise<void>,
  ): void {
    this.emitter.on(event, (payload: DomainEvents[K]) => {
      // Handlers run detached from the request's async context by design —
      // errors here must not crash the request that triggered them.
      Promise.resolve(handler(payload)).catch((err) => {
        console.error(`[eventBus] handler for "${event}" failed`, err);
      });
    });
  }
}

export const eventBus = new TypedEventBus();
