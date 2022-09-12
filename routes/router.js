const express = require("express");
const { createAnioFiscal, getAnioFiscalDetail, modifyAnioFiscal, getAnioFiscalInfo, deleteAnioFiscal } = require("../controllers/AniosFiscales.js");
const router = express.Router();
const verifyToken = require("../controllers/auth/verifyToken.js");
const { createBeneficiario, getBeneficiarioDetail, modifyBeneficiario, getBeneficiarioInfo, deleteBeneficiario } = require("../controllers/Beneficiarios.js");
const { createClasificacionProgramatica, getClasificacionProgramaticaDetail, modifyClasificacionProgramatica, getClasificacionProgramaticaInfo, deleteClasificacionProgramatica } = require("../controllers/ClasificacionesProgramaticas.js");
const { createDimensionDelIndicador, getDimensionDelIndicadorInfo, getDimensionDelIndicadorDetail, modifyDimensionDelIndicador, deleteDimensionDelIndicador } = require("../controllers/DimensionesDelIndicador.js");

const {
  getRolDetail,
  getRolInfo,
  deleteRol,
  createRol,
  modifyRol,
} = require("../controllers/Roles.js");

//Roles
router.post("/create-rol",  verifyToken.verifyJWT, (req, res, next) => {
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

router.delete("/rol", verifyToken.verifyJWT, (req, res) => {
  deleteRol(req, res);
});


//Anios Fiscales
router.post("/create-AnioFiscal",  verifyToken.verifyJWT, (req, res, next) => {
  createAnioFiscal(req, res);
});

router.get("/anioFiscal-detail", verifyToken.verifyJWT, (req, res) => {
  getAnioFiscalDetail(req, res);
});

router.put("/anioFiscal", verifyToken.verifyJWT, (req, res) => {
  modifyAnioFiscal(req, res);
});

router.get("/aniosFiscales", verifyToken.verifyJWT, (req, res) => {
  getAnioFiscalInfo(req, res);
});

router.delete("/anioFiscal", verifyToken.verifyJWT, (req, res) => {
  deleteAnioFiscal(req, res);
});

//Beneficiarios
router.post("/create-beneficiario",  verifyToken.verifyJWT, (req, res, next) => {
  createBeneficiario(req, res);
});

router.get("/beneficiario-detail", verifyToken.verifyJWT, (req, res) => {
  getBeneficiarioDetail(req, res);
});

router.put("/beneficiario", verifyToken.verifyJWT, (req, res) => {
  modifyBeneficiario(req, res);
});

router.get("/beneficiarios", verifyToken.verifyJWT, (req, res) => {
  getBeneficiarioInfo(req, res);
});

router.delete("/beneficiario", verifyToken.verifyJWT, (req, res) => {
  deleteBeneficiario(req, res);
});

//ClasificacionesProgramaticas
router.post("/create-clasificacionProgramatica",  verifyToken.verifyJWT, (req, res, next) => {
  createClasificacionProgramatica(req, res);
});

router.get("/clasificacionesProgramaticas", verifyToken.verifyJWT, (req, res) => {
  getClasificacionProgramaticaInfo(req, res);
});

router.get("/clasificacionProgramatica-detail", verifyToken.verifyJWT, (req, res) => {
  getClasificacionProgramaticaDetail(req, res);
});

router.put("/clasificacionProgramatica", verifyToken.verifyJWT, (req, res) => {
  modifyClasificacionProgramatica(req, res);
});

router.delete("/clasificacionProgramatica", verifyToken.verifyJWT, (req, res) => {
  deleteClasificacionProgramatica(req, res);
});

//DimensionesDelIndicador
router.post("/create-dimensionDelIndicador",  verifyToken.verifyJWT, (req, res, next) => {
  createDimensionDelIndicador(req, res);
});

router.get("/dimensionesDelIndicador", verifyToken.verifyJWT, (req, res) => {
  getDimensionDelIndicadorInfo(req, res);
});

router.get("/dimensionDelIndicador-detail", verifyToken.verifyJWT, (req, res) => {
  getDimensionDelIndicadorDetail(req, res);
});

router.put("/dimensionDelIndicador", verifyToken.verifyJWT, (req, res) => {
  modifyDimensionDelIndicador(req, res);
});

router.delete("/dimensionDelIndicador", verifyToken.verifyJWT, (req, res) => {
  deleteDimensionDelIndicador(req, res);
});

module.exports = router;
