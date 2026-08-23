import type { FC } from "react";
import { MembershipType } from "../../generated/prisma/enums";
export interface InviteEmailProps {
    firstName: string;
    lastName: string;
    inviterName: string;
    tenantName: string;
    type: MembershipType;
    tenantLogoUrl?: string;
    email: string;
    role: string;
    inviteUrl: string;
    expiresInHours?: number;
}
export declare const InviteEmail: FC<InviteEmailProps>;
//# sourceMappingURL=inviteEmail.d.ts.map