
const express = require("express");
const router = express.Router();
const ExcelModule  = require('../controllers/Reportes'); // Ajusta la ruta según tu estructura de carpetas



const verifyToken = require("../controllers/auth/verifyToken.js");
const {
  getEjeInfo,
} = require("../controllers/Ejes.js");
const {
  getEjePNDInfo,
} = require("../controllers/EjesPND.js");
const {
  getEstrategiaInfo,
 
} = require("../controllers/Estrategias.js");
const {
  createFechaDeCaptura,
  getFechaDeCapturaInfo,
  getValidacionFechaCapt,
} = require("../controllers/FechasDeCaptura.js");


const {

  getLineaDeAccionInfo,
  

} = require("../controllers/LineasDeAccion.js");
const {

  getCorreos,
  getCorreoDetail,
  createCorreo,
  
} = require("../controllers/Correos.js");
const {
  getMetaODSInfo,
} = require("../controllers/MetasODS.js");

const {
  
  getObjetivoInfo,
  
} = require("../controllers/Objetivos.js");
const {

  getObjetivoDSInfo,
  
} = require("../controllers/ObjetivosDS.js");
const {
  
  getObjetivoPEENLInfo,
  
  
} = require("../controllers/ObjetivosPEENL.js");
const {

  getTematicaInfo,

} = require("../controllers/Tematicas.js");


const {
  createPAE,
  getAniosPae,
  getNumeroPae,
  getListaPae,
} = require("../controllers/PAE");
const {
  getProgramagrasPresupuestariosInfo,
  createProgramagraPresupuestario,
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
  solicitarNotificacion,
  getNotificaciones,
  borraNotificacion,
  getNotificacionesEnviadas,
  getTodosLosUsuarios,
  createNotification,
  verNotificaciones,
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
  createGenericMIR,
} = require("../controllers/MIR.js");
const { sendEmail } = require("../controllers/mail/sendMail.js");

const {
  consultaTutorialBox,
  creaTutorialBox,
} = require("../controllers/TutorialBox.js");
const {
  createMetaAnual,
  getListaMetaAnual,
  getMetaAnualDetail,
  deleteMetaAnual,
  createGenericMA,
} = require("../controllers/MetaAnual.js");
const {
  getListaFichaTecnica,
  createFichaTecnica,
  getFichaTecnicaDetail,
  createGenericFT,
} = require("../controllers/FichaTecnica.js");
const {
  createRaffi,
  getRaffiDetail,
  getListaRaffi,
  createGenericRF,
} = require("../controllers/Raffi.js");
const {
  getListaActividadInstitucional, createActividadInstitucional, deleteActividadInstitucional, getActividadInstitucionalDetail,
} = require("../controllers/ActividadesInstitucionales.js");
const { getTipoUsuario, getEntidadesRelacionadas } = require("../controllers/Entidad.js");
const { getListas } = require("../controllers/Listas.js");
const { getListaPAE,modifyPAE,createPae,deletePAE } = require("../controllers/PAE.js");
const { getInfoTablaConfiguracion } = require("../controllers/GenericSp.js");


const { createPreguntaFrecuente, getPreguntasFrecuentes, deletePreguntasFrecuentes } = require("../controllers/Ayudas.js");
const { getListaTrazabilidad } = require("../controllers/Trazabilidad.js");

// #######################################################
// ################### Anios Fiscales  ###################
// #######################################################






// #####################################################
// ################### Correos ###################
// #####################################################



router.get("/list-correos", verifyToken.verifyJWT, (req, res) => {
  getCorreos(req, res);
});

router.get("/detail-correo", verifyToken.verifyJWT, (req, res) => {
  getCorreoDetail(req, res);
});

router.post(
  "/create-correo",
  verifyToken.verifyJWT,
  (req, res, next) => {
    createCorreo(req, res);
  }
);








// ###############################################################
// ################### DimensionesDelIndicador ###################
// ###############################################################

// ############################################
// ################### Ejes ###################
// ############################################


router.get("/list-eje", verifyToken.verifyJWT, (req, res) => {
  getEjeInfo(req, res);
});



// ###############################################
// ################### EjesPND ###################
// ###############################################


router.get("/list-ejePND", verifyToken.verifyJWT, (req, res) => {
  getEjePNDInfo(req, res);
});



// ###################################################
// ################### Estrategias ###################
// ###################################################


router.get("/list-estrategia", verifyToken.verifyJWT, (req, res) => {
  getEstrategiaInfo(req, res);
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


router.get("/valida-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getValidacionFechaCapt(req, res);
});

// ###############################################
// ################### Formula ###################
// ###############################################


// ##################################################
// ################### Frecuencia ###################
// ##################################################


// ########################################################
// ################### Lineas De Accion ###################
// ########################################################


router.get("/list-lineasDeAccion", verifyToken.verifyJWT, (req, res) => {
  getLineaDeAccionInfo(req, res);
});



// #################################################
// ################### Metas ODS ###################
// #################################################


router.get("/list-metasODS", verifyToken.verifyJWT, (req, res) => {
  getMetaODSInfo(req, res);
});


// Rol: localStorage.getItem("Rol")
// #################################################
// ################### Modalidad ###################
// #################################################

// Rol: localStorage.getItem("Rol")
// #################################################
// ################### Objetivos ###################
// #################################################


router.get("/list-objetivo", verifyToken.verifyJWT, (req, res) => {
  getObjetivoInfo(req, res);
});


// checkpoint 4
// Rol: localStorage.getItem("Rol")
// ###################################################
// ################### ObjetivosDS ###################
// ###################################################


router.get("/list-objetivoDS", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDSInfo(req, res);
});


// Rol: localStorage.getItem("Rol")
// ######################################################
// ################### ObjetivosPEENL ###################
// ######################################################


router.get("/list-objetivosPEENL", verifyToken.verifyJWT, (req, res) => {
  getObjetivoPEENLInfo(req, res);
});

// Rol: localStorage.getItem("Rol")
// ########################################################
// ################### UnidadesDeMedida ###################
// ########################################################

// Rol: localStorage.getItem("Rol")
// checkpoint 3
// #######################################################
// ################### TipoDeIndicador ###################
// #######################################################

// Rol: localStorage.getItem("Rol")
// #####################################################
// ################### TipoDeFormula ###################
// #####################################################

// Rol: localStorage.getItem("Rol")
// ################################################
// ################### Tematica ###################
// ################################################


router.get("/list-tematica", verifyToken.verifyJWT, (req, res) => {
  getTematicaInfo(req, res);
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
  createNotification(req, res);
});

router.post("/soli-notif", verifyToken.verifyJWT, (req, res) => {
  solicitarNotificacion(req, res);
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

router.post("/list-Usuarios-notif", verifyToken.verifyJWT, (req, res) => {
  getTodosLosUsuarios(req, res);
});

router.post("/ver-notif", verifyToken.verifyJWT, (req, res) => {
  verNotificaciones(req, res);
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

router.post("/create-mir-generic", 
verifyToken.verifyJWT, 
(req, res) => {
  createGenericMIR(req, res);
});


router.delete("/delete-mir", verifyToken.verifyJWT, (req, res) => {
  deleteMir(req, res);
});

router.post("/create-coment-mir", verifyToken.verifyJWT, (req, res) => {
  createCommentMIR(req, res);
});

router.get("/get-coment-mir", verifyToken.verifyJWT, (req, res) => {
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

router.post("/create-ma-generic", 
verifyToken.verifyJWT, 
(req, res) => {
  createGenericMA(req, res);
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

router.post("/create-ft-generic", 
verifyToken.verifyJWT, 
(req, res) => {
  createGenericFT(req, res);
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

router.post("/create-rf-generic", 
verifyToken.verifyJWT, 
(req, res) => {
  createGenericRF(req, res);
});


// #############################################
// ################### PAE #####################
// #############################################
// router.get("/list-raffis", verifyToken.verifyJWT, (req, res) => {
//   getListaRaffi(req, res);
// });

router.post("/create-Pae", verifyToken.verifyJWT, (req, res) => {
  createPae(req, res);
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

// #############################################
// ################# Reportes #################
// #############################################

router.post('/crearExcel', async (req, res) => {
  try {
    const buffer = await ExcelModule.crearArchivoExcel(req);

    // Configurar la respuesta HTTP para descargar el archivo Excel
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=miarchivo.xlsx');
    res.status(200).send(buffer);
  } catch (error) {
    console.error('Error al crear el archivo Excel:', error);
    res.status(500).send('Error interno del servidor');
  }
});

// #############################################
// ################# Trazabilidad #################
// #############################################

router.get("/list-trazabilidad", 
//verifyToken.verifyJWT, 
(req, res) => {
  getListaTrazabilidad(req, res);
});


module.exports = router;
