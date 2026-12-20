-- CreateTable
CREATE TABLE `StaffCompensation` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `staffProfileId` VARCHAR(191) NOT NULL,
    `basicSalary` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `allowances` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `deductionRatePercent` DECIMAL(5, 2) NOT NULL DEFAULT 12,
    `currency` ENUM('NGN', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'ZAR', 'GHS', 'KES') NOT NULL DEFAULT 'NGN',
    `isPayrollEligible` BOOLEAN NOT NULL DEFAULT true,
    `excludedReason` VARCHAR(255) NULL,
    `updatedById` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `StaffCompensation_staffProfileId_key`(`staffProfileId`),
    INDEX `StaffCompensation_tenantId_isPayrollEligible_idx`(`tenantId`, `isPayrollEligible`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PayrollCycle` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `cycleMonth` VARCHAR(20) NOT NULL,
    `cycleYear` VARCHAR(8) NOT NULL,
    `status` ENUM('DRAFT', 'PAID') NOT NULL DEFAULT 'DRAFT',
    `currency` ENUM('NGN', 'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'ZAR', 'GHS', 'KES') NOT NULL DEFAULT 'NGN',
    `totalStaff` INTEGER NOT NULL DEFAULT 0,
    `totalGrossPay` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `totalDeductions` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `totalNetPay` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `runById` VARCHAR(191) NULL,
    `runAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `PayrollCycle_tenantId_status_idx`(`tenantId`, `status`),
    UNIQUE INDEX `PayrollCycle_tenantId_cycleMonth_cycleYear_key`(`tenantId`, `cycleMonth`, `cycleYear`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PayrollEntry` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `cycleId` VARCHAR(191) NOT NULL,
    `staffProfileId` VARCHAR(191) NOT NULL,
    `staffName` VARCHAR(200) NOT NULL,
    `role` VARCHAR(120) NOT NULL,
    `basicSalary` DECIMAL(12, 2) NOT NULL,
    `allowances` DECIMAL(12, 2) NOT NULL,
    `taxPensionDeductions` DECIMAL(12, 2) NOT NULL,
    `netSalary` DECIMAL(12, 2) NOT NULL,
    `status` ENUM('PENDING', 'PAID', 'EXCLUDED') NOT NULL DEFAULT 'PENDING',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `PayrollEntry_tenantId_cycleId_idx`(`tenantId`, `cycleId`),
    UNIQUE INDEX `PayrollEntry_cycleId_staffProfileId_key`(`cycleId`, `staffProfileId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `StaffCompensation` ADD CONSTRAINT `StaffCompensation_tenantId_fkey` FOREIGN KEY (`tenantId`) REFERENCES `Tenant`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StaffCompensation` ADD CONSTRAINT `StaffCompensation_staffProfileId_fkey` FOREIGN KEY (`staffProfileId`) REFERENCES `StaffProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PayrollCycle` ADD CONSTRAINT `PayrollCycle_tenantId_fkey` FOREIGN KEY (`tenantId`) REFERENCES `Tenant`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PayrollEntry` ADD CONSTRAINT `PayrollEntry_tenantId_fkey` FOREIGN KEY (`tenantId`) REFERENCES `Tenant`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PayrollEntry` ADD CONSTRAINT `PayrollEntry_cycleId_fkey` FOREIGN KEY (`cycleId`) REFERENCES `PayrollCycle`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PayrollEntry` ADD CONSTRAINT `PayrollEntry_staffProfileId_fkey` FOREIGN KEY (`staffProfileId`) REFERENCES `StaffProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
