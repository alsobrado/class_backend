
const express = require("express");
const router = express.Router();
const ExcelModule = require('../controllers/Reportes');

const verifyToken = require("../controllers/auth/verifyToken.js");
const { getEjeInfo } = require("../controllers/Ejes.js");
const { getEjePNDInfo } = require("../controllers/EjesPND.js");
const { getEstrategiaInfo } = require("../controllers/Estrategias.js");
const {
  createFechaDeCaptura,
  getFechaDeCapturaInfo,
  getValidacionFechaCapt,
} = require("../controllers/FechasDeCaptura.js");
const { getLineaDeAccionInfo } = require("../controllers/LineasDeAccion.js");
const { getCorreos, getCorreoDetail, createCorreo } = require("../controllers/Correos.js");
const { getMetaODSInfo } = require("../controllers/MetasODS.js");
const { getObjetivoInfo } = require("../controllers/Objetivos.js");
const { getObjetivoDSInfo } = require("../controllers/ObjetivosDS.js");
const { getObjetivoPEENLInfo } = require("../controllers/ObjetivosPEENL.js");
const { getTematicaInfo } = require("../controllers/Tematicas.js");
const {
  getProgramagrasPresupuestariosInfo,
  createProgramagraPresupuestario,
  modifyProgramaPresupuestario,
  deleteProgramaPresupuestario,
} = require("../controllers/ProgramasPresupuestarios");
const { deleteCatalogos, modifyCatalogos, createCatalogos } = require("../controllers/Catalogos.js");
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
const { getTipoUsuario, getEntidadesRelacionadas } = require("../controllers/Entidad.js");
const { getListas } = require("../controllers/Listas.js");
const { getInfoTablaConfiguracion } = require("../controllers/GenericSp.js");
const { getListaTrazabilidad } = require("../controllers/Trazabilidad.js");

// #####################################################
// ################### Correos #########################
// #####################################################

router.get("/list-correos", verifyToken.verifyJWT, (req, res) => {
  getCorreos(req, res);
});

router.get("/detail-correo", verifyToken.verifyJWT, (req, res) => {
  getCorreoDetail(req, res);
});

router.post("/create-correo", verifyToken.verifyJWT, (req, res) => {
  createCorreo(req, res);
});

// ############################################
// ################### Ejes ###################
// ############################################

router.get("/list-eje", verifyToken.verifyJWT, (req, res) => {
  getEjeInfo(req, res);
});

// ###############################################
// ################### EjesPND ##################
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

router.post("/create-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  createFechaDeCaptura(req, res);
});

router.get("/list-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getFechaDeCapturaInfo(req, res);
});

router.get("/valida-fechaDeCaptura", verifyToken.verifyJWT, (req, res) => {
  getValidacionFechaCapt(req, res);
});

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

// #################################################
// ################### Objetivos ###################
// #################################################

router.get("/list-objetivo", verifyToken.verifyJWT, (req, res) => {
  getObjetivoInfo(req, res);
});

// ###################################################
// ################### ObjetivosDS ###################
// ###################################################

router.get("/list-objetivoDS", verifyToken.verifyJWT, (req, res) => {
  getObjetivoDSInfo(req, res);
});

// ######################################################
// ################### ObjetivosPEENL ###################
// ######################################################

router.get("/list-objetivosPEENL", verifyToken.verifyJWT, (req, res) => {
  getObjetivoPEENLInfo(req, res);
});

// ################################################
// ################### Tematica ###################
// ################################################

router.get("/list-tematica", verifyToken.verifyJWT, (req, res) => {
  getTematicaInfo(req, res);
});

// ################################################################
// ################### ProgramasPresupuestarios ###################
// ################################################################

router.post("/create-programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  createProgramagraPresupuestario(req, res);
});

router.get("/list-programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  getProgramagrasPresupuestariosInfo(req, res);
});

router.put("/modify-programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  modifyProgramaPresupuestario(req, res);
});

router.delete("/delete-programaPresupuestario", verifyToken.verifyJWT, (req, res) => {
  deleteProgramaPresupuestario(req, res);
});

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

router.post("/create-mir-generic", verifyToken.verifyJWT, (req, res) => {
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

router.post("/update-info", verifyToken.verifyJWT, (req, res) => {
  updateInfo(req, res);
});

// ##################################################
// ################### SEND EMAIL ###################
// ##################################################

router.post("/send-email", verifyToken.verifyJWT, (req, res) => {
  sendEmail(req, res);
});

// #############################################
// ################# Entidades #################
// #############################################

router.post("/tipo-usuario", verifyToken.verifyJWT, (req, res) => {
  getTipoUsuario(req, res);
});

router.get("/entidades-relacionadas", verifyToken.verifyJWT, (req, res) => {
  getEntidadesRelacionadas(req, res);
});

// #############################################
// ################# Listas ####################
// #############################################

router.get("/list-catalogos", verifyToken.verifyJWT, (req, res) => {
  getListas(req, res);
});

// #############################################
// ################# Genérico ##################
// #############################################

router.post("/list-table", verifyToken.verifyJWT, (req, res) => {
  getInfoTablaConfiguracion(req, res);
});

// #############################################
// ################# Reportes ##################
// #############################################

router.post('/crearExcel', async (req, res) => {
  try {
    const buffer = await ExcelModule.crearArchivoExcel(req);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=reporte.xlsx');
    res.status(200).send(buffer);
  } catch (error) {
    console.error('Error al crear el archivo Excel:', error);
    res.status(500).send('Error interno del servidor');
  }
});

// #############################################
// ################# Trazabilidad ##############
// #############################################

router.get("/list-trazabilidad", verifyToken.verifyJWT, (req, res) => {
  getListaTrazabilidad(req, res);
});

module.exports = router;
