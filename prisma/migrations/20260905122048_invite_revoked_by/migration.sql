-- AlterTable
ALTER TABLE `MembershipInvite` ADD COLUMN `revokedById` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `MembershipInvite` ADD CONSTRAINT `MembershipInvite_revokedById_fkey` FOREIGN KEY (`revokedById`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
