import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Body, Container, Head, Html, Preview, Text, } from "@react-email/components";
export const PasswordResetLayout = ({ previewText, children, }) => (_jsxs(Html, { children: [_jsx(Head, {}), _jsx(Preview, { children: previewText }), _jsx(Body, { style: {
                backgroundColor: "#F9FAFB",
                fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
            }, children: _jsxs(Container, { style: {
                    background: "#ffffff",
                    borderRadius: "12px",
                    border: "0.5px solid #E5E7EB",
                    padding: "32px",
                    maxWidth: "480px",
                    margin: "32px auto",
                }, children: [children, _jsx(Text, { style: {
                            fontSize: "12px",
                            color: "#9CA3AF",
                            marginTop: "24px",
                            lineHeight: "18px",
                        }, children: ".If you didn't request a password reset, you can safely ignore this email \u2014 your password won't change." })] }) })] }));
//# sourceMappingURL=passwordResetLayout.js.map