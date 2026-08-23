import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Section, Text } from "@react-email/components";
import { EmailLayout } from "./components/EmailLayout";
const PURPOSE_COPY = {
    EMAIL_VERIFICATION: {
        heading: "Verify your email",
        body: "Use the code below to confirm your email address.",
    },
    LOGIN_2FA: {
        heading: "Confirm it's you",
        body: "Enter this code to finish signing in.",
    },
    PASSWORD_RESET: {
        heading: "Reset your password",
        body: "Use the code below to reset your password.",
    },
};
export const OtpEmail = ({ firstName, lastName, code, purpose, expiryMinutes, tenantName, tenantLogoUrl, }) => {
    const copy = PURPOSE_COPY[purpose];
    const codeDigits = code.split("");
    return (_jsxs(EmailLayout, { previewText: `Your verification code is ${code}`, tenantName: tenantName, tenantLogoUrl: tenantLogoUrl, children: [_jsx(Text, { style: { fontSize: "20px", fontWeight: 700, color: "#111827", margin: "0 0 8px", letterSpacing: "-0.02em" }, children: copy.heading }), _jsxs(Text, { style: { fontSize: "14px", color: "#6B7280", margin: "0 0 28px", lineHeight: "20px" }, children: ["Hi ", firstName, " ", lastName, ", ", copy.body.charAt(0).toLowerCase() + copy.body.slice(1)] }), _jsx(Section, { style: {
                    background: "#F9FAFB",
                    border: "0.5px solid #E5E7EB",
                    borderRadius: "12px",
                    padding: "24px",
                    textAlign: "center",
                    marginBottom: "24px",
                }, children: _jsx("table", { role: "presentation", align: "center", cellPadding: 0, cellSpacing: 0, children: _jsx("tr", { children: codeDigits.map((digit, i) => (_jsx("td", { style: { padding: "0 4px" }, children: _jsx("div", { style: {
                                    width: "40px",
                                    height: "48px",
                                    background: "#ffffff",
                                    border: "1px solid #E5E7EB",
                                    borderRadius: "8px",
                                    fontSize: "24px",
                                    fontWeight: 700,
                                    color: "#111827",
                                    lineHeight: "48px",
                                    textAlign: "center",
                                }, children: digit }) }, i))) }) }) }), _jsxs(Text, { style: { fontSize: "13px", color: "#9CA3AF", margin: "0 0 4px", textAlign: "center" }, children: ["This code expires in ", expiryMinutes, " minutes."] }), _jsx(Text, { style: { fontSize: "13px", color: "#9CA3AF", margin: 0, textAlign: "center" }, children: "Didn't request this? You can safely ignore this email." })] }));
};
export default OtpEmail;
//# sourceMappingURL=otp.email.js.map