-- CreateTable
CREATE TABLE `Podologas` (
    `id_pod` INTEGER NOT NULL AUTO_INCREMENT,
    `nombres_pod` VARCHAR(191) NOT NULL,
    `apellidos_pod` VARCHAR(191) NOT NULL,
    `cedula_pod` VARCHAR(191) NOT NULL,
    `telefono_pod` VARCHAR(191) NOT NULL,
    `direccion_pod` VARCHAR(191) NOT NULL,
    `email_pod` VARCHAR(191) NOT NULL,
    `fechaNac_pod` DATE NOT NULL,
    `genero_pod` ENUM('masculino', 'femenino', 'otro') NOT NULL,

    UNIQUE INDEX `Podologas_cedula_pod_key`(`cedula_pod`),
    UNIQUE INDEX `Podologas_email_pod_key`(`email_pod`),
    PRIMARY KEY (`id_pod`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Pacientes` (
    `id_pac` INTEGER NOT NULL AUTO_INCREMENT,
    `nombres_pac` VARCHAR(191) NOT NULL,
    `apellidos_pac` VARCHAR(191) NOT NULL,
    `cedula_pac` VARCHAR(191) NOT NULL,
    `telefono_pac` VARCHAR(191) NOT NULL,
    `email_pac` VARCHAR(191) NOT NULL,
    `fechaNac_pac` DATE NOT NULL,
    `genero_pac` ENUM('masculino', 'femenino', 'otro') NOT NULL,
    `direccion_pac` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Pacientes_cedula_pac_key`(`cedula_pac`),
    UNIQUE INDEX `Pacientes_telefono_pac_key`(`telefono_pac`),
    UNIQUE INDEX `Pacientes_email_pac_key`(`email_pac`),
    PRIMARY KEY (`id_pac`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Tratamientos` (
    `id_tra` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_tra` VARCHAR(191) NOT NULL,
    `precioBase_tra` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id_tra`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Consulta` (
    `id_con` INTEGER NOT NULL AUTO_INCREMENT,
    `fechaHora_con` DATETIME(0) NOT NULL,
    `motivoConsulta_con` TEXT NULL,
    `diagnostico_con` TEXT NULL,
    `notasAdicionales_con` TEXT NULL,
    `estado_con` ENUM('pendiente', 'completada', 'cancelada', 'noAsistio') NOT NULL DEFAULT 'pendiente',
    `pagado_con` BOOLEAN NOT NULL DEFAULT false,
    `cantidadPagada_con` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `precioSugerido_con` DECIMAL(10, 2) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `id_pac` INTEGER NOT NULL,
    `id_pod` INTEGER NOT NULL,
    `id_tra_recomendado` INTEGER NULL,

    PRIMARY KEY (`id_con`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Cita` (
    `id_cit` INTEGER NOT NULL AUTO_INCREMENT,
    `fechaHora_cit` DATETIME(0) NOT NULL,
    `notasAdicionales_cit` TEXT NULL,
    `estado_cit` ENUM('pendiente', 'completada', 'cancelada', 'noAsistio') NOT NULL DEFAULT 'pendiente',
    `precioAcordado_cit` DECIMAL(10, 2) NOT NULL,
    `pagado_cit` BOOLEAN NOT NULL DEFAULT false,
    `cantidadPagada_cit` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `id_pac` INTEGER NOT NULL,
    `id_pod` INTEGER NOT NULL,
    `id_con` INTEGER NULL,
    `id_tra` INTEGER NOT NULL,

    PRIMARY KEY (`id_cit`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Egresos` (
    `id_egr` INTEGER NOT NULL AUTO_INCREMENT,
    `monto_egr` DECIMAL(10, 2) NOT NULL,
    `fecha_egr` DATETIME(0) NOT NULL,
    `motivo_egr` VARCHAR(255) NOT NULL,
    `id_pod_registra` INTEGER NOT NULL,

    PRIMARY KEY (`id_egr`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Consulta` ADD CONSTRAINT `Consulta_id_pac_fkey` FOREIGN KEY (`id_pac`) REFERENCES `Pacientes`(`id_pac`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Consulta` ADD CONSTRAINT `Consulta_id_pod_fkey` FOREIGN KEY (`id_pod`) REFERENCES `Podologas`(`id_pod`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Consulta` ADD CONSTRAINT `Consulta_id_tra_recomendado_fkey` FOREIGN KEY (`id_tra_recomendado`) REFERENCES `Tratamientos`(`id_tra`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Cita` ADD CONSTRAINT `Cita_id_pac_fkey` FOREIGN KEY (`id_pac`) REFERENCES `Pacientes`(`id_pac`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Cita` ADD CONSTRAINT `Cita_id_pod_fkey` FOREIGN KEY (`id_pod`) REFERENCES `Podologas`(`id_pod`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Cita` ADD CONSTRAINT `Cita_id_con_fkey` FOREIGN KEY (`id_con`) REFERENCES `Consulta`(`id_con`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Cita` ADD CONSTRAINT `Cita_id_tra_fkey` FOREIGN KEY (`id_tra`) REFERENCES `Tratamientos`(`id_tra`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Egresos` ADD CONSTRAINT `Egresos_id_pod_registra_fkey` FOREIGN KEY (`id_pod_registra`) REFERENCES `Podologas`(`id_pod`) ON DELETE RESTRICT ON UPDATE CASCADE;
