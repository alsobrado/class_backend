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
  f,
  getFechaDeCapturaDetail,
  modifyFechaDeCaptura,
  deleteFechaDeCaptura,
  getFechaDeCapturaInfo,
  getValidacionFechaCapt,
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
  createPAE,
  getAniosPae,
  getNumeroPae,
  getListaPae,
} = require("../controllers/PAE");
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
  getRelatedModules,
  getMAyMTPorIdMIR,
  updateInfo,
} = require("../controllers/MIR.js");
const { sendEmail } = require("../controllers/mail/sendMail.js");
const {
  createProgramaInstitucion,
  deleteProgramaInstitucion,
  getProgramasInstitucionesInfo,
} = require("../controllers/ProgramaInstituciones.js");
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
const {
  createRaffi,
  getRaffiDetail,
  getListaRaffi,
} = require("../controllers/Raffi.js");
const {
  getListaActividadInstitucional, createActividadInstitucional, deleteActividadInstitucional, getActividadInstitucionalDetail,
} = require("../controllers/ActividadesInstitucionales.js");
const { getTipoUsuario, getEntidadesRelacionadas } = require("../controllers/Entidad.js");
const { getListas } = require("../controllers/Listas.js");
const { getListaPAE,modifyPAE,createPae,deletePAE } = require("../controllers/PAE.js");
const { getInfoTablaConfiguracion } = require("../controllers/GenericSp.js");


const { createPreguntaFrecuente, getPreguntasFrecuentes, deletePreguntasFrecuentes } = require("../controllers/Ayudas.js")

// #######################################################
// ################### Anios Fiscales  ###################
// #######################################################
router.post("/create-anioFiscal", verifyToken.verifyJWT, (req, res, next) => {
  createAnioFiscal(req, res);
});

router.get("/list-anioFiscal", verifyToken.verifyJWT, (req, res) => {
  getAnioFiscalInfo(req, res);
});
router.get("/detail-anioFiscal", verifyToken.verifyJWT, (req, res) => {
  getAnioFiscalDetail(req, res);
});

router.put("/modify-anioFiscal", verifyToken.verifyJWT, (req, res) => {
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

router.put("/modify-beneficiario", verifyToken.verifyJWT, (req, res) => {
  modifyBeneficiario(req, res);
});

router.get("/list-beneficiario", verifyToken.verifyJWT, (req, res) => {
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
  "/list-clasificacionProgramatica",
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

router.put(
  "/modify-clasificacionProgramatica",
  verifyToken.verifyJWT,
  (req, res) => {
    modifyClasificacionProgramatica(req, res);
  }
);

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

router.get("/list-dimensionDelIndicador", verifyToken.verifyJWT, (req, res) => {
  getDimensionDelIndicadorInfo(req, res);
});

router.get(
  "/detail-dimensionDelIndicador",
  verifyToken.verifyJWT,
  (req, res) => {
    getDimensionDelIndicadorDetail(req, res);
  }
);

router.put(
  "/modify-dimensionDelIndicador",
  verifyToken.verifyJWT,
  (req, res) => {
    modifyDimensionDelIndicador(req, res);
  }
);

router.delete(
  "/delete-dimensionDelIndicador",
  verifyToken.verifyJWT,
  (req, res) => {
    deleteDimensionDelIndicador(req, res);
  }
);

// ############################################
// ################### Ejes ###################
// ############################################
router.post("/create-eje", verifyToken.verifyJWT, (req, res, next) => {
  createEje(req, res);
});

router.get("/list-eje", verifyToken.verifyJWT, (req, res) => {
  getEjeInfo(req, res);
});

router.get("/detail-eje", verifyToken.verifyJWT, (req, res) => {
  getEjeDetail(req, res);
});

router.put("/modify-eje", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-ejePND", verifyToken.verifyJWT, (req, res) => {
  getEjePNDInfo(req, res);
});

router.get("/detail-ejePND", verifyToken.verifyJWT, (req, res) => {
  getEjePNDDetail(req, res);
});

router.put("/modify-ejePND", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-estrategia", verifyToken.verifyJWT, (req, res) => {
  getEstrategiaInfo(req, res);
});

router.get("/detail-estrategia", verifyToken.verifyJWT, (req, res) => {
  getEstrategiaDetail(req, res);
});

router.put("/modify-estrategia", verifyToken.verifyJWT, (req, res) => {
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
  verifyToken.verifyJWT,
  (req, res, next) => {
    createFechaDeCaptura(req, res);
  }
);

router.get("/list-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getFechaDeCapturaInfo(req, res);
});

router.get("/detail-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getFechaDeCapturaDetail(req, res);
});

router.put("/modify-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  modifyFechaDeCaptura(req, res);
});

router.delete("/delete-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  deleteFechaDeCaptura(req, res);
});

router.get("/valida-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getValidacionFechaCapt(req, res);
});

// ###############################################
// ################### Formula ###################
// ###############################################
router.post("/create-formula", verifyToken.verifyJWT, (req, res, next) => {
  createFormula(req, res);
});

router.get("/list-formula", verifyToken.verifyJWT, (req, res) => {
  getFormulaInfo(req, res);
});

router.get("/detail-formula", verifyToken.verifyJWT, (req, res) => {
  getFormulaDetail(req, res);
});

router.put("/modify-formula", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-frecuencia", verifyToken.verifyJWT, (req, res) => {
  getFrecuenciaInfo(req, res);
});

router.get("/detail-frecuencia", verifyToken.verifyJWT, (req, res) => {
  getFrecuenciaDetail(req, res);
});

router.put("/modify-frecuencia", verifyToken.verifyJWT, (req, res) => {
  modifyFrecuencia(req, res);
});

router.delete("/delete-frecuencia", verifyToken.verifyJWT, (req, res) => {
  deleteFrecuencia(req, res);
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

router.get("/list-lineasDeAccion", verifyToken.verifyJWT, (req, res) => {
  getLineaDeAccionInfo(req, res);
});

router.get("/detail-lineaDeAccion", verifyToken.verifyJWT, (req, res) => {
  getLineaDeAccionDetail(req, res);
});

router.put("/modify-lineaDeAccion", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-metasODS", verifyToken.verifyJWT, (req, res) => {
  getMetaODSInfo(req, res);
});

router.get("/metaODS-detail", verifyToken.verifyJWT, (req, res) => {
  getMetaODSDetail(req, res);
});

router.put("/modify-metaODS", verifyToken.verifyJWT, (req, res) => {
  modifyMetaODS(req, res);
});

router.delete("/metaODS", verifyToken.verifyJWT, (req, res) => {
  deleteMetaODS(req, res);
});
// Rol: localStorage.getItem("Rol")
// #################################################
// ################### Modalidad ###################
// #################################################
router.post("/create-modalidad", verifyToken.verifyJWT, (req, res, next) => {
  createModalidad(req, res);
});

router.get("/list-modalidad", verifyToken.verifyJWT, (req, res) => {
  getModalidadInfo(req, res);
});

router.get("/detail-modalidad", verifyToken.verifyJWT, (req, res) => {
  getModalidadDetail(req, res);
});

router.put("/modify-modalidad", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-objetivo", verifyToken.verifyJWT, (req, res) => {
  getObjetivoInfo(req, res);
});

router.get("/detail-objetivo", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDetail(req, res);
});

router.put("/modify-objetivo", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-objetivoDS", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDSInfo(req, res);
});

router.get("/detail-objetivoDS", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDSDetail(req, res);
});

router.put("/modify-objetivoDS", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-objetivosPEENL", verifyToken.verifyJWT, (req, res) => {
  getObjetivoPEENLInfo(req, res);
});

router.get("/detail-objetivoPEENL", verifyToken.verifyJWT, (req, res) => {
  getObjetivoPEENLDetail(req, res);
});

router.put("/modify-objetivoPEENL", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  getUnidadesDeMedidaInfo(req, res);
});

router.get("/detail-unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  getUnidadDeMedidaDetail(req, res);
});

router.put("/modify-unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
  modifyUnidadDeMedida(req, res);
});
router.delete("/delete-unidadDeMedida", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
  getTiposDeIndicadorInfo(req, res);
});

router.get("/detail-tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
  getTipoDeIndicadorDetail(req, res);
});

router.put("/modify-tipoDeIndicador", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
  getTiposDeFormulaInfo(req, res);
});

router.get("/detail-tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
  getTipoDeFormulaDetail(req, res);
});

router.put("/modify-tipoDeFormula", verifyToken.verifyJWT, (req, res) => {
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

router.get("/list-tematica", verifyToken.verifyJWT, (req, res) => {
  getTematicaInfo(req, res);
});

router.get("/detail-tematica", verifyToken.verifyJWT, (req, res) => {
  getTematicaDetail(req, res);
});

router.put("/modify-tematica", verifyToken.verifyJWT, (req, res) => {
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

router.get(
  "/list-programaPresupuestario",
  verifyToken.verifyJWT,
  (req, res) => {
    getProgramagrasPresupuestariosInfo(req, res);
  }
);

// router.get("/detail-programaInstitucion-programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
//   getProgramaInstitucionDetail(req, res);
// });

router.get(
  "/detail-programaPresupuestario",
  verifyToken.verifyJWT,
  (req, res) => {
    getProgramagraPresupuestarioDetail(req, res);
  }
);

router.put(
  "/modify-programaPresupuestario",
  verifyToken.verifyJWT,
  (req, res) => {
    modifyProgramaPresupuestario(req, res);
  }
);
router.delete(
  "/delete-programaPresupuestario",
  verifyToken.verifyJWT,
  (req, res) => {
    deleteProgramaPresupuestario(req, res);
  }
);

// Rol: localStorage.getItem("Rol")
// ############################################
// ################### PEDs ###################
// ############################################
router.get("/detail-ped", verifyToken.verifyJWT, (req, res) => {
  getPEDDetail(req, res);
});

router.get("/list-ped-columns", verifyToken.verifyJWT, (req, res) => {
  getPEDColumns(req, res);
});

// router.post("/modify-ped", verifyToken.verifyJWT, (req, res) => {
// modifyPED(req, res);
// });

router.get("/list-ped", verifyToken.verifyJWT, (req, res) => {
  getPEDInfo(req, res);
});

router.post("/create-ped", verifyToken.verifyJWT, (req, res) => {
  createPED(req, res);
});

router.delete("/delete-ped", verifyToken.verifyJWT, (req, res) => {
  deletePED(req, res);
});
// Rol: localStorage.getItem("Rol")
// #################################################
// ################### Catalogos ###################
// #################################################
router.post("/create-catalogo", verifyToken.verifyJWT, (req, res) => {
  createCatalogos(req, res);
});
router.put("/modify-catalogo", verifyToken.verifyJWT, (req, res) => {
  modifyCatalogos(req, res);
});

router.delete("/delete-catalogo", verifyToken.verifyJWT, (req, res) => {
  deleteCatalogos(req, res);
});
// Rol: localStorage.getItem("Rol")

// Rol: localStorage.getItem("Rol")
// Hasta crear Mir no se hace notificaciones
// ######################################################
// ################### Notificaciones ###################
// ######################################################
router.post("/create-notif", (req, res) => {
  crearNotificacion(req, res);
});

router.post("/list-notif", verifyToken.verifyJWT, (req, res) => {
  getNotificaciones(req, res);
});

router.delete("/delete-notif", verifyToken.verifyJWT, (req, res) => {
  borraNotificacion(req, res);
});

router.post("/list-notifEnviadas", verifyToken.verifyJWT, (req, res) => {
  getNotificacionesEnviadas(req, res);
});
// Rol: localStorage.getItem("Rol")
// ###########################################
// ################### MIR ###################
// ###########################################
router.get("/id-mir", verifyToken.verifyJWT, (req, res) => {
  getMIRId(req, res);
});

router.get("/list-mir", verifyToken.verifyJWT, (req, res) => {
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

router.get("/coment-mir", verifyToken.verifyJWT, (req, res) => {
  getComentMir(req, res);
});

router.get("/validateModules-mir", verifyToken.verifyJWT, (req, res) => {
  getRelatedModules(req, res);
});

router.get("/MA-FT-IdMIR", verifyToken.verifyJWT, (req, res) => {
  getMAyMTPorIdMIR(req, res);
});

router.post("/update-info", 
verifyToken.verifyJWT,
 (req, res) => {
  updateInfo(req, res);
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
router.post("/create-metaAnual", verifyToken.verifyJWT, (req, res) => {
  createMetaAnual(req, res);
  // ################### validar si esta autorizada o no
});

router.get("/list-metaAnual", verifyToken.verifyJWT, (req, res) => {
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

router.get(
  "/list-programasInstituciones",
  verifyToken.verifyJWT,
  (req, res) => {
    getProgramasInstitucionesInfo(req, res);
  }
);

router.delete(
  "/deleteProgramaInstitucion",
  verifyToken.verifyJWT,
  (req, res) => {
    deleteProgramaInstitucion(req, res);
  }
);
// Rol: localStorage.getItem("Rol")
// ####################################################
// ################### Tutorial Box ###################
// ####################################################
router.get("/tutorialBox", verifyToken.verifyJWT, (req, res) => {
  consultaTutorialBox(req, res);
});

router.post("/tutorialBox", verifyToken.verifyJWT, (req, res) => {
  creaTutorialBox(req, res);
});
// Rol: localStorage.getItem("Rol")
// #####################################################
// ################### Ficha Tecnica ###################
// #####################################################
router.get("/list-fichaTecnica", verifyToken.verifyJWT, (req, res) => {
  getListaFichaTecnica(req, res);
});

router.post("/create-fichaTecnica", verifyToken.verifyJWT, (req, res) => {
  createFichaTecnica(req, res);
  // ################### validar si esta autorizada o no
});

router.get("/detail-fichaTecnica", verifyToken.verifyJWT, (req, res) => {
  getFichaTecnicaDetail(req, res);
});

// check point 1
// Rol: localStorage.getItem("Rol")
// #############################################
// ################### Raffi ###################
// #############################################
router.get("/list-raffis", verifyToken.verifyJWT, (req, res) => {
  getListaRaffi(req, res);
});

router.post("/create-raffi", verifyToken.verifyJWT, (req, res) => {
  createRaffi(req, res);
  // ################### validar si esta autorizada o no
});

router.get("/detail-raffi", verifyToken.verifyJWT, (req, res) => {
  getRaffiDetail(req, res);
});

// no esta en el front
router.put("/modify-raffi", verifyToken.verifyJWT, (req, res) => {
  modifyRaffi(req, res);
});


// #############################################
// ################### PAE #####################
// #############################################
// router.get("/list-raffis", verifyToken.verifyJWT, (req, res) => {
//   getListaRaffi(req, res);
// });

router.post("/create-Pae", verifyToken.verifyJWT, (req, res) => {
  createPAE(req, res);
});

router.get("/anio-pae", verifyToken.verifyJWT, (req, res) => {
  getAniosPae(req, res);
});

router.get("/numero-pae", verifyToken.verifyJWT, (req, res) => {
  getNumeroPae(req, res);
});

router.get("/lista-pae", verifyToken.verifyJWT, (req, res) => {
  getListaPae(req, res);});

router.get("/list-raffis", verifyToken.verifyJWT, (req, res) => {
  getListaRaffi(req, res);
});

// #############################################
// ###### Actividad Institucional ##############
// #############################################

router.get("/list-actividadesinstitucionales", 
//verifyToken.verifyJWT, 
(req, res) => {
  getListaActividadInstitucional(req, res);
});

router.get("/detail-actividadesinstitucionales", 
//verifyToken.verifyJWT, 
(req, res) => {
  getActividadInstitucionalDetail(req, res);
});

router.delete("/delete-actividadesinstitucionales", 
//verifyToken.verifyJWT, 
(req, res) => {
  deleteActividadInstitucional(req, res);
});

router.post("/create-actividadesinstitucionales", 
//verifyToken.verifyJWT, 
(req, res) => {
  createActividadInstitucional(req, res);
});



// #############################################
// ################# Entidades #################
// #############################################

router.post("/tipo-usuario", verifyToken.verifyJWT, (req, res) => {
  getTipoUsuario(req, res);
});

// #############################################
// ################# Listas #################
// #############################################
router.get("/list-catalogos", verifyToken.verifyJWT, (req, res) => {
  getListas(req, res);
});

// #############################################
// ################# PAE #################
// #############################################
router.get("/list-pae", verifyToken.verifyJWT, (req, res) => {
  getListaPAE(req, res);
});

router.post("/create-pae", verifyToken.verifyJWT, (req, res) => {
  createPae(req, res);
});

router.get("/modify-pae", verifyToken.verifyJWT, (req, res) => {
  modifyPAE(req, res);
});
router.get("/entidades-relacionadas", verifyToken.verifyJWT, (req, res) => {
  getEntidadesRelacionadas(req, res);
});

router.delete("/delete-pae", verifyToken.verifyJWT, (req, res) => {
  deletePAE(req, res);
});
//#################################Admin Ayudas####################################
router.post("/ayuda",(req,res)=>{
  createPreguntaFrecuente(req,res)
})

router.get("/ayuda",(req,res)=>{
  getPreguntasFrecuentes(req,res)
})

router.delete("/ayuda",(req,res)=>{
  deletePreguntasFrecuentes(req,res)
  
})


// #############################################
// ################# generic #################
// #############################################

router.post("/list-table", 
//verifyToken.verifyJWT, 
(req, res) => {
  getInfoTablaConfiguracion(req, res);
});

module.exports = router;
