import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Body, Container, Head, Hr, Html, Img, Preview, Section, Text, } from "@react-email/components";
export const InviteEmailLayout = ({ previewText, tenantName, tenantLogoUrl, children }) => (_jsxs(Html, { children: [_jsx(Head, {}), _jsx(Preview, { children: previewText }), _jsx(Body, { style: styles.body, children: _jsxs(Container, { style: styles.container, children: [_jsx(Section, { style: styles.header, children: tenantLogoUrl ? (_jsx(Img, { src: tenantLogoUrl, alt: tenantName, height: 36, style: styles.logo })) : (_jsx(Text, { style: styles.logoFallback, children: tenantName })) }), _jsx(Section, { style: styles.card, children: children }), _jsx(Hr, { style: styles.divider }), _jsxs(Text, { style: styles.footer, children: ["\u00A9 ", new Date().getFullYear(), " ", tenantName, ". All rights reserved."] }), _jsxs(Text, { style: styles.footerSub, children: ["You received this email because someone invited you to join", " ", tenantName, ". If you weren't expecting this, you can safely ignore it."] })] }) })] }));
export const styles = {
    body: {
        backgroundColor: "#F3F4F6",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        margin: 0,
        padding: "32px 0",
    },
    container: {
        maxWidth: "520px",
        margin: "0 auto",
    },
    header: {
        textAlign: "center",
        marginBottom: "24px",
    },
    logo: {
        objectFit: "contain",
        margin: "0 auto",
    },
    logoFallback: {
        fontSize: "18px",
        fontWeight: 700,
        color: "#111827",
        margin: 0,
        textAlign: "center",
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        padding: "32px",
        border: "0.5px solid #E5E7EB",
    },
    heading: {
        fontSize: "20px",
        fontWeight: 700,
        color: "#111827",
        margin: "0 0 8px",
        letterSpacing: "-0.02em",
    },
    subheading: {
        fontSize: "14px",
        color: "#6B7280",
        margin: "0 0 24px",
        lineHeight: "22px",
    },
    infoCard: {
        background: "#F9FAFB",
        border: "0.5px solid #E5E7EB",
        borderRadius: "12px",
        padding: "4px 16px",
        marginBottom: "24px",
    },
    rowLabel: {
        fontSize: "12px",
        fontWeight: 600,
        color: "#9CA3AF",
        margin: 0,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
    },
    rowValue: {
        fontSize: "13px",
        fontWeight: 600,
        color: "#374151",
        margin: 0,
        textAlign: "right",
    },
    button: {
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
        marginBottom: "16px",
    },
    expiry: {
        fontSize: "12px",
        color: "#9CA3AF",
        margin: "0 0 20px",
        textAlign: "center",
        lineHeight: "18px",
    },
    fallbackBox: {
        background: "#F9FAFB",
        border: "0.5px solid #E5E7EB",
        borderRadius: "8px",
        padding: "12px 16px",
    },
    fallbackLabel: {
        fontSize: "11px",
        color: "#9CA3AF",
        margin: "0 0 4px",
    },
    fallbackLink: {
        fontSize: "11px",
        color: "#3182CE",
        margin: 0,
        wordBreak: "break-all",
    },
    divider: {
        borderColor: "#E5E7EB",
        margin: "24px 0 16px",
    },
    footer: {
        fontSize: "12px",
        color: "#9CA3AF",
        textAlign: "center",
        margin: "0 0 4px",
    },
    footerSub: {
        fontSize: "11px",
        color: "#D1D5DB",
        textAlign: "center",
        margin: 0,
        lineHeight: "16px",
    },
};
//# sourceMappingURL=InviteEmailLayout.js.map