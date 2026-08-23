import { InviteEmailProps } from "./../../notification/emails/inviteEmail";
import { OtpPurpose } from "../../generated/prisma/enums";
/**
 * Domain events that cross module boundaries.
 * Add to this map as new cross-module flows appear — it's the contract
 * between modules, so treat changes to it like an API change.
 */
export interface DomainEvents {
    "encounter.closed": {
        encounterId: string;
        patientId: string;
        tenantId: string;
    };
    "patient.registered": {
        patientId: string;
        tenantId: string;
    };
    "invoice.paid": {
        invoiceId: string;
        tenantId: string;
    };
    "tenant.created": {
        tenantId: string;
        ownerUserId: string;
    };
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
}
declare class TypedEventBus {
    private emitter;
    constructor();
    emit<K extends keyof DomainEvents>(event: K, payload: Omit<DomainEvents[K], "tenantId">): void;
    on<K extends keyof DomainEvents>(event: K, handler: (payload: DomainEvents[K]) => void | Promise<void>): void;
}
export declare const eventBus: TypedEventBus;
export {};
//# sourceMappingURL=eventBus.d.ts.map