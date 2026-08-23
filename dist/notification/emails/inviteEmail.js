import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Section, Text, } from "@react-email/components";
import { InviteEmailLayout, styles } from "./components/InviteEmailLayout";
export const InviteEmail = ({ firstName, lastName, inviterName, tenantName, tenantLogoUrl, role, inviteUrl, expiresInHours = 72, type, }) => {
    const expiryLabel = expiresInHours >= 24
        ? `${Math.floor(expiresInHours / 24)} days`
        : `${expiresInHours} hours`;
    return (_jsxs(InviteEmailLayout, { previewText: `${inviterName} invited you to join ${tenantName}`, tenantName: tenantName, tenantLogoUrl: tenantLogoUrl, children: [_jsxs(Text, { style: styles.heading, children: ["You're invited", firstName ? `, ${lastName}` : "", " \uD83C\uDF89"] }), _jsxs(Text, { style: styles.subheading, children: [_jsx("strong", { style: { color: "#374151" }, children: inviterName }), " has invited you to join ", _jsx("strong", { style: { color: "#374151" }, children: tenantName }), " ", "as ", _jsxs("strong", { style: { color: "#374151" }, children: [role, " role "] }), " and", " ", _jsxs("strong", { style: { color: "#374151" }, children: [type, " type"] }), "."] }), _jsxs(Section, { style: styles.infoCard, children: [_jsx(Row, { label: "Workspace", value: tenantName }), _jsx(Row, { label: "Your role", value: role }), _jsx(Row, { label: "Invited by", value: inviterName }), _jsx(Row, { label: "Link expires in", value: expiryLabel, last: true })] }), _jsx(Button, { href: inviteUrl, style: styles.button, children: "Accept invitation" }), _jsxs(Text, { style: styles.expiry, children: ["This invitation link expires in ", expiryLabel, ". After that you'll need to ask ", inviterName, " to send a new one."] }), _jsxs(Section, { style: styles.fallbackBox, children: [_jsx(Text, { style: styles.fallbackLabel, children: "Button not working? Paste this link into your browser:" }), _jsx(Text, { style: styles.fallbackLink, children: inviteUrl })] })] }));
};
// ─── detail row ───────────────────────────────────────────────────────────────
const Row = ({ label, value, last, }) => (_jsxs(Section, { style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
        borderBottom: last ? "none" : "0.5px solid #E5E7EB",
    }, children: [_jsx(Text, { style: styles.rowLabel, children: label }), _jsx(Text, { style: styles.rowValue, children: value })] }));
//# sourceMappingURL=inviteEmail.js.map