const express = require("express");
const router = express.Router();
const verifyToken = require("../controllers/auth/verifyToken.js");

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

module.exports = router;
