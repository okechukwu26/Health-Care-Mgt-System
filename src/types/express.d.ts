export interface AuthContext {
  userId: string;

  tenantId: string;

  membershipId: string;

  role: MembershipRole;

  sessionId: string;
}
declare global {
  namespace Express {
    interface Request {
      auth: AuthContext;
    }
  }
}
export {};
