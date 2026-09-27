-- DropForeignKey
ALTER TABLE `Bed` DROP FOREIGN KEY `Bed_roomId_fkey`;

-- AddForeignKey
ALTER TABLE `Bed` ADD CONSTRAINT `Bed_roomId_fkey` FOREIGN KEY (`roomId`) REFERENCES `Room`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
