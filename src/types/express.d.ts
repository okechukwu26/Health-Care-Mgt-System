import { SubscriptionStatus } from "../generated/prisma/enums";

export interface AuthContext {
  userId: string;

  tenantId: string;

  membershipId: string;

  role: MembershipRole;
  tenantName: string;

  sessionId: string;
  currentSubscription: {
    id: string;
    trialEndsAt: Date;
    status: SubscriptionStatus;
  };
}

export interface PatientAuthContext {
  patientAccountId: string;
  patientId: string;
  tenantId: string;
  sessionId: string;
}

declare global {
  namespace Express {
    interface Request {
      auth: AuthContext;
      patientAuth?: PatientAuthContext;
    }
  }
}
export {};
