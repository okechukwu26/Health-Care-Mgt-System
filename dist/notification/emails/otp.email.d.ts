import type { FC } from "react";
export type OtpPurpose = "EMAIL_VERIFICATION" | "LOGIN_2FA" | "PASSWORD_RESET";
export interface OtpEmailProps {
    firstName: string;
    lastName: string;
    code: string;
    purpose: OtpPurpose;
    expiryMinutes: number;
    tenantName: string;
    tenantLogoUrl?: string;
}
export declare const OtpEmail: FC<OtpEmailProps>;
export default OtpEmail;
//# sourceMappingURL=otp.email.d.ts.map