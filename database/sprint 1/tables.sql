CREATE TABLE `AniosFiscales` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `AnioFiscal` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Beneficiarios` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Beneficiario` VARCHAR(255) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `ClasificacionesProgramaticas` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `ClasificacionProgramatica` VARCHAR(255) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `DimensionesDelIndicador` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `DimensionDelIndicador` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Ejes` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Eje` VARCHAR(60) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `EjesPND` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `EjePND` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Estrategias` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Estrategia` VARCHAR(500) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `FechasDeCaptura` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Descripcion` VARCHAR(15) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaDeCaptura` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Formulas` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Formula` VARCHAR(25) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Frecuencias` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Frecuencia` VARCHAR(25) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Instituciones` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `NombreInstitucion` VARCHAR(255) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `LineasDeAccion` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `LineaDeAccion` VARCHAR(500) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `MetasODS` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `MetaODS` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Modalidades` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Modalidad` VARCHAR(255) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Objetivos` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Objetivo` VARCHAR(255) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `ObjetivosDS` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `ObjetivoDS` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `ObjetivosPEENL` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `ObjetivoPEENL` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `PEDs` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `IdEje` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdTematicas` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdObjetivos` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdEstrategias` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdLineasDeAccion` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdObjetivosDS` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdMetasODS` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdEjesPND` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdObjetivosPEENL` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    PRIMARY KEY (`Id`) USING BTREE,
    INDEX `IdEje` (`IdEje`) USING BTREE,
    INDEX `IdTematicas` (`IdTematicas`) USING BTREE,
    INDEX `IdObjetivos` (`IdObjetivos`) USING BTREE,
    INDEX `IdEstrategias` (`IdEstrategias`) USING BTREE,
    INDEX `IdLineasDeAccion` (`IdLineasDeAccion`) USING BTREE,
    INDEX `IdObjetivosDS` (`IdObjetivosDS`) USING BTREE,
    INDEX `IdMetasODS` (`IdMetasODS`) USING BTREE,
    INDEX `IdEjesPND` (`IdEjesPND`) USING BTREE,
    INDEX `IdObjetivosPEENL` (`IdObjetivosPEENL`) USING BTREE,
    CONSTRAINT `PEDs_ibfk_1` FOREIGN KEY (`IdEje`) REFERENCES `Ejes` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_2` FOREIGN KEY (`IdTematicas`) REFERENCES `Tematicas` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_3` FOREIGN KEY (`IdObjetivos`) REFERENCES `Objetivos` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_4` FOREIGN KEY (`IdEstrategias`) REFERENCES `Estrategias` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_5` FOREIGN KEY (`IdLineasDeAccion`) REFERENCES `LineasDeAccion` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_6` FOREIGN KEY (`IdObjetivosDS`) REFERENCES `ObjetivosDS` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_7` FOREIGN KEY (`IdMetasODS`) REFERENCES `MetasODS` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_8` FOREIGN KEY (`IdEjesPND`) REFERENCES `EjesPND` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `PEDs_ibfk_9` FOREIGN KEY (`IdObjetivosPEENL`) REFERENCES `ObjetivosPEENL` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `ProgramasPresupuestarios` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `NombrePrograma` VARCHAR(255) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdInstitucion` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` BIT(1) NULL DEFAULT b '0',
    PRIMARY KEY (`Id`) USING BTREE,
    INDEX `FK_ProgramasPresupuestarios_Instituciones` (`IdInstitucion`) USING BTREE,
    CONSTRAINT `FK_ProgramasPresupuestarios_Instituciones` FOREIGN KEY (`IdInstitucion`) REFERENCES `Instituciones` (`Id`) ON UPDATE NO ACTION ON DELETE NO ACTION
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Roles` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Rol` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Tematicas` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `Tematica` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `TiposDeFormula` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `TipoDeFormula` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `TiposDeIndicador` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `TipoDeIndicador` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `UnidadesDeMedida` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `UnidadDeMedida` VARCHAR(20) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `UsuarioRol` (
    `Id` CHAR(36) NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `IdRol` CHAR(36) NULL DEFAULT NULL COLLATE 'utf8mb3_general_ci',
    `IdUsuario` CHAR(36) NULL DEFAULT NULL COLLATE 'utf8mb3_general_ci',
    INDEX `IdRol` (`IdRol`) USING BTREE,
    INDEX `IdUsuario` (`IdUsuario`) USING BTREE,
    CONSTRAINT `UsuarioRol_ibfk_1` FOREIGN KEY (`IdRol`) REFERENCES `Roles` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `UsuarioRol_ibfk_2` FOREIGN KEY (`IdUsuario`) REFERENCES `Usuarios` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------
CREATE TABLE `Usuarios` (
    `Id` CHAR(36) NOT NULL DEFAULT uuid() COLLATE 'utf8mb3_general_ci',
    `IdUsuarioTiCentral` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `IdInstitucion` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Cargo` VARCHAR(25) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Telefono` VARCHAR(15) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Celular` VARCHAR(25) NOT NULL COLLATE 'utf8mb3_general_ci',
    `FechaCreacion` DATETIME NOT NULL,
    `CreadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `UltimaModificacion` DATETIME NOT NULL,
    `ModificadoPor` CHAR(36) NOT NULL COLLATE 'utf8mb3_general_ci',
    `Deleted` TINYINT(1) NULL DEFAULT '0',
    PRIMARY KEY (`Id`) USING BTREE,
    INDEX `IdUsuarioTiCentral` (`IdUsuarioTiCentral`) USING BTREE,
    INDEX `IdInstitucion` (`IdInstitucion`) USING BTREE,
    CONSTRAINT `InstitucionUsuario` FOREIGN KEY (`IdInstitucion`) REFERENCES `Instituciones` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT,
    CONSTRAINT `Usuarios_Externo` FOREIGN KEY (`IdUsuarioTiCentral`) REFERENCES `TiCentral`.`Usuarios` (`Id`) ON UPDATE RESTRICT ON DELETE RESTRICT
) COLLATE = 'utf8mb3_general_ci' ENGINE = InnoDB;

--------------------------------------------------------------------------