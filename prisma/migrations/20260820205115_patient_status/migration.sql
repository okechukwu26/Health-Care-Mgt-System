-- AlterTable
ALTER TABLE `Patient` ADD COLUMN `primaryLocationId` VARCHAR(191) NULL,
    ADD COLUMN `registeredByMembershipId` VARCHAR(191) NULL,
    ADD COLUMN `status` ENUM('ACTIVE', 'INACTIVE', 'DECEASED') NOT NULL DEFAULT 'ACTIVE';

-- AddForeignKey
ALTER TABLE `Patient` ADD CONSTRAINT `Patient_registeredByMembershipId_fkey` FOREIGN KEY (`registeredByMembershipId`) REFERENCES `Membership`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Patient` ADD CONSTRAINT `Patient_primaryLocationId_fkey` FOREIGN KEY (`primaryLocationId`) REFERENCES `Location`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
