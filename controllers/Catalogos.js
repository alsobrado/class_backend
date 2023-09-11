const express = require("express");
const db = require("../config/db.js");
const jwt = require("jsonwebtoken");



module.exports = {
  //CREAR 
  createCatalogos: (req, res) => {
    const Descripcion = req.body.Descripcion;
    const Tabla = req.body.Tabla;
    const IdUsuarioCreador = req.body.IdUsuarioCreador;
    const Rol= req.body.Rol;
    
    if (Tabla == null || /^[\s]*$/.test(Tabla)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }

    if (Descripcion == null || /^[\s]*$/.test(Descripcion)) {
      return res.status(409).send({
        error: "Ingrese Beneficiario",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarPorCatalogo('${Tabla}', '${Descripcion}','${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  //Eliminar
    deleteCatalogos: (req, res) => {
        const Id = req.body.Id;
        const Tabla = req.body.Tabla;
        const IdUsuarioModificador = req.body.IdUsuarioModificador;
        const Rol= req.body.Rol;

        db.query(
          `CALL sp_BajaLogicaPorCatalogos('${Id}', '${Tabla}','${IdUsuarioModificador}', '${Rol}')`,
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

      //MODIFICAR
  modifyCatalogos: (req, res) => {
    const Id = req.body.Id;
    const NuevoDescripcion = req.body.NuevoDescripcion;
    const Tabla = req.body.Tabla;
    const IdUsuarioModificador = req.body.IdUsuarioModificador;
    const Rol = req.body.Rol;


    if (Id == null || /^[\s]*$/.test(Id)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    if (Tabla == null || /^[\s]*$/.test(Tabla)) {
      return res.status(409).send({
        error: "Ingrese Tabla",
      });
    }
    
    if (NuevoDescripcion == null || /^[\s]*$/.test(NuevoDescripcion)) {
      return res.status(409).send({
        error: "Ingrese NuevaDescripcion",
      });
    } else {
      db.query(
        `CALL sp_ModificaPorCatalogo('${Id}','${NuevoDescripcion}','${Tabla}','${IdUsuarioModificador}','${Rol}')`,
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


};