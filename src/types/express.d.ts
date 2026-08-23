import { SubscriptionStatus } from "../generated/prisma/enums";

export interface AuthContext {
  userId: string;

  tenantId: string;

  membershipId: string;

  role: MembershipRole;

  sessionId: string;
  currentSubscription: {
    id: string;
    trialEndsAt: Date;
    status: SubscriptionStatus;
  };
}
declare global {
  namespace Express {
    interface Request {
      auth: AuthContext;
    }
  }
}
export {};
