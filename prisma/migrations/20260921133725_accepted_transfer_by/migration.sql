-- AlterTable
ALTER TABLE `PatientTransfer` ADD COLUMN `acceptedByMembershipId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `PatientTransfer` ADD CONSTRAINT `PatientTransfer_acceptedByMembershipId_fkey` FOREIGN KEY (`acceptedByMembershipId`) REFERENCES `Membership`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
