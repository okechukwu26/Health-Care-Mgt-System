import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Section, Text } from "@react-email/components";
import { PasswordResetLayout } from "./components/passwordResetLayout";
export const PasswordResetEmail = ({ firstName, lastName, otp, expiresInMinutes, }) => (_jsxs(PasswordResetLayout, { previewText: ` password reset code`, children: [_jsxs(Text, { style: {
                fontSize: "20px",
                fontWeight: 700,
                color: "#111827",
                margin: "0 0 8px",
                letterSpacing: "-0.02em",
            }, children: ["Hi, ", firstName, " ", lastName] }), _jsx(Text, { style: {
                fontSize: "14px",
                color: "#6B7280",
                margin: "0 0 28px",
                lineHeight: "22px",
            }, children: "We received a request to reset your password. Use the code below to proceed. Do not share this code with anyone." }), _jsxs(Section, { style: {
                background: "#F9FAFB",
                border: "0.5px solid #E5E7EB",
                borderRadius: "12px",
                padding: "24px 0",
                marginBottom: "24px",
                textAlign: "center",
            }, children: [_jsx(Text, { style: {
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "#9CA3AF",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        margin: "0 0 10px",
                    }, children: "Your reset code" }), _jsx(Text, { style: {
                        fontSize: "36px",
                        fontWeight: 800,
                        color: "#111827",
                        letterSpacing: "0.25em",
                        margin: "0 0 12px",
                        fontFamily: "monospace, Courier New, Courier",
                    }, children: otp.split("").join(" ") }), _jsx(Section, { style: {
                        display: "inline-block",
                        background: "#FEF3C7",
                        border: "0.5px solid #FDE68A",
                        borderRadius: "999px",
                        padding: "4px 14px",
                    }, children: _jsxs(Text, { style: {
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#92400E",
                            margin: 0,
                        }, children: ["Expires in ", expiresInMinutes] }) })] }), _jsx(Section, { style: {
                background: "#FFF7ED",
                border: "0.5px solid #FED7AA",
                borderRadius: "10px",
                padding: "14px 16px",
            }, children: _jsxs(Text, { style: {
                    fontSize: "12px",
                    color: "#9A3412",
                    margin: 0,
                    lineHeight: "18px",
                }, children: ["\uD83D\uDD12 ", _jsx("strong", { children: "Never share this code." }), " If you didn't request this, your account may be at risk \u2014 change your password immediately."] }) })] }));
export default PasswordResetEmail;
//# sourceMappingURL=passwordResetEmail.js.map