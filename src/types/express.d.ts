import { SubscriptionStatus } from "../generated/prisma/enums";

export interface AuthContext {
  userId: string;

  tenantId: string;

  membershipId: string;
  membershipType?: string;

  roles: Roles[];
  tenantName: string;

  sessionId: string;
  isSuperAdmin: boolean;
  assignedLocationId?: string | null;
  currentSubscription: {
    id: string;
    trialEndsAt: Date;
    status: SubscriptionStatus;
  };
}
export interface Roles {
  id: string;
  name: string;
  code: string;
}

export interface PatientAuthContext {
  patientAccountId: string;
  patientId: string;
  tenantId: string;
  sessionId: string;
}

export interface PlatformAdminContext {
  adminId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      auth: AuthContext;
      patientAuth?: PatientAuthContext;
      platformAdmin?: PlatformAdminContext;
    }
  }
}
export {};
