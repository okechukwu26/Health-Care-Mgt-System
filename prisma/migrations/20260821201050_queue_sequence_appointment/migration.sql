-- AlterTable
ALTER TABLE `Appointment` ADD COLUMN `queueNumber` INTEGER NULL;

-- CreateIndex
CREATE INDEX `Appointment_tenantId_locationId_queueNumber_idx` ON `Appointment`(`tenantId`, `locationId`, `queueNumber`);
