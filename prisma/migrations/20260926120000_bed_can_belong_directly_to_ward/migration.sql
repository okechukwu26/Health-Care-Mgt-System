-- Permit wards to own beds directly while retaining existing room-owned beds.
ALTER TABLE `Bed` ADD COLUMN `wardId` VARCHAR(191) NULL;

UPDATE `Bed`
INNER JOIN `Room` ON `Bed`.`roomId` = `Room`.`id`
SET `Bed`.`wardId` = `Room`.`wardId`;

ALTER TABLE `Bed`
  DROP INDEX `Bed_tenantId_roomId_code_key`,
  MODIFY `roomId` VARCHAR(191) NULL,
  MODIFY `wardId` VARCHAR(191) NOT NULL,
  ADD UNIQUE INDEX `Bed_tenantId_wardId_code_key`(`tenantId`, `wardId`, `code`),
  ADD INDEX `Bed_wardId_idx`(`wardId`),
  ADD CONSTRAINT `Bed_wardId_fkey` FOREIGN KEY (`wardId`) REFERENCES `Ward`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
