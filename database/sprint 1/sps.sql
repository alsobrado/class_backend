-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarAnioFiscal`(
	IN `st_AnioFiscal` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) = 1 THEN 
	IF ((SELECT COUNT(*) FROM AniosFiscales WHERE AnioFiscal = st_AnioFiscal ) = 0) THEN
		INSERT INTO AniosFiscales(AnioFiscal, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
		VALUES (st_AnioFiscal, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
		
		SELECT Id, AnioFiscal, FechaCreacion, CreadoPor, Deleted FROM AniosFiscales WHERE AnioFiscal = st_AnioFiscal;
	ELSE 
		SELECT 'Año Fiscal ya Existente' AS error;
	END IF;
ELSE
	SELECT 'Permisos Denegados' AS error;
END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarBeneficiario`(
	IN `st_Beneficiario` VARCHAR(255),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Beneficiarios WHERE Beneficiario = st_Beneficiario ) = 0) THEN 
	
	INSERT INTO Beneficiarios(Beneficiario, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_Beneficiario, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Beneficiario, FechaCreacion, CreadoPor, Deleted FROM Beneficiarios WHERE Beneficiario = st_Beneficiario;
	
ELSE 

	SELECT 'Beneficiario ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarClasificacionProgramatica`(
	IN `st_ClasificacionProgramatica` VARCHAR(255),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM ClasificacionesProgramaticas WHERE ClasificacionProgramatica = st_ClasificacionProgramatica ) = 0) THEN 
	
	INSERT INTO ClasificacionesProgramaticas(ClasificacionProgramatica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_ClasificacionProgramatica, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, ClasificacionProgramatica, FechaCreacion, CreadoPor, Deleted FROM ClasificacionesProgramaticas WHERE ClasificacionProgramatica = st_ClasificacionProgramatica;

ELSE 

	SELECT 'Clasificación Programatica ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarDimensionDelIndicador`(
	IN `st_DimensionDelIndicador` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM DimensionesDelIndicador WHERE DimensionDelIndicador = st_DimensionDelIndicador ) = 0) THEN 
	
	INSERT INTO DimensionesDelIndicador(DimensionDelIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_DimensionDelIndicador, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, DimensionDelIndicador, FechaCreacion, CreadoPor, Deleted FROM DimensionesDelIndicador WHERE DimensionDelIndicador = st_DimensionDelIndicador;
	
ELSE 

	SELECT 'Dimensión Del Indicador ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarEje`(
	IN `st_Eje` VARCHAR(255),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM Ejes WHERE Eje = st_Eje ) = 0) THEN 
	
	INSERT INTO Ejes (Eje,FechaCreacion,CreadoPor,UltimaModificacion,ModificadoPor) 
	VALUES(st_Eje, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor); 
	
	SELECT Id, Eje, FechaCreacion, CreadoPor, Deleted FROM Ejes WHERE Eje = st_Eje;
	
ELSE 

	SELECT 'Eje ya Existente' AS error;
	
END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarEjePND`(
	IN `st_EjePND` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
	
IF ((SELECT COUNT(*) FROM EjesPND WHERE EjePND = st_EjePND ) = 0) THEN 
	
	INSERT INTO EjesPND(EjePND, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_EjePND, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, EjePND, FechaCreacion, CreadoPor, Deleted FROM EjesPND WHERE EjePND = st_EjePND;
	
ELSE 

	SELECT 'Eje del Plan Nacional de Desarrollo ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarEstrategia`(
	IN `st_Estrategia` VARCHAR(500),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM Estrategias WHERE Estrategia = st_Estrategia ) = 0) THEN 
	
	INSERT INTO Estrategias(Estrategia, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_Estrategia, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Estrategia, FechaCreacion, CreadoPor, Deleted FROM Estrategias WHERE Estrategia = st_Estrategia;
	
ELSE 

	SELECT 'Estrategia ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarFechaDeCaptura`(
	IN `st_Descripcion` VARCHAR(15),
	IN `st_FechaDeCaptura` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) = 1 THEN 

	IF (SELECT COUNT(*) FROM FechasDeCaptura WHERE Descripcion = st_Descripcion ) = 0 THEN 
	
		IF ((SELECT COUNT(*) FROM FechasDeCaptura WHERE FechaDeCaptura = st_FechaDeCaptura ) = 0) THEN 
			
			INSERT INTO FechasDeCaptura(Descripcion, FechaDeCaptura, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
			VALUES (st_Descripcion, st_FechaDeCaptura, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
			
			SELECT Id, Descripcion, FechaDeCaptura, FechaCreacion, CreadoPor, Deleted FROM FechasDeCaptura WHERE FechaDeCaptura = st_FechaDeCaptura;
			
		ELSE 
		
			SELECT 'Fecha De Captura ya Existente' AS error;
			
		END IF;
	
	ELSE
	
		SELECT 'Descripcion ya Existente' AS error;
	
	END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarFormula`(
	IN `st_Formula` VARCHAR(400),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) = 1 THEN 

	IF ((SELECT COUNT(*) FROM Formulas WHERE Formula = st_Formula ) = 0) THEN 
		
		INSERT INTO Formulas (Formula,FechaCreacion,CreadoPor,UltimaModificacion,ModificadoPor)
		VALUES(st_Formula, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor); 
		
	SELECT Id, Formula, FechaCreacion, CreadoPor, Deleted FROM Formulas WHERE Formula = st_Formula;
		
	ELSE 
	
		SELECT 'Formula ya Existente' AS error;
		
	END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;    	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarFrecuencia`(
	IN `st_Frecuencia` VARCHAR(255),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN
IF ((SELECT COUNT(*) FROM Frecuencias WHERE Frecuencia = st_Frecuencia ) = 0) THEN 
	
	INSERT INTO Frecuencias (Frecuencia,FechaCreacion,CreadoPor,UltimaModificacion,ModificadoPor)
	VALUES(st_Frecuencia, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Frecuencia, FechaCreacion, CreadoPor, Deleted FROM Frecuencias WHERE Frecuencia = st_Frecuencia;
	
ELSE 

	SELECT 'Frecuencia ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;    	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarInstitucion`(
	IN `st_NombreInstitucion` VARCHAR(20),
	IN `ch_creadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM Instituciones WHERE NombreInstitucion = st_NombreInstitucion ) = 0) THEN 
	
	INSERT INTO Instituciones(NombreInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_NombreInstitucion, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, NombreInstitucion, FechaCreacion, CreadoPor, Deleted FROM Instituciones WHERE NombreInstitucion = st_NombreInstitucion;
	
ELSE 

	SELECT 'Nombre Institución ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarLineaDeAccion`(
	IN `st_LineaDeAccion` VARCHAR(500),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM LineasDeAccion WHERE LineaDeAccion = st_LineaDeAccion ) = 0) THEN 
	
	INSERT INTO LineasDeAccion(LineaDeAccion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_LineaDeAccion, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, LineaDeAccion, FechaCreacion, CreadoPor, Deleted FROM LineasDeAccion WHERE LineaDeAccion = st_LineaDeAccion;
	
ELSE 

	SELECT 'Linea De Acción ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarMetaODS`(
	IN `st_MetaODS` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN	
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM MetasODS WHERE MetaODS = st_MetaODS ) = 0) THEN 
	
	INSERT INTO MetasODS(MetaODS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_MetaODS, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	

	SELECT Id, MetaODS, FechaCreacion, CreadoPor, Deleted FROM MetasODS WHERE MetaODS = st_MetaODS;
	
ELSE 

	SELECT 'Meta De Objetivo de Desarrollo Sostenible ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarModalidad`(
	IN `st_Modalidad` VARCHAR(255),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM Modalidades WHERE Modalidad = st_Modalidad ) = 0) THEN 
	
	INSERT INTO Modalidades(Modalidad, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_Modalidad, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Modalidad, FechaCreacion, CreadoPor, Deleted FROM Modalidades WHERE Modalidad = st_Modalidad;
	
ELSE 

	SELECT 'Modalidad ya Existente' AS error;
	
END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarObjetivo`(
	IN `st_Objetivo` VARCHAR(255),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN


IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Objetivos WHERE Objetivo = st_Objetivo) = 0) THEN 
	
	INSERT INTO Objetivos(Objetivo,FechaCreacion,CreadoPor,UltimaModificacion,ModificadoPor)
	VALUES(st_Objetivo, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Objetivo, FechaCreacion, CreadoPor, Deleted FROM Objetivos WHERE Objetivo = st_Objetivo;
	
ELSE 

	SELECT 'Objetivo ya Existente' AS error;
	
END IF;
 	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;   	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarObjetivoDS`(
	IN `st_ObjetivoDS` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM ObjetivosDS WHERE ObjetivoDS = st_ObjetivoDS ) = 0) THEN 
	INSERT INTO ObjetivosDS(ObjetivoDS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_ObjetivoDS, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, ObjetivoDS, FechaCreacion, CreadoPor, Deleted FROM ObjetivosDS WHERE ObjetivoDS = st_ObjetivoDS;
	
ELSE 

	SELECT 'Este Objetivo ya existe' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarObjetivoPEENL`(
	IN `st_ObjetivoPEENL` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM ObjetivosPEENL WHERE ObjetivosPEENL.ObjetivoPEENL = st_ObjetivoPEENL ) = 0) THEN 
	INSERT INTO ObjetivosPEENL(ObjetivoPEENL, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_ObjetivoPEENL, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, ObjetivoPEENL, FechaCreacion, CreadoPor, Deleted FROM ObjetivosPEENL WHERE ObjetivoPEENL = st_ObjetivoPEENL;
	
ELSE 

	SELECT 'Este Objetivo PEEENL ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarPED`(
	IN `ch_IdEje` CHAR(36),
	IN `ch_IdTematicas` CHAR(36),
	IN `ch_IdObjetivos` CHAR(36),
	IN `ch_IdEstrategias` CHAR(36),
	IN `ch_IdLineasDeAccion` CHAR(36),
	IN `ch_IdObjetivosDS` CHAR(36),
	IN `ch_IdMetasODS` CHAR(36),
	IN `ch_IdEjesPND` CHAR(36),
	IN `ch_IdObjetivosPEENL` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
 

INSERT INTO PEDs (IdEje,IdTematicas,IdObjetivos,IdEstrategias,IdLineasDeAccion,IdObjetivosDS,IdMetasODS,IdEjesPND,IdObjetivosPEENL,FechaCreacion) 
VALUES(ch_IdEje,ch_IdTematicas,ch_IdObjetivos,ch_IdEstrategias,ch_IdLineasDeAccion,ch_IdObjetivosDS,ch_IdMetasODS,ch_IdEjesPND,ch_IdObjetivosPEENL, NOW()); 

	SELECT IdEje,IdTematicas,IdObjetivos,IdEstrategias,IdLineasDeAccion,IdObjetivosDS,IdMetasODS,IdEjesPND,IdObjetivosPEENL,FechaCreacion FROM PEDs;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarProgramaPresupuestario`(
	IN `st_NombrePrograma` VARCHAR(20),
	IN `ch_IdInstitucion` CHAR(36),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN

	IF ((SELECT COUNT(*) FROM ProgramasPresupuestarios WHERE ProgramasPresupuestarios.NombrePrograma = st_NombrePrograma ) = 0) THEN
	
		INSERT INTO ProgramasPresupuestarios(NombrePrograma, IdInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
		VALUES (st_NombrePrograma, ch_IdInstitucion, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
		
		SELECT Id, NombrePrograma, FechaCreacion, CreadoPor, Deleted FROM ProgramasPresupuestarios WHERE NombrePrograma = st_NombrePrograma;
	
	ELSE 

		SELECT 'Nombre del programa ya Existente' AS error;
	
	END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarRol`(
	IN `st_Rol` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN
IF ((SELECT COUNT(*) FROM Roles WHERE Rol = st_Rol ) = 0) THEN 
	
	INSERT INTO Roles(Rol, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_Rol, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Rol, FechaCreacion, CreadoPor, Deleted FROM Roles WHERE Rol = st_Rol;
	
ELSE 

	SELECT 'Rol ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarTematica`(
	IN `st_Tematica` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Tematicas WHERE Tematicas.Tematica = st_Tematica ) = 0) THEN 
INSERT INTO Tematicas(Tematica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_Tematica, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, Tematica, FechaCreacion, CreadoPor, Deleted FROM Tematicas WHERE Tematica = st_Tematica;
	
ELSE 

	SELECT 'Esta tematica ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarTipoDeFormula`(
	IN `st_TipoDeFormula` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM TiposDeFormula WHERE TiposDeFormula.TipoDeFormula = st_TipoDeFormula ) = 0) THEN 
	INSERT INTO TiposDeFormula(TipoDeFormula, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_TipoDeFormula, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, TipoDeFormula, FechaCreacion, CreadoPor, Deleted FROM TiposDeFormula WHERE TipoDeFormula = st_TipoDeFormula;
ELSE 

	SELECT 'Este tipo de formula ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarTipoDeIndicador`(
	IN `st_TipoDeIndicador` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM TiposDeIndicador WHERE TipoDeIndicador = st_TipoDeIndicador ) = 0) THEN 
	INSERT INTO TiposDeIndicador(TipoDeIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_TipoDeIndicador, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, TipoDeIndicador, FechaCreacion, CreadoPor, Deleted FROM TiposDeIndicador WHERE TipoDeIndicador = st_TipoDeIndicador;
	
ELSE 

	SELECT 'Este tipo de indicador ya Existe' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarUnidadDeMedida`(
	IN `st_UnidadDeMedida` VARCHAR(20),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN
IF ((SELECT COUNT(*) FROM UnidadesDeMedida WHERE UnidadDeMedida = st_UnidadDeMedida ) = 0) THEN 
	INSERT INTO UnidadesDeMedida(UnidadDeMedida, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor)
	VALUES (st_UnidadDeMedida, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, UnidadDeMedida, FechaCreacion, CreadoPor, Deleted FROM UnidadesDeMedida WHERE UnidadDeMedida = st_UnidadDeMedida;
	
ELSE 

	SELECT 'Unidad de medida ya Existente' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_AgregarUsuario`(
	IN `ch_IdUsuarioTiCentral` CHAR(36),
	IN `ch_IdInstitucion` CHAR(36),
	IN `st_Cargo` VARCHAR(25),
	IN `st_Telefono` VARCHAR(15),
	IN `st_Celular` VARCHAR(25),
	IN `ch_CreadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_CreadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Objetivos WHERE Objetivo = st_Objetivo) = 0) THEN 
	
	INSERT INTO Usuarios(IdUsuarioTiCentral,IdInstitucion,Cargo,Telefono,Celular,FechaCreacion,CreadoPor,UltimaModificacion,ModificadoPor)
	VALUES(ch_IdUsuarioTiCentral,ch_IdInstitucion,st_Cargo,st_Telefono,st_Celular, NOW(), ch_CreadoPor, NOW(), ch_CreadoPor);
	
	SELECT Id, IdUsuarioTiCentral,IdInstitucion,Cargo,Telefono,Celular,FechaCreacion,CreadoPor,UltimaModificacion,ModificadoPor FROM Usuarios WHERE IdUsuarioTiCentral = ch_IdUsuarioTiCentral;
	
ELSE 

	SELECT 'El usuario ya Existente' AS error;
	
END IF;
 	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;   	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaAnioFiscal`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN
IF ((SELECT COUNT(*) FROM AniosFiscales WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM AniosFiscales WHERE Id = ch_Id) = 0 THEN 

		UPDATE AniosFiscales 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Año fiscal desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Año fiscal ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaBeneficiario`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 

	IF ((SELECT COUNT(*) FROM Beneficiarios WHERE Id = ch_Id) = 1) THEN 
	
		IF (SELECT Deleted FROM Beneficiarios WHERE Id = ch_Id) = 0 THEN 
	
			UPDATE Beneficiarios 
			SET Deleted = 1, 
				 UltimaModificacion = NOW(),
				 ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT 'Beneficiario desactivado con éxito' AS message;
			
		ELSE
		
			SELECT 'Beneficiario ya desactivado' AS error; 
			
		END IF;
		
	ELSE 
	
		SELECT 'Verifica Id' AS error;
	
	END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaClasificacionProgramatica`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM ClasificacionesProgramaticas WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM ClasificacionesProgramaticas WHERE Id = ch_Id) = 0 THEN 

		UPDATE ClasificacionesProgramaticas 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Clasificacion programatica desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Clasificacion programatica ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaDimensionDelIndicador`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 

IF ((SELECT COUNT(*) FROM DimensionesDelIndicador WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM DimensionesDelIndicador WHERE Id = ch_Id) = 0 THEN 

		UPDATE DimensionesDelIndicador 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Dimension del indicador desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Dimension del indicador ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaEje`(
	IN `ch_Id` CHAR(36),
	IN `ch_Modificador` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificador AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Ejes WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Ejes WHERE Id = ch_Id) = 0 THEN 

		UPDATE Ejes 
		SET Deleted = 1, 
		ModificadoPor=ch_Modificador, 
		UltimaModificacion= NOW()
	WHERE Ejes.Id=ch_id; 
		
		
		SELECT 'Eje desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Eje ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaEjePND`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM EjesPND WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM EjesPND WHERE Id = ch_Id) = 0 THEN 

		UPDATE EjesPND 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Eje PND desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Eje PND ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaEstrategia`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Estrategias WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Estrategias WHERE Id = ch_Id) = 0 THEN 

		UPDATE Estrategias 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Estrategia desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Estrategia ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaFechaDeCaptura`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM FechasDeCaptura WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM FechasDeCaptura WHERE Id = ch_Id) = 0 THEN 

		UPDATE FechasDeCaptura 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Fechas de captura desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Fecha de captura ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaFormula`(
	IN `ch_Id` CHAR(36),
	IN `ch_Modificador` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificador AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Formulas WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Formulas WHERE Id = ch_Id) = 0 THEN 

		UPDATE Formulas 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_Modificador
		WHERE Id = ch_Id;
		
		
		SELECT 'Formula desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Formula ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaFrecuencia`(
	IN `ch_Id` CHAR(36),
	IN `ch_Modificador` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificador AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Frecuencias WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Frecuencias WHERE Id = ch_Id) = 0 THEN 

		UPDATE Frecuencias 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_Modificador
		WHERE Id = ch_Id;
		
		
		SELECT 'Frecuencia desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Frecuencia ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaInstitucion`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Instituciones WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Instituciones WHERE Id = ch_Id) = 0 THEN 

		UPDATE Instituciones 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Institucion desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Institucion ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaLineaDeAccion`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM LineasDeAccion WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM LineasDeAccion WHERE Id = ch_Id) = 0 THEN 

		UPDATE LineasDeAccion
	SET Deleted = 1, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Linea de accion desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Linea de accion ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaMetaODS`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM MetasODS WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM MetasODS WHERE Id = ch_Id) = 0 THEN 

		UPDATE MetasODS 
		SET Deleted = 1, 
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		
		SELECT 'Meta ODS desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Meta ODS ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaModalidad`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Modalidades WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Modalidades WHERE Id = ch_Id) = 0 THEN 

		UPDATE Modalidades
	SET Deleted = 1, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Modalidad desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Modalidad ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaObjetivo`(
	IN `ch_Id` CHAR(36),
	IN `ch_Modificador` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificador AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Objetivos WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Objetivos WHERE Id = ch_Id) = 0 THEN 

		UPDATE Objetivos
		SET Deleted = 1, 
		ModificadoPor=ch_Modificador, 
		UltimaModificacion=NOW()
		WHERE Objetivos.Id=ch_id;
		
		
		SELECT 'Objetivo desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Objetivo ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaObjetivoDS`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM ObjetivosDS WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM ObjetivosDS WHERE Id = ch_Id) = 0 THEN 

		UPDATE ObjetivosDS -- (Id, ObjetivoDS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
	SET Deleted = 1, -- (ch_ID, st_ObjetivoDS, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Objetivos DS desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Objetivo DS ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaObjetivoPEENL`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM ObjetivosPEENL WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM ObjetivosPEENL WHERE Id = ch_Id) = 0 THEN 

		UPDATE ObjetivosPEENL 
	SET Deleted = 1, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Objetivo PEENL desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Objetivo PEENL desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaProgramaPresupuestario`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM ProgramasPresupuestarios WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM ProgramasPresupuestarios WHERE Id = ch_Id) = 0 THEN 

		UPDATE ProgramasPresupuestarios 
	SET Deleted = 1,
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Programa presupuestario desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Programa presupuestario ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaRol`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Roles WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Roles WHERE Id = ch_Id) = 0 THEN 

		UPDATE Roles -- (Id, Rol, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
		SET Deleted = 1, -- (ch_ID, st_Rol, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		-- SELECT Id, Rol, UltimaModificacion, ModificadoPor, Deleted FROM Roles WHERE Id = ch_Id;
		SELECT 'Rol desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Rol ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaTematica`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM Tematicas WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM Tematicas WHERE Id = ch_Id) = 0 THEN 

	UPDATE Tematicas 
	SET Deleted = 1, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Tematica desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Tematica ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaTipoDeFormula`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM TiposDeFormula WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM TiposDeFormula WHERE Id = ch_Id) = 0 THEN 

	UPDATE TiposDeFormula
	SET Deleted = 1, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		
		SELECT 'Tipo de formula desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Tipo de formula ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaTipoDeIndicador`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM TiposDeIndicador WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM TiposDeIndicador WHERE Id = ch_Id) = 0 THEN 

		UPDATE TiposDeIndicador -- (Id, TipoDeIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
	SET Deleted = 1, -- (ch_ID, st_TipoDeIndicador, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		SELECT 'Tipo de indicador desactivado con éxito' AS message;
		
	ELSE
		SELECT 'Tipo de indicador ya desactivado' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaUnidadDeMedida`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
IF ((SELECT COUNT(*) FROM UnidadesDeMedida WHERE Id = ch_Id) = 1) THEN 

	IF (SELECT Deleted FROM UnidadesDeMedida WHERE Id = ch_Id) = 0 THEN 

	UPDATE UnidadesDeMedida -- (Id, UnidadDeMedida, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
	SET Deleted = 1, -- (ch_ID, st_UnidadDeMedida, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
		
		-- SELECT Id, Rol, UltimaModificacion, ModificadoPor, Deleted FROM Roles WHERE Id = ch_Id;
		SELECT 'Unidad de medida desactivada con éxito' AS message;
		
	ELSE
		SELECT 'Unidad de medida ya desactivada' AS error; 
	END IF;
		
ELSE 
	SELECT 'Verifica Id' AS error;
	
END IF;
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_BajaLogicaUsuario`(
	IN `ch_Id` CHAR(36),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 

	IF ((SELECT COUNT(*) FROM Usuarios WHERE Id = ch_Id) = 1) THEN 
	
		IF (SELECT Deleted FROM Usuarios WHERE Id = ch_Id) = 0 THEN 
	
			UPDATE Usuarios 
			SET Deleted = 1, 
				 UltimaModificacion = NOW(),
				 ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT 'Usuario desactivado con éxito' AS message;
			
		ELSE
		
			SELECT 'Usuario ya desactivado' AS error; 
			
		END IF;
		
	ELSE 
	
		SELECT 'Verifica Id' AS error;
	
	END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleAnioFiscal`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF ((SELECT COUNT(*) FROM AniosFiscales WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, AnioFiscal, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM AniosFiscales
	WHERE Id = ch_Id;

ELSE 

	SELECT 'Verifica Id' AS error;

END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleBeneficiario`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN	
	
IF ((SELECT COUNT(*) FROM Beneficiarios WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Beneficiario, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Beneficiarios
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;


END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleClasificacionProgramatica`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM ClasificacionesProgramaticas WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, ClasificacionProgramatica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ClasificacionesProgramaticas
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleDimensionDelIndicador`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM DimensionesDelIndicador WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, DimensionDelIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM DimensionesDelIndicador
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleEje`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF ((SELECT COUNT(*) FROM Ejes WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Eje, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Ejes
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleEjePND`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM EjesPND WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, EjePND, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM EjesPND
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleEstrategia`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM Estrategias WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Estrategia, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Estrategias
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleFechaDeCaptura`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM FechasDeCaptura WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Descripcion, FechaDeCaptura, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM FechasDeCaptura
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleFormula`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
		
IF ((SELECT COUNT(*) FROM Formulas WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Formula, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Formulas
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleFrecuencia`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
		
IF ((SELECT COUNT(*) FROM Frecuencias WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Frecuencia, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Frecuencias
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleInstitucion`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF ((SELECT COUNT(*) FROM Instituciones WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, NombreInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Instituciones
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleLineaDeAccion`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM LineasDeAccion WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, LineaDeAccion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM LineasDeAccion
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleMetaODS`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM MetasODS WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, MetaODS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM MetasODS
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleModalidad`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM Modalidades WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Modalidad, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Modalidades
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleObjetivo`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF ((SELECT COUNT(*) FROM Objetivos WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Objetivo, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Objetivos
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleObjetivoDS`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM ObjetivosDS WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, ObjetivoDS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ObjetivosDS
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleObjetivoPEENL`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM ObjetivosPEENL WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, ObjetivoPEENL, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ObjetivosPEENL
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetallePED`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF ((SELECT COUNT(*) FROM PEDs WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, PED, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM PEDs
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleProgramaPresupuestario`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM ProgramasPresupuestarios WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, NombrePrograma, IdInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ProgramasPresupuestarios
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleRol`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF 
	((SELECT COUNT(*) FROM Roles WHERE Id = ch_Id ) = 1) THEN 
	SELECT Id, Rol, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Roles
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleTematica`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM Tematicas WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, Tematica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Tematicas
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleTipoDeFormula`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM TiposDeFormula WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, TipoDeFormula, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM TiposDeFormula
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleTipoDeIndicador`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM TiposDeIndicador WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, TipoDeIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM TiposDeIndicador
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_DetalleUnidadDeMedida`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	
IF ((SELECT COUNT(*) FROM UnidadesDeMedida WHERE Id = ch_Id ) = 1) THEN 

	SELECT Id, UnidadDeMedida, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM UnidadesDeMedida
	WHERE Id = ch_Id;
	
ELSE 

	SELECT 'Verifica Id' AS error;
	
END IF;

END
-------------------------------------------------------------------------------------------
CREATE DEFINER = `SIEDNLAdmin` @`%` PROCEDURE `sp_DetalleUsuario`(IN `ch_Id` CHAR(36)) BEGIN IF (
    (
        SELECT COUNT(*)
        FROM Usuarios
        WHERE Id = ch_Id
    ) = 1
) THEN
SELECT Us.Id,
    Us.IdUsuarioTiCentral,
    Ti.Nombre,
    Ti.ApellidoPaterno,
    Ti.ApellidoMaterno,
    Us.Cargo,
    Us.Telefono,
    Us.Celular,
    Ur.IdRol,
    R.Rol,
    Us.IdInstitucion,
    I.NombreInstitucion,
    Us.FechaCreacion,
    Us.CreadoPor,
    Us.UltimaModificacion,
    Us.ModificadoPor
FROM Usuarios Us
    INNER JOIN TiCentral.Usuarios Ti ON Us.IdUsuarioTiCentral = Ti.Id
    INNER JOIN UsuarioRol Ur ON Us.Id = Ur.IdUsuario
    INNER JOIN Roles R ON Ur.IdRol = R.Id
    INNER JOIN Instituciones I ON Us.IdInstitucion = I.Id
WHERE Us.Id = ch_Id;
ELSE
SELECT 'Verifica Id' AS error;
END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_EliminarPED`(
	IN `ch_Id` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF (SELECT COUNT(*) FROM PEDs WHERE Id = ch_Id) = 1 THEN 

	DELETE
	FROM PEDs
	WHERE PEDs.Id=ch_Id;
	
ELSE 

	SELECT 'Id no encontrado' AS error;
	
END IF; 

END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoAnioFiscal`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, AnioFiscal, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM AniosFiscales;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoBeneficiario`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, Beneficiario, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Beneficiarios;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoClasificacionProgramatica`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, ClasificacionProgramatica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ClasificacionesProgramaticas;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoDimensionDelIndicador`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, DimensionDelIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM DimensionesDelIndicador;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoEjePND`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, EjePND, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM EjesPND;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoEjes`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
SELECT *
FROM Ejes; 
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoEstrategia`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, Estrategia, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Estrategias;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoFechaDeCaptura`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, Descripcion, FechaDeCaptura, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM FechasDeCaptura;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoFormulas`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
SELECT * FROM  Formulas;	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoFrecuencias`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
SELECT * FROM  Frecuencias;	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoInstitucion`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, NombreInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Instituciones;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoLineaDeAccion`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, LineaDeAccion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM LineasDeAccion;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoMetaODS`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, MetaODS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM MetasODS;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoModalidad`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, Modalidad, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Modalidades;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoObjetivoDS`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, ObjetivoDS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ObjetivosDS;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoObjetivoPEENL`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, ObjetivoPEENL, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ObjetivosPEENL;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoObjetivos`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
SELECT * FROM  Objetivos;	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoPED`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
SELECT *
FROM PEDs; END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoProgramaPresupuestario`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, NombrePrograma, IdInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM ProgramasPresupuestarios;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoRol`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, Rol, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Roles;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoTematica`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, Tematica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM Tematicas;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoTipoDeFormula`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, TipoDeFormula, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM TiposDeFormula;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoTipoDeIndicador`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, TipoDeIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM TiposDeIndicador;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoUnidadDeMedida`()
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	SELECT Id, UnidadDeMedida, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted
	FROM UnidadesDeMedida;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaAnioFiscal`(
	IN `ch_Id` CHAR(36),
	IN `st_AnioFiscal` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 	
IF ((SELECT COUNT(*) FROM AniosFiscales WHERE Id = ch_Id ) = 1) THEN 
	
	IF ((SELECT COUNT(*) FROM AniosFiscales WHERE AnioFiscal = st_AnioFiscal ) = 0) THEN
	
		UPDATE AniosFiscales -- (Id, AnioFiscal, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
		SET AnioFiscal = st_AnioFiscal, -- (ch_ID, st_AnioFiscal, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
			 UltimaModificacion = NOW(),
			 ModificadoPor = ch_ModificadoPor
		WHERE Id = ch_Id;
		
		SELECT Id, AnioFiscal AS NuevoAnioFiscal, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM AniosFiscales WHERE AnioFiscal = st_AnioFiscal;
		
		ELSE
		
			SELECT 'Año Fiscal ya existente' AS error;
		
		END IF;
		
	ELSE 	

		SELECT 'Año Fiscal no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaBeneficiario`(
	IN `ch_Id` CHAR(36),
	IN `st_Beneficiario` VARCHAR(255),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Beneficiarios WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Beneficiarios WHERE Beneficiario = st_Beneficiario ) = 0) THEN
	
			UPDATE Beneficiarios 
	SET Beneficiario = st_Beneficiario, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, Beneficiario AS NuevoBeneficiario, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Beneficiarios WHERE Beneficiario = st_Beneficiario;
		
		ELSE
		
			SELECT 'Beneficiario ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Beneficiario no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaClasificacionProgramatica`(
	IN `ch_Id` CHAR(36),
	IN `st_ClasificacionProgramatica` VARCHAR(255),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM ClasificacionesProgramaticas WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM ClasificacionesProgramaticas WHERE ClasificacionProgramatica = st_ClasificacionProgramatica ) = 0) THEN
	
			UPDATE ClasificacionesProgramaticas 
	SET ClasificacionProgramatica = st_ClasificacionProgramatica, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, ClasificacionProgramatica AS NuevoClasificacionProgramatica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM ClasificacionesProgramaticas WHERE ClasificacionProgramatica = st_ClasificacionProgramatica;
		
		ELSE
		
			SELECT 'Clasificacion programatica ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Clasificacion programatica no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaDimensionDelIndicador`(
	IN `ch_Id` CHAR(36),
	IN `st_DimensionDelIndicador` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM DimensionesDelIndicador WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM DimensionesDelIndicador WHERE DimensionDelIndicador = st_DimensionDelIndicador ) = 0) THEN
	
			UPDATE DimensionesDelIndicador 
	SET DimensionDelIndicador = st_DimensionDelIndicador, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, DimensionDelIndicador AS NuevoDimensionDelIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM DimensionesDelIndicador WHERE DimensionDelIndicador = st_DimensionDelIndicador;
		
		ELSE
		
			SELECT 'Dimension del indicador ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Dimension del indicador no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaEje`(
	IN `ch_Id` CHAR(36),
	IN `st_Eje` VARCHAR(255),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) = 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Ejes WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Ejes WHERE  Eje = st_Eje ) = 0) THEN
	
			UPDATE Ejes 
			SET Ejes.Eje = st_Eje, 
			Ejes.ModificadoPor=ch_ModificadoPor, 
			Ejes.UltimaModificacion= NOW()
			WHERE Ejes.Id=ch_id; 
			
			SELECT Id, Eje AS NuevoEje, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Ejes WHERE Eje = st_Eje;
		
		ELSE
		
			SELECT 'Eje ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Eje no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaEjePND`(
	IN `ch_Id` CHAR(36),
	IN `st_EjePND` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM EjesPND WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM EjesPND WHERE EjePND = st_EjePND ) = 0) THEN
	
				UPDATE EjesPND 
				SET EjePND = st_EjePND, 
		 		UltimaModificacion = NOW(),
		 		ModificadoPor = ch_ModificadoPor
				WHERE Id = ch_Id;
			
			SELECT Id, EjePND AS NuevoEjePND, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM EjesPND WHERE EjePND = st_EjePND;
		
		ELSE
		
			SELECT 'Eje PND ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Eje PND no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaEstrategia`(
	IN `ch_Id` CHAR(36),
	IN `st_Estrategia` VARCHAR(500),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Estrategias WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Estrategias where Estrategia = st_Estrategia ) = 0) THEN
	
			UPDATE Estrategias 
			SET Estrategia = st_Estrategia, 
		 	UltimaModificacion = NOW(),
		 	ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT Id, Estrategia AS NuevaEstrategia, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Estrategias WHERE Estrategia = st_Estrategia;
		
		ELSE
		
			SELECT 'Estrategia ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Estrategia no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaFechaDeCaptura`(
	IN `ch_Id` CHAR(36),
	IN `st_Descripcion` VARCHAR(20),
	IN `st_FechaDeCaptura` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN

IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) = 1 THEN 

	IF (SELECT COUNT(*) FROM FechasDeCaptura WHERE Id = ch_Id) = 1 THEN
	
		IF (SELECT COUNT(*) FROM FechasDeCaptura WHERE Descripcion = st_Descripcion ) = 0 THEN 
	
			IF ((SELECT COUNT(*) FROM FechasDeCaptura WHERE FechaDeCaptura = st_FechaDeCaptura ) = 0) THEN 
				
					UPDATE FechasDeCaptura -- (Id, FechaDeCaptura, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
					SET FechaDeCaptura = st_FechaDeCaptura, -- (ch_ID, st_FechaDeCaptura, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
					 Descripcion=st_Descripcion,
					 UltimaModificacion = NOW(),
					 ModificadoPor = ch_ModificadoPor
					WHERE Id = ch_Id;
					SELECT Id, Descripcion AS NuevoDescripcion, FechaDeCaptura AS NuevoFechaDeCaptura, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM FechasDeCaptura WHERE FechaDeCaptura = st_FechaDeCaptura AND Descripcion = st_Descripcion;
			
				
			ELSE 
			
				SELECT 'Fecha De Captura ya Existente' AS error;
				
			END IF;
	
		ELSE
	
			SELECT 'Descripcion ya Existente' AS error;
	
		END IF;
	
	ELSE
	
		SELECT 'Id no encontrado' AS error;
	
	END IF;
	
ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaFormulas`(
	IN `ch_Id` CHAR(36),
	IN `st_Formula` VARCHAR(25),
	IN `ch_Modificado` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificado AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Formulas WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Formulas WHERE Formula = st_Formula ) = 0) THEN
	
			UPDATE Formulas
		SET Formulas.Formula = st_Formula, Formulas.ModificadoPor=ch_Modificado , Formulas.UltimaModificacion=NOW()
		WHERE Formulas.Id=ch_id;
			
			SELECT Id, Formula AS NuevoFormula, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Formulas WHERE Formula = st_Formula;
		
		ELSE
		
			SELECT 'Formula ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Formula no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaFrecuencia`(
	IN `ch_Id` CHAR(36),
	IN `st_Frecuencia` VARCHAR(25),
	IN `ch_Modificado` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificado AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Frecuencias WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Frecuencias WHERE Frecuencia = st_Frecuencia ) = 0) THEN
	
			UPDATE Frecuencias
		SET Frecuencias.Frecuencia = st_Frecuencia, Frecuencias.ModificadoPor=ch_Modificado , Frecuencias.UltimaModificacion=NOW()
		WHERE Frecuencias.Id=ch_id;
			
			SELECT Id, Frecuencia AS NuevoFrecuencia, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Frecuencias WHERE Frecuencia = st_Frecuencia;
		
		ELSE
		
			SELECT 'Frecuencia ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Frecuencia no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaInstitucion`(
	IN `ch_Id` CHAR(36),
	IN `st_NombreInstitucion` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Instituciones WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Instituciones WHERE NombreInstitucion = st_NombreInstitucion ) = 0) THEN
	
				UPDATE Instituciones 
	SET NombreInstitucion = st_NombreInstitucion,
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, NombreInstitucion AS NuevoNombreInstitucion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Instituciones WHERE NombreInstitucion = st_NombreInstitucion;
		
		ELSE
		
			SELECT 'Institucion ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Institucion no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaLineaDeAccion`(
	IN `ch_Id` CHAR(36),
	IN `st_LineaDeAccion` VARCHAR(500),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM LineasDeAccion WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM LineasDeAccion WHERE  LineaDeAccion = st_LineaDeAccion ) = 0) THEN
	
			UPDATE LineasDeAccion 
			SET LineaDeAccion = st_LineaDeAccion, 
			UltimaModificacion = NOW(),
		 	ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT Id, LineaDeAccion AS NuevoLineaDeAccion, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM LineasDeAccion WHERE LineaDeAccion = st_LineaDeAccion;
		
		ELSE
		
			SELECT 'Linea de accion ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Linea de accion no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaMetaODS`(
	IN `ch_Id` CHAR(36),
	IN `st_MetaODS` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM MetasODS WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM MetasODS WHERE MetaODS = st_MetaODS ) = 0) THEN
	
			UPDATE MetasODS -- (Id, MetaODS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
	SET MetaODS = st_MetaODS, -- (ch_ID, st_MetaODS, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, MetaODS AS NuevoMetaODS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM MetasODS WHERE MetaODS = st_MetaODS;
		
		ELSE
		
			SELECT 'Meta ODS ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Meta ODS no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaModalidad`(
	IN `ch_Id` CHAR(36),
	IN `st_Modalidad` VARCHAR(255),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Modalidades WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Modalidades WHERE Modalidad = st_Modalidad ) = 0) THEN
	
			UPDATE Modalidades 
	SET Modalidad = st_Modalidad, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, Modalidad AS NuevoModalidad, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Modalidades WHERE Modalidad = st_Modalidad;
		
		ELSE
		
			SELECT 'Modalidad ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Modalidad no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaObjetivo`(
	IN `ch_Id` CHAR(36),
	IN `st_Objetivos` VARCHAR(255),
	IN `ch_Modificado` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_Modificado AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM Objetivos WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Objetivos WHERE Objetivo = st_Objetivos ) = 0) THEN
	
			UPDATE Objetivos
		SET Objetivos.Objetivo = st_Objetivos, Objetivos.ModificadoPor=ch_Modificado , Objetivos.UltimaModificacion=NOW()
		WHERE Objetivos.Id=ch_id;
			
			SELECT Id, Objetivo AS NuevoObjetivo, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Objetivos WHERE Objetivo = st_Objetivos;
		
		ELSE
		
			SELECT 'Objetivo ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Objetivo no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaObjetivoDS`(
	IN `ch_Id` CHAR(36),
	IN `st_ObjetivoDS` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	IF ((SELECT COUNT(*) FROM ObjetivosDS WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM ObjetivosDS WHERE ObjetivoDS = st_ObjetivoDS ) = 0) THEN
	
			UPDATE ObjetivosDS -- (Id, ObjetivoDS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
			SET ObjetivoDS = st_ObjetivoDS, -- (ch_ID, st_ObjetivoDS, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
			UltimaModificacion = NOW(),
		 	ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT Id, ObjetivoDS AS NuevoObjetivoDS, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM ObjetivosDS WHERE ObjetivoDS = st_ObjetivoDS;
		
		ELSE
		
			SELECT 'Objetivo DS ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Objetivo DS no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaObjetivoPEENL`(
	IN `ch_Id` CHAR(36),
	IN `st_ObjetivoPEENL` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	IF ((SELECT COUNT(*) FROM ObjetivosPEENL WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM ObjetivosPEENL WHERE ObjetivoPEENL = st_ObjetivoPEENL) = 0) THEN
	
			UPDATE ObjetivosPEENL -- (Id, ObjetivoPEENL, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
	SET ObjetivoPEENL = st_ObjetivoPEENL, -- (ch_ID, st_ObjetivoPEENL, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			SELECT Id, ObjetivoPEENL AS NuevoObjetivoPEENL, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM ObjetivosPEENL WHERE ObjetivoPEENL = st_ObjetivoPEENL;
		
		ELSE
		
			SELECT 'Objetivo PEENL ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Objetivo PEENL no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaPED`(
	IN `ch_Id` CHAR(36),
	IN `st_PED` VARCHAR(255),
	IN `ch_Modificador` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
UPDATE PEDs SET PEDs.PED = st_PED, PEDs.ModificadoPor=ch_Modificador, PEDs.UltimaModificacion= NOW()
WHERE PEDs.Id=ch_id; END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaProgramaPresupuestario`(
	IN `ch_Id` CHAR(36),
	IN `st_NombrePrograma` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	IF ((SELECT COUNT(*) FROM ProgramasPresupuestarios WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM ProgramasPresupuestarios WHERE NombrePrograma = st_NombrePrograma ) = 0) THEN
	
			UPDATE ProgramasPresupuestarios
			SET NombrePrograma = st_NombrePrograma,
		 	UltimaModificacion = NOW(),
		 	ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;			
			
			SELECT Id, NombrePrograma AS NuevoProgramaPresupuestario, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM ProgramasPresupuestarios WHERE NombrePrograma = st_NombrePrograma;
		
		ELSE
		
			SELECT 'ProgramasPresupuestarios ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'ProgramasPresupuestarios no encontrado' AS error;
	
	END IF;
		ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaRol`(
	IN `ch_Id` CHAR(36),
	IN `st_Rol` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	IF ((SELECT COUNT(*) FROM Roles WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Roles WHERE Rol = st_Rol ) = 0) THEN
	
			UPDATE Roles -- (Id, Rol, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
				SET Rol = st_Rol, -- (ch_ID, st_Rol, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
					 UltimaModificacion = NOW(),
					 ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT Id, Rol AS NuevoRol, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Roles WHERE Rol = st_Rol;
		
		ELSE
		
			SELECT 'Rol ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Rol no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaTematica`(
	IN `ch_Id` CHAR(36),
	IN `st_Tematica` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN  
	IF ((SELECT COUNT(*) FROM Tematicas WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM Tematicas WHERE Tematica = st_Tematica ) = 0) THEN
	
			UPDATE Tematicas -- (Id, Tematica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor, Deleted)
	SET Tematica = st_Tematica, -- (ch_ID, st_Tematica, NOW(), ch_creadoPor, NOW(), ch_ModificadoPor, 0);
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, Tematica AS NuevaTematica, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM Tematicas WHERE Tematica = st_Tematica;
		
		ELSE
		
			SELECT 'Tematica ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Tematica no encontrado' AS error;
	
	END IF;
	
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaTipoDeFormula`(
	IN `ch_Id` CHAR(36),
	IN `st_TipoDeFormula` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	IF ((SELECT COUNT(*) FROM TiposDeFormula WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM TiposDeFormula WHERE TipoDeFormula = st_TipoDeFormula ) = 0) THEN
	
			UPDATE TiposDeFormula 
			SET TipoDeFormula = st_TipoDeFormula, 
			UltimaModificacion = NOW(),
		 	ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT Id, TipoDeFormula AS NuevaTipoDeFormula, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM TiposDeFormula WHERE TipoDeFormula = st_TipoDeFormula;
		
		ELSE
		
			SELECT 'Tipo de formula ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Tipo de formula no encontrado' AS error;
	
	END IF;
	
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaTipoDeIndicador`(
	IN `ch_Id` CHAR(36),
	IN `st_TipoDeIndicador` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	
	IF ((SELECT COUNT(*) FROM TiposDeIndicador WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM TiposDeIndicador WHERE TipoDeIndicador = st_TipoDeIndicador ) = 0) THEN
	
			UPDATE TiposDeIndicador 
			SET TipoDeIndicador = st_TipoDeIndicador, 
			UltimaModificacion = NOW(),
			ModificadoPor = ch_ModificadoPor
			WHERE Id = ch_Id;
			
			SELECT Id, TipoDeIndicador AS NuevosTipoDeIndicador, FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM TiposDeIndicador WHERE TipoDeIndicador = st_TipoDeIndicador;
		
		ELSE
		
			SELECT 'Tipo de indicador ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Tipo de indicador no encontrado' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ModificaUnidadDeMedida`(
	IN `ch_Id` CHAR(36),
	IN `st_UnidadDeMedida` VARCHAR(20),
	IN `ch_ModificadoPor` CHAR(36)
)
LANGUAGE SQL
NOT DETERMINISTIC
CONTAINS SQL
SQL SECURITY DEFINER
COMMENT ''
BEGIN
	IF (SELECT COUNT(*) FROM UsuarioRol WHERE IdUsuario = ch_ModificadoPor AND IdRol = (SELECT Id FROM Roles WHERE Rol = 'Administrador') ) >= 1 THEN 
	IF ((SELECT COUNT(*) FROM UnidadesDeMedida WHERE Id = ch_Id ) = 1) THEN 
	
		IF ((SELECT COUNT(*) FROM UnidadesDeMedida WHERE UnidadDeMedida = st_UnidadDeMedida ) = 0) THEN
	
			UPDATE UnidadesDeMedida 
	SET UnidadDeMedida = st_UnidadDeMedida, 
		 UltimaModificacion = NOW(),
		 ModificadoPor = ch_ModificadoPor
	WHERE Id = ch_Id;
			
			SELECT Id, UnidadDeMedida AS NuevaUnidadDeMedida , FechaCreacion, CreadoPor, UltimaModificacion, ModificadoPor FROM UnidadesDeMedida WHERE UnidadDeMedida = st_UnidadDeMedida;
		
		ELSE
		
			SELECT 'Unidad de medida ya existente' AS error;
		
		END IF;
	
	ELSE 	

		SELECT 'Unidad de medida no encontrada' AS error;
	
	END IF;
	ELSE

	SELECT 'Permisos Denegados' AS error;

END IF;
	
END
-------------------------------------------------------------------------------------------
CREATE DEFINER=`SIEDNLAdmin`@`%` PROCEDURE `sp_ListadoUsuarios`()
BEGIN 
SELECT Us.Id,
    Us.IdUsuarioTiCentral,
    Ti.Nombre,
    Ti.ApellidoPaterno,
    Ti.ApellidoMaterno,
    Us.Cargo,
    Us.Telefono,
    Us.Celular,
    Ur.IdRol,
    R.Rol,
    Us.IdInstitucion,
    I.NombreInstitucion,
    Us.FechaCreacion,
    Us.CreadoPor,
    Us.UltimaModificacion,
    Us.ModificadoPor
FROM Usuarios Us
    INNER JOIN TiCentral.Usuarios Ti ON Us.IdUsuarioTiCentral = Ti.Id
    INNER JOIN UsuarioRol Ur ON Us.Id = Ur.IdUsuario
    INNER JOIN Roles R ON Ur.IdRol = R.Id
    INNER JOIN Instituciones I ON Us.IdInstitucion = I.Id;
END
-------------------------------------------------------------------------------------------


