import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Body, Container, Head, Html, Img, Preview, Section, Text, } from "@react-email/components";
export const EmailLayout = ({ previewText, tenantName, tenantLogoUrl, children, }) => (_jsxs(Html, { children: [_jsx(Head, {}), _jsx(Preview, { children: previewText }), _jsx(Body, { style: {
                backgroundColor: "#F9FAFB",
                fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
            }, children: _jsxs(Container, { style: {
                    background: "#ffffff",
                    borderRadius: "12px",
                    border: "0.5px solid #E5E7EB",
                    padding: "32px",
                    maxWidth: "480px",
                    margin: "32px auto",
                }, children: [_jsx(Section, { style: { marginBottom: "24px" }, children: tenantLogoUrl ? (_jsx(Img, { src: tenantLogoUrl, height: "32", alt: tenantName })) : (_jsx(Text, { style: {
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#111827",
                                margin: 0,
                            }, children: tenantName })) }), children, _jsxs(Text, { style: { fontSize: "12px", color: "#9CA3AF", marginTop: "24px" }, children: ["This email was sent by ", tenantName] })] }) })] }));
//# sourceMappingURL=EmailLayout.js.map