-- CreateTable
CREATE TABLE `AppointmentChangeRequest` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `appointmentId` VARCHAR(191) NOT NULL,
    `proposedBy` ENUM('PATIENT', 'CLINICIAN') NOT NULL,
    `proposedByUserId` VARCHAR(191) NULL,
    `proposedByPatientId` VARCHAR(191) NULL,
    `proposedAt` DATETIME(3) NOT NULL,
    `durationMinutes` INTEGER NOT NULL DEFAULT 30,
    `message` TEXT NULL,
    `status` ENUM('PENDING', 'ACCEPTED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `respondedAt` DATETIME(3) NULL,
    `respondedByUserId` VARCHAR(191) NULL,
    `respondedByPatientId` VARCHAR(191) NULL,
    `responseMessage` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `AppointmentChangeRequest_tenantId_appointmentId_status_idx`(`tenantId`, `appointmentId`, `status`),
    INDEX `AppointmentChangeRequest_appointmentId_createdAt_idx`(`appointmentId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `AppointmentChangeRequest` ADD CONSTRAINT `AppointmentChangeRequest_appointmentId_fkey` FOREIGN KEY (`appointmentId`) REFERENCES `Appointment`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
