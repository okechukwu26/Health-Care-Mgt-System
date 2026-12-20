-- AlterTable
ALTER TABLE `AuditLog` ADD COLUMN `entryHash` VARCHAR(64) NULL,
    ADD COLUMN `locationId` VARCHAR(191) NULL,
    ADD COLUMN `prevHash` VARCHAR(64) NULL,
    ADD COLUMN `reason` TEXT NULL,
    ADD COLUMN `requestId` VARCHAR(191) NULL,
    MODIFY `action` ENUM('CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'EXPORT', 'APPROVE', 'REJECT', 'VIEW', 'PRINT', 'BREAK_GLASS', 'ANONYMIZE') NOT NULL;

-- AlterTable
ALTER TABLE `Diagnoses` ADD COLUMN `sensitivityCategory` ENUM('STANDARD', 'MENTAL_HEALTH', 'HIV_STATUS', 'REPRODUCTIVE') NOT NULL DEFAULT 'STANDARD';

-- AlterTable
ALTER TABLE `Encounter` ADD COLUMN `sensitivityCategory` ENUM('STANDARD', 'MENTAL_HEALTH', 'HIV_STATUS', 'REPRODUCTIVE') NOT NULL DEFAULT 'STANDARD';

-- AlterTable
ALTER TABLE `LabOrder` ADD COLUMN `sensitivityCategory` ENUM('STANDARD', 'MENTAL_HEALTH', 'HIV_STATUS', 'REPRODUCTIVE') NOT NULL DEFAULT 'STANDARD';

-- AlterTable
ALTER TABLE `Patient` ADD COLUMN `anonymizedAt` DATETIME(3) NULL,
    ADD COLUMN `emailHash` VARCHAR(64) NULL,
    ADD COLUMN `encryptionKeyVersion` INTEGER NULL,
    ADD COLUMN `legalHold` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `legalHoldReason` TEXT NULL,
    ADD COLUMN `nationalIdEnc` TEXT NULL,
    ADD COLUMN `nationalIdHash` VARCHAR(64) NULL,
    ADD COLUMN `phoneHash` VARCHAR(64) NULL;

-- AlterTable
ALTER TABLE `User` ADD COLUMN `failedLoginAttempts` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `lockedUntil` DATETIME(3) NULL,
    ADD COLUMN `mfaBackupCodesHash` JSON NULL,
    ADD COLUMN `mfaEnabled` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `mfaSecretEnc` TEXT NULL;

-- CreateTable
CREATE TABLE `BreakGlassAccess` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `membershipId` VARCHAR(191) NOT NULL,
    `patientId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NULL,
    `reason` TEXT NOT NULL,
    `grantedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiresAt` DATETIME(3) NOT NULL,
    `revokedAt` DATETIME(3) NULL,
    `ipAddress` VARCHAR(191) NULL,
    `requestId` VARCHAR(191) NULL,

    INDEX `BreakGlassAccess_tenantId_userId_patientId_expiresAt_idx`(`tenantId`, `userId`, `patientId`, `expiresAt`),
    INDEX `BreakGlassAccess_tenantId_grantedAt_idx`(`tenantId`, `grantedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TenantEncryptionKey` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `keyVersion` INTEGER NOT NULL,
    `encryptedDek` TEXT NOT NULL,
    `kmsKeyId` VARCHAR(191) NULL,
    `algorithm` VARCHAR(191) NOT NULL DEFAULT 'aes-256-gcm',
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `rotatedAt` DATETIME(3) NULL,

    INDEX `TenantEncryptionKey_tenantId_isActive_idx`(`tenantId`, `isActive`),
    UNIQUE INDEX `TenantEncryptionKey_tenantId_keyVersion_key`(`tenantId`, `keyVersion`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PatientConsent` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `patientId` VARCHAR(191) NOT NULL,
    `purpose` VARCHAR(191) NOT NULL,
    `scope` VARCHAR(191) NOT NULL,
    `status` ENUM('GRANTED', 'WITHDRAWN') NOT NULL DEFAULT 'GRANTED',
    `grantedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `withdrawnAt` DATETIME(3) NULL,
    `capturedByUserId` VARCHAR(191) NULL,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `PatientConsent_tenantId_patientId_status_idx`(`tenantId`, `patientId`, `status`),
    INDEX `PatientConsent_tenantId_purpose_idx`(`tenantId`, `purpose`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DataSubjectRequest` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `patientId` VARCHAR(191) NOT NULL,
    `type` ENUM('ACCESS', 'RECTIFICATION', 'RESTRICTION', 'ERASURE') NOT NULL,
    `status` ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'REJECTED', 'RESTRICTED_CLINICAL') NOT NULL DEFAULT 'PENDING',
    `requestedByEmail` VARCHAR(191) NULL,
    `details` TEXT NULL,
    `legalBasis` TEXT NULL,
    `responseSummary` TEXT NULL,
    `dueAt` DATETIME(3) NOT NULL,
    `completedAt` DATETIME(3) NULL,
    `handledByUserId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `DataSubjectRequest_tenantId_status_dueAt_idx`(`tenantId`, `status`, `dueAt`),
    INDEX `DataSubjectRequest_tenantId_patientId_idx`(`tenantId`, `patientId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `RetentionPolicy` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `recordType` VARCHAR(191) NOT NULL,
    `retentionDays` INTEGER NOT NULL,
    `autoPurge` BOOLEAN NOT NULL DEFAULT false,
    `anonymizeOnErasure` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `RetentionPolicy_tenantId_idx`(`tenantId`),
    UNIQUE INDEX `RetentionPolicy_tenantId_recordType_key`(`tenantId`, `recordType`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DataBreachIncident` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `severity` ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL DEFAULT 'HIGH',
    `status` ENUM('DETECTED', 'CONTAINED', 'INVESTIGATING', 'NOTIFIED_NDPC', 'CLOSED') NOT NULL DEFAULT 'DETECTED',
    `description` TEXT NOT NULL,
    `affectedRecordCount` INTEGER NULL,
    `detectedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `ndpcNotificationDueAt` DATETIME(3) NOT NULL,
    `ndpcNotifiedAt` DATETIME(3) NULL,
    `reportedByUserId` VARCHAR(191) NULL,
    `containmentNotes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `DataBreachIncident_tenantId_status_ndpcNotificationDueAt_idx`(`tenantId`, `status`, `ndpcNotificationDueAt`),
    INDEX `DataBreachIncident_tenantId_detectedAt_idx`(`tenantId`, `detectedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `AuditLog_tenantId_locationId_createdAt_idx` ON `AuditLog`(`tenantId`, `locationId`, `createdAt`);

-- CreateIndex
CREATE INDEX `AuditLog_requestId_idx` ON `AuditLog`(`requestId`);

-- CreateIndex
CREATE INDEX `Patient_tenantId_phoneHash_idx` ON `Patient`(`tenantId`, `phoneHash`);

-- CreateIndex
CREATE INDEX `Patient_tenantId_emailHash_idx` ON `Patient`(`tenantId`, `emailHash`);

-- CreateIndex
CREATE INDEX `Patient_tenantId_nationalIdHash_idx` ON `Patient`(`tenantId`, `nationalIdHash`);
