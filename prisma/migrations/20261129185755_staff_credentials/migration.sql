-- CreateTable
CREATE TABLE `StaffCredential` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `staffProfileId` VARCHAR(191) NOT NULL,
    `type` ENUM('DEGREE', 'MASTERS', 'DOCTORATE', 'O_LEVEL', 'PROFESSIONAL_CERT', 'LICENSE', 'FELLOWSHIP', 'RESIDENCY_CERT', 'OTHER') NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NULL,
    `fileUrl` VARCHAR(191) NOT NULL,
    `fileKey` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `reviewedById` VARCHAR(191) NULL,
    `reviewedAt` DATETIME(3) NULL,
    `rejectionReason` VARCHAR(191) NULL,
    `issuedBy` VARCHAR(191) NULL,
    `issuedDate` DATETIME(3) NULL,
    `expiryDate` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `deletedAt` DATETIME(3) NULL,

    INDEX `StaffCredential_tenantId_staffProfileId_idx`(`tenantId`, `staffProfileId`),
    INDEX `StaffCredential_tenantId_status_idx`(`tenantId`, `status`),
    INDEX `StaffCredential_staffProfileId_status_idx`(`staffProfileId`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `StaffCredential` ADD CONSTRAINT `StaffCredential_tenantId_fkey` FOREIGN KEY (`tenantId`) REFERENCES `Tenant`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StaffCredential` ADD CONSTRAINT `StaffCredential_staffProfileId_fkey` FOREIGN KEY (`staffProfileId`) REFERENCES `StaffProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StaffCredential` ADD CONSTRAINT `StaffCredential_reviewedById_fkey` FOREIGN KEY (`reviewedById`) REFERENCES `Membership`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
