-- AlterTable
ALTER TABLE `TenantSubscription` ADD COLUMN `pendingChangeType` ENUM('NONE', 'RENEWAL', 'UPGRADE', 'DOWNGRADE') NOT NULL DEFAULT 'NONE',
    ADD COLUMN `pendingEffectiveAt` DATETIME(3) NULL,
    ADD COLUMN `pendingPlanId` VARCHAR(191) NULL,
    ADD COLUMN `pendingPlanPriceId` VARCHAR(191) NULL;
