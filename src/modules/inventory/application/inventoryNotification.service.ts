import React from "react";
import { db } from "../../../shared/kernel/prisma";
import { sendMail } from "../../../shared/kernel/mailer";
import { LowStockAlertEmail } from "../../../notification/emails/LowStockAlertEmail";

export async function checkAndNotifyLowStock(
  tenantId: string,
  inventoryItemId: string,
): Promise<void> {
  try {
    const prisma = db();

    // 1. Fetch item with location and tenant
    const item = await prisma.inventoryItem.findFirst({
      where: { id: inventoryItemId, tenantId },
      include: {
        location: true,
        tenant: true,
      },
    });

    if (!item || !item.isActive || item.deletedAt) {
      return;
    }

    const currentStock = Number(item.currentStock);
    const reorderLevel = Number(item.reorderLevel ?? 0);

    // Only alert if stock has reached or fallen below reorder level
    if (reorderLevel <= 0 || currentStock > reorderLevel) {
      return;
    }

    // 2. Fetch active memberships with their roles and users
    const activeMembers = await prisma.membership.findMany({
      where: {
        tenantId,
        status: "ACTIVE",
        deletedAt: null,
      },
      include: {
        user: true,
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    // 3. Find Inventory Managers first
    const inventoryManagers = activeMembers.filter((m) =>
      m.roles.some((r) => {
        const name = (r.role?.name || "").toLowerCase();
        const code = (r.role?.code || "").toUpperCase();
        return (
          name.includes("inventory") ||
          name.includes("store") ||
          name.includes("procurement") ||
          name.includes("pharmacy") ||
          code === "INVENTORY_MANAGER" ||
          code === "STORE_KEEPER"
        );
      }),
    );

    // 4. If no inventory manager, fallback to Super Admin / Admin / Owner
    let recipients: Array<{ email: string; name: string }> = [];

    if (inventoryManagers.length > 0) {
      recipients = inventoryManagers
        .filter((m) => m.user?.email)
        .map((m) => ({
          email: m.user.email,
          name: `${m.user.firstName || ""} ${m.user.lastName || ""}`.trim() || "Inventory Manager",
        }));
    } else {
      const superAdmins = activeMembers.filter(
        (m) =>
          m.type === "OWNER" ||
          m.roles.some((r) => {
            const name = (r.role?.name || "").toLowerCase();
            const code = (r.role?.code || "").toUpperCase();
            return (
              name.includes("super admin") ||
              name.includes("admin") ||
              code === "SUPER_ADMIN" ||
              code === "ADMIN" ||
              code === "OWNER"
            );
          }),
      );

      recipients = superAdmins
        .filter((m) => m.user?.email)
        .map((m) => ({
          email: m.user.email,
          name: `${m.user.firstName || ""} ${m.user.lastName || ""}`.trim() || "Administrator",
        }));
    }

    if (recipients.length === 0) {
      console.warn(`[low-stock-alert] No eligible recipients found for tenant ${tenantId}`);
      return;
    }

    const tenantName = item.tenant?.name || "VitalCore Specialist Hospital";
    const locationName = item.location?.name || "Central Hospital Store";
    const unitOfMeasure = item.unitOfMeasure || "Units";
    const category = item.type;

    // 5. Send email to each recipient
    for (const recipient of recipients) {
      const emailElement = React.createElement(LowStockAlertEmail, {
        recipientName: recipient.name,
        itemName: item.name,
        itemCode: item.code,
        category,
        currentStock,
        reorderLevel,
        unitOfMeasure,
        locationName,
        tenantName,
      });

      const res = await sendMail({
        to: recipient.email,
        subject: `⚠️ [Low Stock Alert] ${item.name} (${item.code}) reached reorder level`,
        react: emailElement,
      });

      if (res.error) {
        console.warn(`[low-stock-alert] Failed to send email to ${recipient.email}:`, res.error.message);
      } else {
        console.log(`[low-stock-alert] Sent reorder notification for "${item.name}" to ${recipient.email}`);
      }
    }
  } catch (err) {
    console.error("[low-stock-alert] Error triggering low stock alert:", err);
  }
}

