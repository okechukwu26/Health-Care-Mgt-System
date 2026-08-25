/*
  Warnings:

  - You are about to alter the column `form` on the `Medication` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(29))`.
  - You are about to alter the column `status` on the `Prescription` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(12))`.

*/
-- AlterTable
ALTER TABLE `InventoryItem` ADD COLUMN `medicationId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `Medication` MODIFY `form` ENUM('TABLET', 'CAPSULE', 'SYRUP', 'INJECTION', 'CREAM', 'OINTMENT', 'DROPS', 'INHALER', 'SUPPOSITORY', 'PATCH', 'OTHER') NULL;

-- AlterTable
ALTER TABLE `Prescription` MODIFY `status` ENUM('ACTIVE', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'ACTIVE';

-- CreateIndex
CREATE INDEX `InventoryItem_tenantId_medicationId_idx` ON `InventoryItem`(`tenantId`, `medicationId`);

-- AddForeignKey
ALTER TABLE `InventoryItem` ADD CONSTRAINT `InventoryItem_medicationId_fkey` FOREIGN KEY (`medicationId`) REFERENCES `Medication`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
