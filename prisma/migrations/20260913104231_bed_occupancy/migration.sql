/*
  Warnings:

  - A unique constraint covering the columns `[pendingPreviousMembershipId]` on the table `MembershipInvite` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `Bed` ADD COLUMN `bedType` VARCHAR(191) NULL,
    ADD COLUMN `name` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `BedOccupancy` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `bedId` VARCHAR(191) NOT NULL,
    `patientId` VARCHAR(191) NOT NULL,
    `admissionId` VARCHAR(191) NULL,
    `encounterId` VARCHAR(191) NULL,
    `checkedInById` VARCHAR(191) NULL,
    `checkedOutById` VARCHAR(191) NULL,
    `checkInAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expectedCheckOutAt` DATETIME(3) NULL,
    `checkOutAt` DATETIME(3) NULL,
    `status` ENUM('OCCUPIED', 'CHECKED_OUT', 'TRANSFERRED', 'CANCELLED') NOT NULL DEFAULT 'OCCUPIED',
    `notes` TEXT NULL,
    `transferReason` TEXT NULL,
    `dischargeNote` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `deletedAt` DATETIME(3) NULL,

    INDEX `BedOccupancy_tenantId_status_idx`(`tenantId`, `status`),
    INDEX `BedOccupancy_tenantId_bedId_idx`(`tenantId`, `bedId`),
    INDEX `BedOccupancy_tenantId_patientId_idx`(`tenantId`, `patientId`),
    INDEX `BedOccupancy_tenantId_checkInAt_idx`(`tenantId`, `checkInAt`),
    INDEX `BedOccupancy_tenantId_checkOutAt_idx`(`tenantId`, `checkOutAt`),
    INDEX `BedOccupancy_bedId_status_idx`(`bedId`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `MembershipInvite_pendingPreviousMembershipId_key` ON `MembershipInvite`(`pendingPreviousMembershipId`);

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_tenantId_fkey` FOREIGN KEY (`tenantId`) REFERENCES `Tenant`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_bedId_fkey` FOREIGN KEY (`bedId`) REFERENCES `Bed`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_patientId_fkey` FOREIGN KEY (`patientId`) REFERENCES `Patient`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_admissionId_fkey` FOREIGN KEY (`admissionId`) REFERENCES `Admission`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_encounterId_fkey` FOREIGN KEY (`encounterId`) REFERENCES `Encounter`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_checkedInById_fkey` FOREIGN KEY (`checkedInById`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BedOccupancy` ADD CONSTRAINT `BedOccupancy_checkedOutById_fkey` FOREIGN KEY (`checkedOutById`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `MembershipInvite` RENAME INDEX `MembershipInvite_previousMembershipId_fkey` TO `MembershipInvite_previousMembershipId_idx`;
