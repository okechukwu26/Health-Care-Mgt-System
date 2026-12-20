-- DropForeignKey
ALTER TABLE `TicketComment` DROP FOREIGN KEY `TicketComment_authorId_fkey`;

-- DropIndex
DROP INDEX `TicketComment_authorId_fkey` ON `TicketComment`;

-- AlterTable
ALTER TABLE `TicketComment` ADD COLUMN `platformAuthorId` VARCHAR(191) NULL,
    MODIFY `authorId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `TicketComment` ADD CONSTRAINT `TicketComment_authorId_fkey` FOREIGN KEY (`authorId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TicketComment` ADD CONSTRAINT `TicketComment_platformAuthorId_fkey` FOREIGN KEY (`platformAuthorId`) REFERENCES `PlatformAdmin`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
