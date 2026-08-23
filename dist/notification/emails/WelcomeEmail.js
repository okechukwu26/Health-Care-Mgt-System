import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Section, Text } from "@react-email/components";
import { EmailLayout } from "./components/EmailLayout";
export const WelcomeEmail = ({ firstName, lastName, tenantName, tenantLogoUrl, role, loginUrl, }) => (_jsxs(EmailLayout, { previewText: `Welcome to ${tenantName} — your account is ready`, tenantName: tenantName, tenantLogoUrl: tenantLogoUrl, children: [_jsxs(Text, { style: { fontSize: "20px", fontWeight: 700, color: "#111827", margin: "0 0 8px", letterSpacing: "-0.02em" }, children: ["Welcome, ", firstName, " ", lastName, " \uD83D\uDC4B"] }), _jsxs(Text, { style: { fontSize: "14px", color: "#6B7280", margin: "0 0 24px", lineHeight: "20px" }, children: ["Your account has been created at ", _jsx("strong", { style: { color: "#374151" }, children: tenantName }), " as", " ", role, ". You're all set to get started."] }), _jsxs(Section, { style: {
                background: "#F9FAFB",
                border: "0.5px solid #E5E7EB",
                borderRadius: "12px",
                padding: "20px",
                marginBottom: "28px",
            }, children: [_jsx(Text, { style: { fontSize: "13px", fontWeight: 600, color: "#6B7280", margin: "0 0 12px" }, children: "Here's what you can do next" }), _jsx(Text, { style: { fontSize: "13px", color: "#374151", margin: "0 0 6px" }, children: "\u2713 Complete your profile" }), _jsx(Text, { style: { fontSize: "13px", color: "#374151", margin: "0 0 6px" }, children: "\u2713 Review your first assignments" }), _jsx(Text, { style: { fontSize: "13px", color: "#374151", margin: 0 }, children: "\u2713 Explore your dashboard" })] }), _jsx(Button, { href: loginUrl, style: {
                display: "block",
                background: "#3182CE",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 600,
                padding: "12px 0",
                borderRadius: "10px",
                textDecoration: "none",
                textAlign: "center",
                width: "100%",
                boxSizing: "border-box",
            }, children: "Go to your dashboard" }), _jsx(Text, { style: { fontSize: "12px", color: "#9CA3AF", margin: "20px 0 0", textAlign: "center" }, children: "Need help getting started? Just reply to this email." })] }));
export default WelcomeEmail;
//# sourceMappingURL=WelcomeEmail.js.map