import { Section, Text, Button, Hr } from "@react-email/components";
import React, { FC } from "react";
import { EmailLayout } from "./components/EmailLayout";

export interface LowStockAlertEmailProps {
  recipientName: string;
  itemName: string;
  itemCode: string;
  category: string;
  currentStock: number;
  reorderLevel: number;
  unitOfMeasure?: string | undefined;
  locationName?: string | undefined;
  tenantName: string;
  tenantLogoUrl?: string | undefined;
  procurementUrl?: string | undefined;
}

export const LowStockAlertEmail: FC<LowStockAlertEmailProps> = ({
  recipientName,
  itemName,
  itemCode,
  category,
  currentStock,
  reorderLevel,
  unitOfMeasure = "Units",
  locationName = "Central Store / Depot",
  tenantName,
  tenantLogoUrl,
  procurementUrl = "https://app.yourdomain.com/dashboard",
}) => {
  const isOutOfStock = currentStock <= 0;

  return (
    <EmailLayout
      previewText={`[Low Stock Alert] Reorder threshold reached for ${itemName} (${itemCode})`}
      tenantName={tenantName}
      tenantLogoUrl={tenantLogoUrl}
    >
      <Text
        style={{
          fontSize: "20px",
          fontWeight: 700,
          color: isOutOfStock ? "#DC2626" : "#D97706",
          margin: "0 0 8px",
          letterSpacing: "-0.02em",
        }}
      >
        {isOutOfStock ? "⚠️ Out of Stock Alert" : "⚠️ Low Stock Reorder Threshold Reached"}
      </Text>

      <Text
        style={{
          fontSize: "14px",
          color: "#4B5563",
          margin: "0 0 20px",
          lineHeight: "22px",
        }}
      >
        Hello <strong style={{ color: "#111827" }}>{recipientName}</strong>, this is an automated alert from{" "}
        <strong style={{ color: "#111827" }}>{tenantName}</strong>. The inventory stock level for{" "}
        <strong style={{ color: "#111827" }}>{itemName}</strong> at{" "}
        <strong style={{ color: "#111827" }}>{locationName}</strong> has dropped to or below its configured reorder
        threshold.
      </Text>

      {/* Details Box */}
      <Section
        style={{
          background: "#F9FAFB",
          border: isOutOfStock ? "1px solid #FCA5A5" : "1px solid #FDE68A",
          borderRadius: "12px",
          padding: "20px 24px",
          marginBottom: "24px",
        }}
      >
        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
          <tbody>
            <tr>
              <td style={{ fontSize: "12px", color: "#6B7280", paddingBottom: "10px", width: "130px" }}>
                Item Name
              </td>
              <td style={{ fontSize: "13px", fontWeight: 700, color: "#111827", paddingBottom: "10px" }}>
                {itemName}
              </td>
            </tr>
            <tr>
              <td style={{ fontSize: "12px", color: "#6B7280", paddingBottom: "10px" }}>SKU / Code</td>
              <td style={{ fontSize: "13px", fontFamily: "monospace", fontWeight: 600, color: "#111827", paddingBottom: "10px" }}>
                {itemCode}
              </td>
            </tr>
            <tr>
              <td style={{ fontSize: "12px", color: "#6B7280", paddingBottom: "10px" }}>Category</td>
              <td style={{ fontSize: "13px", color: "#111827", paddingBottom: "10px" }}>{category}</td>
            </tr>
            <tr>
              <td style={{ fontSize: "12px", color: "#6B7280", paddingBottom: "10px" }}>Facility Location</td>
              <td style={{ fontSize: "13px", fontWeight: 600, color: "#111827", paddingBottom: "10px" }}>
                {locationName}
              </td>
            </tr>
            <tr>
              <td style={{ fontSize: "12px", color: "#6B7280", paddingBottom: "10px" }}>Current Stock</td>
              <td
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: isOutOfStock ? "#DC2626" : "#D97706",
                  paddingBottom: "10px",
                }}
              >
                {currentStock} {unitOfMeasure}
              </td>
            </tr>
            <tr>
              <td style={{ fontSize: "12px", color: "#6B7280" }}>Reorder Threshold</td>
              <td style={{ fontSize: "13px", fontWeight: 600, color: "#111827" }}>
                {reorderLevel} {unitOfMeasure}
              </td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Text
        style={{
          fontSize: "13px",
          color: "#4B5563",
          margin: "0 0 24px",
          lineHeight: "20px",
        }}
      >
        Please review this item and issue a procurement purchase requisition to avoid supply disruption.
      </Text>

      <Section style={{ textAlign: "center", marginBottom: "24px" }}>
        <Button
          href={procurementUrl}
          style={{
            backgroundColor: "#2563EB",
            color: "#ffffff",
            borderRadius: "8px",
            padding: "12px 24px",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Create Purchase Order
        </Button>
      </Section>

      <Hr style={{ borderColor: "#E5E7EB", margin: "24px 0" }} />

      <Text style={{ fontSize: "11px", color: "#9CA3AF", textAlign: "center" }}>
        You received this automated notification because you are an Inventory Manager or Super Administrator for {tenantName}.
      </Text>
    </EmailLayout>
  );
};

