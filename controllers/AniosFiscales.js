const express = require("express");
const db = require("../config/db.js");
const jwt = require("jsonwebtoken");



module.exports = {
  //CREAR
  createAnioFiscal: (req, res) => {
    const AnioFiscal = req.body.AnioFiscal;
    const IdUsuarioCreador = req.body.CreadoPor;

    if (AnioFiscal == null || /^[\s]*$/.test(AnioFiscal)) {
      return res.status(409).send({
        error: "Ingrese Anio Fiscal",
      });
    } else {
      db.query(`CALL sp_AgregarAnioFiscal('${AnioFiscal}', '${IdUsuarioCreador}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: "Error",
          });
        }
        if (result.length) {
          const data = result[0][0];
          if (data.error) {
            return res.status(409).send({
              result: data,
            });
          }
          return res.status(200).send({
            data,
          });
        } else {
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      });
    }
  },

  //LISTADO COMPLETO
  getAnioFiscalInfo: (req, res) => {
    db.query(`CALL sp_ListadoAnioFiscal()`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }

      if (result.length) {
        const data = result[0];
        return res.status(200).send({
          data,
        });
      } else {
        return res.status(409).send({
          error: "¡Sin Información!",
        });
      }
    });
  },

  // DETALLE POR ID
  getAnioFiscalDetail: (req, res) => {
    const AnioFiscalId = req.body.IdAnioFiscal;
    db.query(`CALL sp_DetalleAnioFiscal('${AnioFiscalId}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }
      if (result.length) {
        const data = result[0][0];
        if (data.error) {
          return res.status(409).send({
            result: data,
          });
        }
        return res.status(200).send({
          data,
        });
      } else {
        return res.status(409).send({
          error: "¡Sin Información!",
        });
      }
    });
  },

  //MODIFICA POR ID
  modifyAnioFiscal: (req, res) => {
    const AnioFiscalId = req.body.IdAnioFiscal;
    const NuevoAnioFiscal = req.body.NuevoAnioFiscal;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (AnioFiscalId == null || /^[\s]*$/.test(AnioFiscalId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoAnioFiscal == null || /^[\s]*$/.test(NuevoAnioFiscal)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Anio Fiscal",
      });
    } else {
      db.query(
        `CALL sp_ModificaAnioFiscal('${AnioFiscalId}','${NuevoAnioFiscal}','${IdUsuarioModificador}' ,'${Rol}')`,
        (err, result) => {
          if (err) {
            return res.status(500).send({
              error: "Error",
            });
          }
          if (result.length) {
            const data = result[0][0];
            if (data.error) {
              return res.status(409).send({
                result: data,
              });
            }
            return res.status(200).send({
              result: data,
            });
          } else {
            return res.status(409).send({
              error: "¡Sin Información!",
            });
          }
        }
      );
    }
  },

  //BORRADO LOGICO
  deleteAnioFiscal: (req, res) => {
    const IdAnioFiscal = req.body.IdAnioFiscal;
    const IdUsuarioModificador = req.body.IdUser;
    db.query(
      `CALL sp_BajaLogicaAnioFiscal('${IdAnioFiscal}', '${IdUsuarioModificador}')`,
      (err, result) => {
        if (err) {
          return res.status(500).send({
            error: "Error",
          });
        }
        if (result.length) {
          const data = result[0][0];
          if (data.error) {
            
            return res.status(409).send({
              result: data,
            });
            
          }
          return res.status(200).send({
            result: data,
          });
        } else {
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      }
    );
  },
};
