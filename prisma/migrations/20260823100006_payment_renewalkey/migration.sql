/*
  Warnings:

  - A unique constraint covering the columns `[subscriptionId,renewalKey]` on the table `Payment` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `Payment` ADD COLUMN `renewalKey` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `TenantSubscription` ADD COLUMN `gracePeriodEndsAt` DATETIME(3) NULL,
    ADD COLUMN `nextRenewalAttemptAt` DATETIME(3) NULL,
    ADD COLUMN `renewalAttempts` INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX `Payment_subscriptionId_renewalKey_key` ON `Payment`(`subscriptionId`, `renewalKey`);
