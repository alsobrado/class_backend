const express = require("express");
const {
  createAnioFiscal,
  getAnioFiscalDetail,
  modifyAnioFiscal,
  getAnioFiscalInfo,
  deleteAnioFiscal,
} = require("../controllers/AniosFiscales.js");
const router = express.Router();
const verifyToken = require("../controllers/auth/verifyToken.js");
const {
  createBeneficiario,
  getBeneficiarioDetail,
  modifyBeneficiario,
  getBeneficiarioInfo,
  deleteBeneficiario,
} = require("../controllers/Beneficiarios.js");
const {
  createClasificacionProgramatica,
  getClasificacionProgramaticaDetail,
  modifyClasificacionProgramatica,
  getClasificacionProgramaticaInfo,
  deleteClasificacionProgramatica,
} = require("../controllers/ClasificacionesProgramaticas.js");
const {
  createDimensionDelIndicador,
  getDimensionDelIndicadorInfo,
  getDimensionDelIndicadorDetail,
  modifyDimensionDelIndicador,
  deleteDimensionDelIndicador,
} = require("../controllers/DimensionesDelIndicador.js");
const {
  createEje,
  getEjeInfo,
  getEjeDetail,
  modifyEje,
  deleteEje,
} = require("../controllers/Ejes.js");
const {
  createEjePND,
  getEjePNDInfo,
  getEjePNDDetail,
  modifyEjePND,
  deleteEjePND,
} = require("../controllers/EjesPND.js");
const {
  createEstrategia,
  getEstrategiaInfo,
  getEstrategiaDetail,
  modifyEstrategia,
  deleteEstrategia,
} = require("../controllers/Estrategias.js");
const {
  createFechaDeCaptura,
  getFechaDeCapturaInfo,
  getFechaDeCapturaDetail,
  modifyFechaDeCaptura,
  deleteFechaDeCaptura,
} = require("../controllers/FechasDeCaptura.js");
const {
  createFormula,
  getFormulaInfo,
  getFormulaDetail,
  modifyFormula,
  deleteFormula,
} = require("../controllers/Formulas.js");
const {
  createFrecuencia,
  getFrecuenciaInfo,
  getFrecuenciaDetail,
  modifyFrecuencia,
  deleteFrecuencia,
} = require("../controllers/Frecuencias");
const {
  createInstitucion,
  getInstitucionInfo,
  getInstitucionDetail,
  modifyInstitucion,
  deleteInstitucion,
} = require("../controllers/Instituciones");
const {
  createLineaDeAccion,
  getLineaDeAccionInfo,
  getLineaDeAccionDetail,
  modifyLineaDeAccion,
  deleteLineaDeAccion,
} = require("../controllers/LineasDeAccion.js");
const {
  createMetaODS,
  getMetaODSInfo,
  getMetaODSDetail,
  modifyMetaODS,
  deleteMetaODS,
} = require("../controllers/MetasODS.js");
const {
  createModalidad,
  getModalidadInfo,
  getModalidadDetail,
  modifyModalidad,
  deleteModalidad,
} = require("../controllers/Modalidades.js");
const {
  createObjetivo,
  getObjetivoInfo,
  getObjetivoDetail,
  modifyObjetivo,
  deleteObjetivo,
} = require("../controllers/Objetivos.js");
const {
  createObjetivoDS,
  getObjetivoDSInfo,
  getObjetivoDSDetail,
  modifyObjetivoDS,
  deleteObjetivoDS,
} = require("../controllers/ObjetivosDS.js");
const {
  createObjetivoPEENL,
  getObjetivoPEENLInfo,
  getObjetivoPEENLDetail,
  modifyObjetivoPEENL,
  deleteObjetivoPEENL,
} = require("../controllers/ObjetivosPEENL.js");
const {
  createTematica,
  getTematicaInfo,
  getTematicaDetail,
  modifyTematica,
  deleteTematica,
} = require("../controllers/Tematicas.js");
const {
  getTiposDeFormulaInfo,
  getTipoDeFormulaDetail,
  modifyTipoDeFormula,
  deleteTipoDeFormula,
  createTipoDeFormula,
} = require("../controllers/TiposDeFormula.js");
const {
  createTipoDeIndicador,
  getTiposDeIndicadorInfo,
  getTipoDeIndicadorDetail,
  modifyTipoDeIndicador,
  deleteTipoDeIndicador,
} = require("../controllers/TiposDeIndicador.js");
const {
  createUnidadDeMedida,
  getUnidadesDeMedidaInfo,
  getUnidadDeMedidaDetail,
  deleteUnidadDeMedida,
  modifyUnidadDeMedida,
} = require("../controllers/UnidadDeMedida.js");
const {
  getRolDetail,
  getRolInfo,
  deleteRol,
  createRol,
  modifyRol,
} = require("../controllers/Roles.js");
const {
  getDetallesUsuario,
  getListadoUsuarios,
  existeUsuario,
  registrarUsuario,
  deleteUsuario,
  modificaUsuario,
  updateRegistroDeSesion,
} = require("../controllers/Usuarios.js");
const {
  getProgramagrasPresupuestariosInfo,
  createProgramagraPresupuestario,
  getProgramagraPresupuestarioDetail,
  modifyProgramaPresupuestario,
  deleteProgramaPresupuestario,
  getProgramaInstitucionDetail,
} = require("../controllers/ProgramasPresupuestarios");
const {
  getPEDDetail,
  getPEDInfo,
  createPED,
  deletePED,
  getPEDColumns,
} = require("../controllers/PEDs.js");
const {
  deleteCatalogos,
  modifyCatalogos,
  createCatalogos,
} = require("../controllers/Catalogos.js");
const {
  vincularUsuarioInsitucion,
  deleteUsuarioInsitucion,
  getUsuarioInstituciones,
  usuarioXInstitucion,
  tipoDeUsuarioXInstitucion,
} = require("../controllers/UsuarioInstitucion.js");
const {
  crearNotificacion,
  getNotificaciones,
  borraNotificacion,
  getNotificacionesEnviadas,
} = require("../controllers/Notificaciones.js");
const {
  getMIRId,
  createMIR,
  getMIRInfo,
  deleteMir,
  createCommentMIR,
  getComentMir,
} = require("../controllers/MIR.js");
const { sendEmail } = require("../controllers/mail/sendMail.js");
const {
  createUnidaesAdministrativas,
  createUnidadesAdministrativas,
  getUnidadesAdminDetail,
  getUnidadesAdminInfo,
  modifyUnidadAdmin,
  deleteUnidadAdmin,
  getUnidadesXInstitucion,
} = require("../controllers/UnidadesAdministrativas.js");
const {
  createProgramaInstitucion,
  deleteProgramaInstitucion,
  getProgramasInstitucionesInfo,
} = require("../controllers/ProgramaInstituciones.js");
const {
  createInstitucionUnidad,
  deleteInstitucionUnidad,
  getInstitucionesUnidad,
  getInstitucionesUnidadDetail,
} = require("../controllers/InstitucionUnidades.js");
const {
  consultaTutorialBox,
  creaTutorialBox,
} = require("../controllers/TutorialBox.js");
const {
  createMetaAnual,
  getListaMetaAnual,
  getMetaAnualDetail,
  deleteMetaAnual,
} = require("../controllers/MetaAnual.js");
const {
  getListaFichaTecnica,
  createFichaTecnica,
  getFichaTecnicaDetail,
} = require("../controllers/FichaTecnica.js");
const { createRaffi, getRaffiDetail, getListaRaffi } = require("../controllers/Raffi.js");
const { getListaActividadInstitucional } = require("../controllers/ActividadesInstitucionales.js");

// #############################################
// ################### Roles ###################
// #############################################
router.post("/create-rol", verifyToken.verifyJWT, (req, res, next) => {
  createRol(req, res);
});

router.get("/rol-detail", verifyToken.verifyJWT, (req, res) => {
  getRolDetail(req, res);
});

router.put("/rol", verifyToken.verifyJWT, (req, res) => {
  modifyRol(req, res);
});

router.get("/roles", verifyToken.verifyJWT, (req, res) => {
  getRolInfo(req, res);
});

router.delete("/delete-rol", verifyToken.verifyJWT, (req, res) => {
  deleteRol(req, res);
});

// #######################################################
// ################### Anios Fiscales  ###################
// #######################################################
router.post("/create-anioFiscal", verifyToken.verifyJWT, (req, res, next) => {
  createAnioFiscal(req, res);
});

router.get("/aniosFiscales", verifyToken.verifyJWT, (req, res) => {
  getAnioFiscalInfo(req, res);
});
router.get("/detail-anioFiscal", verifyToken.verifyJWT, (req, res) => {
  getAnioFiscalDetail(req, res);
});

router.put("/anioFiscal", verifyToken.verifyJWT, (req, res) => {
  modifyAnioFiscal(req, res);
});

router.delete("/delete-anioFiscal", verifyToken.verifyJWT, (req, res) => {
  deleteAnioFiscal(req, res);
});

// #####################################################
// ################### Beneficiarios ###################
// #####################################################
router.post("/create-beneficiario", verifyToken.verifyJWT, (req, res, next) => {
  createBeneficiario(req, res);
});

router.get("/detail-beneficiario", verifyToken.verifyJWT, (req, res) => {
  getBeneficiarioDetail(req, res);
});

router.put("/beneficiario", verifyToken.verifyJWT, (req, res) => {
  modifyBeneficiario(req, res);
});

router.get("/beneficiarios", verifyToken.verifyJWT, (req, res) => {
  getBeneficiarioInfo(req, res);
});

router.delete("/delete-beneficiario", verifyToken.verifyJWT, (req, res) => {
  deleteBeneficiario(req, res);
});

// ####################################################################
// ################### ClasificacionesProgramaticas ###################
// ####################################################################
router.post(
  "/create-clasificacionProgramatica",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createClasificacionProgramatica(req, res);
  }
);

router.get(
  "/clasificacionesProgramaticas",
  verifyToken.verifyJWT,
  (req, res) => {
    getClasificacionProgramaticaInfo(req, res);
  }
);

router.get(
  "/detail-clasificacionProgramatica",
  verifyToken.verifyJWT,
  (req, res) => {
    getClasificacionProgramaticaDetail(req, res);
  }
);

router.put("/clasificacionProgramatica", verifyToken.verifyJWT, (req, res) => {
  modifyClasificacionProgramatica(req, res);
});

router.delete(
  "/delete-clasificacionProgramatica",
  verifyToken.verifyJWT,
  (req, res) => {
    deleteClasificacionProgramatica(req, res);
  }
);

// ###############################################################
// ################### DimensionesDelIndicador ###################
// ###############################################################
router.post(
  "/create-dimensionDelIndicador",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createDimensionDelIndicador(req, res);
  }
);

router.get("/dimensionesDelIndicador", verifyToken.verifyJWT, (req, res) => {
  getDimensionDelIndicadorInfo(req, res);
});

router.get(
  "/detail-dimensionDelIndicador",
  verifyToken.verifyJWT,
  (req, res) => {
    getDimensionDelIndicadorDetail(req, res);
  }
);

router.put("/dimensionDelIndicador", verifyToken.verifyJWT, (req, res) => {
  modifyDimensionDelIndicador(req, res);
});

router.delete("/delete-dimensionDelIndicador", verifyToken.verifyJWT, (req, res) => {
  deleteDimensionDelIndicador(req, res);
});

// ############################################
// ################### Ejes ###################
// ############################################
router.post("/create-eje", verifyToken.verifyJWT, (req, res, next) => {
  createEje(req, res);
});

router.get("/ejes", verifyToken.verifyJWT, (req, res) => {
  getEjeInfo(req, res);
});

router.get("/detail-eje", verifyToken.verifyJWT, (req, res) => {
  getEjeDetail(req, res);
});

router.put("/eje", verifyToken.verifyJWT, (req, res) => {
  modifyEje(req, res);
});

router.delete("/delete-eje", verifyToken.verifyJWT, (req, res) => {
  deleteEje(req, res);
});

// ###############################################
// ################### EjesPND ###################
// ###############################################
router.post("/create-ejePND", verifyToken.verifyJWT, (req, res, next) => {
  createEjePND(req, res);
});

router.get("/ejesPND", verifyToken.verifyJWT, (req, res) => {
  getEjePNDInfo(req, res);
});

router.get("/detail-ejePND", verifyToken.verifyJWT, (req, res) => {
  getEjePNDDetail(req, res);
});

router.put("/ejePND", verifyToken.verifyJWT, (req, res) => {
  modifyEjePND(req, res);
});

router.delete("/delete-ejePND", verifyToken.verifyJWT, (req, res) => {
  deleteEjePND(req, res);
});

// ###################################################
// ################### Estrategias ###################
// ###################################################
router.post("/create-estrategia", verifyToken.verifyJWT, (req, res, next) => {
  createEstrategia(req, res);
});

router.get("/estrategias", verifyToken.verifyJWT, (req, res) => {
  getEstrategiaInfo(req, res);
});

router.get("/estrategia-detail", verifyToken.verifyJWT, (req, res) => {
  getEstrategiaDetail(req, res);
});

router.put("/estrategia", verifyToken.verifyJWT, (req, res) => {
  modifyEstrategia(req, res);
});

router.delete("/delete-estrategia", verifyToken.verifyJWT, (req, res) => {
  deleteEstrategia(req, res);
});

// #########################################################
// ################### Fechas de Captura ###################
// #########################################################
router.post(
  "/create-fechaDeCaptura",
  //verifyToken.verifyJWT,
  (req, res, next) => {
    createFechaDeCaptura(req, res);
  }
);

router.get("/fechasDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getFechaDeCapturaInfo(req, res);
});

router.get("/detail-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getFechaDeCapturaDetail(req, res);
});

router.put("/fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  modifyFechaDeCaptura(req, res);
});

router.delete("/delete-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  deleteFechaDeCaptura(req, res);
});

// ###############################################
// ################### Formula ###################
// ###############################################
router.post("/create-formula", verifyToken.verifyJWT, (req, res, next) => {
  createFormula(req, res);
});

router.get("/formulas", verifyToken.verifyJWT, (req, res) => {
  getFormulaInfo(req, res);
});

router.get("/detail-formula", verifyToken.verifyJWT, (req, res) => {
  getFormulaDetail(req, res);
});

router.put("/formula", verifyToken.verifyJWT, (req, res) => {
  modifyFormula(req, res);
});

router.delete("/delete-formula", verifyToken.verifyJWT, (req, res) => {
  deleteFormula(req, res);
});

// ##################################################
// ################### Frecuencia ###################
// ##################################################
router.post("/create-frecuencia", verifyToken.verifyJWT, (req, res, next) => {
  createFrecuencia(req, res);
});

router.get("/frecuencias", verifyToken.verifyJWT, (req, res) => {
  getFrecuenciaInfo(req, res);
});

router.get("/frecuencia-detail", verifyToken.verifyJWT, (req, res) => {
  getFrecuenciaDetail(req, res);
});

router.put("/frecuencia", verifyToken.verifyJWT, (req, res) => {
  modifyFrecuencia(req, res);
});

router.delete("/delete-frecuencia", verifyToken.verifyJWT, (req, res) => {
  deleteFrecuencia(req, res);
});

// #####################################################
// ################### Instituciones ###################
// #####################################################
router.post("/create-institucion", verifyToken.verifyJWT, (req, res, next) => {
  createInstitucion(req, res);
});

router.get("/instituciones", verifyToken.verifyJWT, (req, res) => {
  getInstitucionInfo(req, res);
});

router.get("/institucion-detail", verifyToken.verifyJWT, (req, res) => {
  getInstitucionDetail(req, res);
});

router.put("/institucion", verifyToken.verifyJWT, (req, res) => {
  modifyInstitucion(req, res);
});

router.delete("/institucion", verifyToken.verifyJWT, (req, res) => {
  deleteInstitucion(req, res);
});

// ########################################################
// ################### Lineas De Accion ###################
// ########################################################
router.post(
  "/create-lineaDeAccion",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createLineaDeAccion(req, res);
  }
);

router.get("/lineasDeAccion", verifyToken.verifyJWT, (req, res) => {
  getLineaDeAccionInfo(req, res);
});

router.get("/detail-lineaDeAccion", verifyToken.verifyJWT, (req, res) => {
  getLineaDeAccionDetail(req, res);
});

router.put("/lineaDeAccion", verifyToken.verifyJWT, (req, res) => {
  modifyLineaDeAccion(req, res);
});

router.delete("/delete-lineaDeAccion", verifyToken.verifyJWT, (req, res) => {
  deleteLineaDeAccion(req, res);
});

// #################################################
// ################### Metas ODS ###################
// #################################################
router.post("/create-metaODS", verifyToken.verifyJWT, (req, res, next) => {
  createMetaODS(req, res);
});

router.get("/metasODS", verifyToken.verifyJWT, (req, res) => {
  getMetaODSInfo(req, res);
});

router.get("/detail-metaODS", verifyToken.verifyJWT, (req, res) => {
  getMetaODSDetail(req, res);
});

router.put("/metaODS", verifyToken.verifyJWT, (req, res) => {
  modifyMetaODS(req, res);
});

router.delete("/delete-metaODS", verifyToken.verifyJWT, (req, res) => {
  deleteMetaODS(req, res);
});
// Rol: localStorage.getItem("Rol") 
// #################################################
// ################### Modalidad ###################
// #################################################
router.post("/create-modalidad", verifyToken.verifyJWT, (req, res, next) => {
  createModalidad(req, res);
});

router.get("/modalidades", verifyToken.verifyJWT, (req, res) => {
  getModalidadInfo(req, res);
});

router.get("/detail-modalidad", verifyToken.verifyJWT, (req, res) => {
  getModalidadDetail(req, res);
});

router.put("/modalidad", verifyToken.verifyJWT, (req, res) => {
  modifyModalidad(req, res);
});

router.delete("/delete-modalidad", verifyToken.verifyJWT, (req, res) => {
  deleteModalidad(req, res);
});
// Rol: localStorage.getItem("Rol") 
// #################################################
// ################### Objetivos ###################
// #################################################
router.post("/create-objetivo", verifyToken.verifyJWT, (req, res, next) => {
  createObjetivo(req, res);
});

router.get("/objetivos", verifyToken.verifyJWT, (req, res) => {
  getObjetivoInfo(req, res);
});

router.get("/detail-objetivo", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDetail(req, res);
});

router.put("/objetivo", verifyToken.verifyJWT, (req, res) => {
  modifyObjetivo(req, res);
});

router.delete("/delete-objetivo", verifyToken.verifyJWT, (req, res) => {
  deleteObjetivo(req, res);
});
// checkpoint 4
// Rol: localStorage.getItem("Rol") 
// ###################################################
// ################### ObjetivosDS ###################
// ###################################################
router.post("/create-objetivoDS", verifyToken.verifyJWT, (req, res, next) => {
  createObjetivoDS(req, res);
});

router.get("/objetivosDS", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDSInfo(req, res);
});

router.get("/detail-objetivoDS", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDSDetail(req, res);
});

router.put("/objetivoDS", verifyToken.verifyJWT, (req, res) => {
  modifyObjetivoDS(req, res);
});

router.delete("/delete-objetivoDS", verifyToken.verifyJWT, (req, res) => {
  deleteObjetivoDS(req, res);
});
// Rol: localStorage.getItem("Rol") 
// ######################################################
// ################### ObjetivosPEENL ###################
// ######################################################
router.post(
  "/create-objetivoPEENL",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createObjetivoPEENL(req, res);
  }
);

router.get("/objetivosPEENL", verifyToken.verifyJWT, (req, res) => {
  getObjetivoPEENLInfo(req, res);
});

router.get("/detail-objetivoPEENL", verifyToken.verifyJWT, (req, res) => {
  getObjetivoPEENLDetail(req, res);
});

router.put("/objetivoPEENL", verifyToken.verifyJWT, (req, res) => {
  modifyObjetivoPEENL(req, res);
});

router.delete("/delete-objetivoPEENL", verifyToken.verifyJWT, (req, res) => {
  deleteObjetivoPEENL(req, res);
});
// Rol: localStorage.getItem("Rol") 
// ########################################################
// ################### UnidadesDeMedida ###################
// ########################################################
router.post(
  "/create-unidadDeMedida",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createUnidadDeMedida(req, res);
  }
);

router.get("/unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  getUnidadesDeMedidaInfo(req, res);
});

router.get("/detail-unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  getUnidadDeMedidaDetail(req, res);
});

router.put("/unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  modifyUnidadDeMedida(req, res);
});
router.delete("/unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  deleteUnidadDeMedida(req, res);
});
// Rol: localStorage.getItem("Rol") 
// checkpoint 3
// #######################################################
// ################### TipoDeIndicador ###################
// #######################################################
router.post(
  "/create-tipoDeIndicador",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createTipoDeIndicador(req, res);
  }
);

router.get("/tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
  getTiposDeIndicadorInfo(req, res);
});

router.get("/detail-tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
  getTipoDeIndicadorDetail(req, res);
});

router.put("/tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
  modifyTipoDeIndicador(req, res);
});
router.delete("/delete-tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
  deleteTipoDeIndicador(req, res);
});
// Rol: localStorage.getItem("Rol")
// #####################################################
// ################### TipoDeFormula ###################
// #####################################################
router.post(
  "/create-tipoDeFormula",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createTipoDeFormula(req, res);
  }
);

router.get("/tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
  getTiposDeFormulaInfo(req, res);
});

router.get("/detail-tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
  getTipoDeFormulaDetail(req, res);
});

router.put("/tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
  modifyTipoDeFormula(req, res);
});
router.delete("/delete-tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
  deleteTipoDeFormula(req, res);
});
// Rol: localStorage.getItem("Rol")
// ################################################
// ################### Tematica ###################
// ################################################
router.post("/create-tematica", verifyToken.verifyJWT, (req, res, next) => {
  createTematica(req, res);
});

router.get("/tematica", verifyToken.verifyJWT, (req, res) => {
  getTematicaInfo(req, res);
});

router.get("/detail-tematica", verifyToken.verifyJWT, (req, res) => {
  getTematicaDetail(req, res);
});

router.put("/tematica", verifyToken.verifyJWT, (req, res) => {
  modifyTematica(req, res);
});
router.delete("/delete-tematica", verifyToken.verifyJWT, (req, res) => {
  deleteTematica(req, res);
});
// Rol: localStorage.getItem("Rol")
// ################################################################
// ################### ProgramasPresupuestarios ###################
// ################################################################
router.post(
  "/create-programaPresupuestario",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createProgramagraPresupuestario(req, res);
  }
);

router.get("/programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  getProgramagrasPresupuestariosInfo(req, res);
});

router.get("/detail-programaInstitucion", verifyToken.verifyJWT, (req, res) => {
  getProgramaInstitucionDetail(req, res);
});

router.get(
  "/detail-programaPresupuestario",
  verifyToken.verifyJWT,
  (req, res) => {
    getProgramagraPresupuestarioDetail(req, res);
  }
);

router.put("/programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  modifyProgramaPresupuestario(req, res);
});
router.delete("/delete-programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  deleteProgramaPresupuestario(req, res);
});
// Rol: localStorage.getItem("Rol")
// ################################################
// ################### Usuarios ###################
// ################################################
router.get("/usuario", verifyToken.verifyJWT, (req, res) => {
  getDetallesUsuario(req, res);
});

router.post("/actualizaPrimerInicio", verifyToken.verifyJWT, (req, res) => {
  updateRegistroDeSesion(req, res);
});

router.post("/user-modify", verifyToken.verifyJWT, (req, res) => {
  modificaUsuario(req, res);
});

router.get("/usuarios", verifyToken.verifyJWT, (req, res) => {
  getListadoUsuarios(req, res);
});

router.post("/user-exist", verifyToken.verifyJWT, (req, res) => {
  existeUsuario(req, res);
});

router.post("/user-add", verifyToken.verifyJWT, (req, res) => {
  registrarUsuario(req, res);
});

router.delete("/deleteUser", verifyToken.verifyJWT, (req, res) => {
  deleteUsuario(req, res);
});
// Rol: localStorage.getItem("Rol")
// ############################################
// ################### PEDs ###################
// ############################################
router.get("/detail-ped", verifyToken.verifyJWT, (req, res) => {
  getPEDDetail(req, res);
});

router.get("/ped-columns", verifyToken.verifyJWT, (req, res) => {
  getPEDColumns(req, res);
});

// router.post("/ped-modify", verifyToken.verifyJWT, (req, res) => {
// modifyPED(req, res);
// });

router.get("/detail-ped", verifyToken.verifyJWT, (req, res) => {
  getPEDInfo(req, res);
});

router.post("/ped-add", verifyToken.verifyJWT, (req, res) => {
  createPED(req, res);
});

router.delete("/delete-PED", verifyToken.verifyJWT, (req, res) => {
  deletePED(req, res);
});
// Rol: localStorage.getItem("Rol")
// #################################################
// ################### Catalogos ###################
// #################################################
router.post("/create-catalogos", verifyToken.verifyJWT, (req, res) => {
  createCatalogos(req, res);
});
router.put("/catalogos", verifyToken.verifyJWT, (req, res) => {
  modifyCatalogos(req, res);
});

router.delete("/delete-catalogo", verifyToken.verifyJWT, (req, res) => {
  deleteCatalogos(req, res);
});
// Rol: localStorage.getItem("Rol")
// ##########################################################
// ################### UsuarioInstitucion ###################
// ##########################################################
router.post(
  "/vincular-usuarioInsitucion",
  verifyToken.verifyJWT,
  (req, res) => {
    vincularUsuarioInsitucion(req, res);
  }
);
router.delete("/usuarioInsitucion", verifyToken.verifyJWT, (req, res) => {
  deleteUsuarioInsitucion(req, res);
});

router.get("/usuarioInsitucion", verifyToken.verifyJWT, (req, res) => {
  getUsuarioInstituciones(req, res);
});

router.get("/usuarioXInstitucion", verifyToken.verifyJWT, (req, res) => {
  usuarioXInstitucion(req, res);
});

router.get("/tipoDeUsuarioXInstitucion", verifyToken.verifyJWT, (req, res) => {
  tipoDeUsuarioXInstitucion(req, res);
});


// Rol: localStorage.getItem("Rol")
// ######################################################
// ################### Notificaciones ###################
// ######################################################
router.post("/create-notif",  (req, res) => {
  crearNotificacion(req, res);
});

router.post("/obtener-notif", verifyToken.verifyJWT, (req, res) => {
  getNotificaciones(req, res);
});

router.delete("/delete-notificacion", verifyToken.verifyJWT, (req, res) => {
  borraNotificacion(req, res);
});

router.post("/notif-enviadas", verifyToken.verifyJWT, (req, res) => {
  getNotificacionesEnviadas(req, res);
});
// Rol: localStorage.getItem("Rol")
// ###########################################
// ################### MIR ###################
// ###########################################
router.get("/mir-id", verifyToken.verifyJWT, (req, res) => {
  getMIRId(req, res);
});

router.get("/mir", verifyToken.verifyJWT, (req, res) => {
  getMIRInfo(req, res);
});

router.post("/create-mir", verifyToken.verifyJWT, (req, res) => {
  createMIR(req, res);
});

router.delete("/delete-mir", verifyToken.verifyJWT, (req, res) => {
  deleteMir(req, res);
});

router.post("/coment-mir", verifyToken.verifyJWT, (req, res) => {
  createCommentMIR(req, res);
});

router.get("/comment-mir", verifyToken.verifyJWT, (req, res) => {
  getComentMir(req, res);
});
// Rol: localStorage.getItem("Rol")
// ##################################################
// ################### SEND EMAIL ###################
// ##################################################

router.post("/send-email", verifyToken.verifyJWT, (req, res) => {
  sendEmail(req, res);
});
// Rol: localStorage.getItem("Rol")
// #################################################
// ################### MetaAnual ###################
// #################################################
router.post("/create-MetaAnual", verifyToken.verifyJWT, (req, res) => {
  createMetaAnual(req, res);
  // ################### validar si esta autorizada o no
});

router.get("/Lista-MetaAnual", verifyToken.verifyJWT, (req, res) => {
  getListaMetaAnual(req, res);
});

router.get("/detail-metaAnual", verifyToken.verifyJWT, (req, res) => {
  getMetaAnualDetail(req, res);
});

router.delete("/delete-metaAnual", verifyToken.verifyJWT, (req, res) => {
  deleteMetaAnual(req, res);
});

// ###################  Tu carpeta
// Rol: localStorage.getItem("Rol")
// ################################################################
// ################### Unidades Administrativas ###################
// ################################################################
router.post(
  "/create-unidadAdministrativa",
  verifyToken.verifyJWT,
  (req, res) => {
    createUnidadesAdministrativas(req, res);
  }
);

router.get("/unidadAdmin-detail", verifyToken.verifyJWT, (req, res) => {
  getUnidadesAdminDetail(req, res);
});

router.get("/unidadesAdministrativas", verifyToken.verifyJWT, (req, res) => {
  getUnidadesAdminInfo(req, res);
});

router.put("/unidadesAdministrativas", verifyToken.verifyJWT, (req, res) => {
  modifyUnidadAdmin(req, res);
});

router.delete("/unidadesAdministrativas", verifyToken.verifyJWT, (req, res) => {
  deleteUnidadAdmin(req, res);
});

// checkpoint 2
// Rol: localStorage.getItem("Rol")
// ###############################################################
// ###################  Programas institucuion ###################
// ###############################################################
router.post(
  "/create-programaInstitucion",
  verifyToken.verifyJWT,
  (req, res) => {
    createProgramaInstitucion(req, res);
  }
);

router.get("/programasInstituciones", verifyToken.verifyJWT, (req, res) => {
  getProgramasInstitucionesInfo(req, res);
});

router.delete(
  "/delete-programaInstitucion",
  verifyToken.verifyJWT,
  (req, res) => {
    deleteProgramaInstitucion(req, res);
  }
);
// Rol: localStorage.getItem("Rol")
// ##########################################################
// ################### Institucion Unidad ###################
// ##########################################################
router.post("/create-institucionUnidad", verifyToken.verifyJWT, (req, res) => {
  createInstitucionUnidad(req, res);
});

router.get("/institucionesUnidad", verifyToken.verifyJWT, (req, res) => {
  getInstitucionesUnidad(req, res);
});

router.get("/institucionesUnidad-detail", verifyToken.verifyJWT, (req, res) => {
  getInstitucionesUnidadDetail(req, res);
});

router.delete(
  "/delete-institucionUnidad",
  verifyToken.verifyJWT,
  (req, res) => {
    deleteInstitucionUnidad(req, res);
  }
);

router.get("/listadoUnidadesInst", verifyToken.verifyJWT, (req, res) => {
  getUnidadesXInstitucion(req, res);
});
// Rol: localStorage.getItem("Rol")
// ####################################################
// ################### Tutorial Box ###################
// ####################################################
router.get("/detail-tutorialBox", verifyToken.verifyJWT, (req, res) => {
  consultaTutorialBox(req, res);
});

router.post("/create-tutorialBox", verifyToken.verifyJWT, (req, res) => {
  creaTutorialBox(req, res);
});
// Rol: localStorage.getItem("Rol")
// #####################################################
// ################### Ficha Tecnica ###################
// #####################################################
router.get("/Lista-Ficha-tecnica", verifyToken.verifyJWT, (req, res) => {
  getListaFichaTecnica(req, res);
});

router.post("/create-FichaTecnica", verifyToken.verifyJWT, (req, res) => {
  createFichaTecnica(req, res);
  // ################### validar si esta autorizada o no
});

router.get("/detail-FichaTecnica", verifyToken.verifyJWT, (req, res) => {
  getFichaTecnicaDetail(req, res);
});

// check point 1
// Rol: localStorage.getItem("Rol")
// #############################################
// ################### Raffi ###################
// #############################################
router.get("/lista-raffis",  (req, res) => {
  getListaRaffi(req, res);
});

router.post("/create-Raffi", verifyToken.verifyJWT, (req, res) => {
  createRaffi(req, res);
  // ################### validar si esta autorizada o no
});

router.get("/Detalle-Raffi", verifyToken.verifyJWT, (req, res) => {
  getRaffiDetail(req, res);
});


// no esta en el front
router.put("/Raffi", verifyToken.verifyJWT, (req, res) => {
  modifyRaffi(req, res);
});

// #############################################
// ########## Fechas captura ###################
// #############################################
router.get("/lista-raffis",  (req, res) => {
  getListaRaffi(req, res);
});

// #############################################
// ###### Actividad Institucional ##############
// #############################################

router.get("/list-actividadesinstitucionales",  (req, res) => {
  getListaActividadInstitucional(req, res);
});


module.exports = router;
