const express = require("express");
const db = require("../config/db.js");
const jwt = require("jsonwebtoken");



module.exports = {
  //CREAR 
  createCatalogos: (req, res) => {
    const Descripcion = req.body.Descripcion;
    const Tabla = req.body.Tabla;
    const CreadoPor = req.body.CreadoPor;
    const Rol= req.body.Rol;
    const Idb= req.body.Idb;
    const Tipob= req.body.Tipob;
    const Tipo= req.body.Tipo;
    
    console.log(Descripcion)
    console.log(CreadoPor)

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
      console.log(Idb);
      db.query(`CALL sp_AgregarPorCatalogo('${Tabla}', '${Descripcion}','${CreadoPor}', '${Rol}', '${Idb}', '${Tipob}', '${Tipo}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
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
        const ModificadoPor = req.body.ModificadoPor;
        const Rol= req.body.Rol;
        
        db.query(
          `CALL sp_BajaLogicaPorCatalogos('${Id}', '${Tabla}','${ModificadoPor}', '${Rol}')`,
          (err, result) => {
            if (err) {
              return res.status(500).send({
                error: err.sqlMessage,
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
    

                
    const {Id,  NuevaDescripcion, Tabla, ModificadoPor,  Rol } = req.body;
    
    
    let contError = 0;
    let error = "Ingrese:";
    if (!Id || (/^[\s]*$/.test(Id))) {
      error += " Id,";
      contError++;
    }

    if (!NuevaDescripcion || (/^[\s]*$/.test(NuevaDescripcion))) {
      error += " NuevaDescripcion,";
      contError++;
    }

    if (!Tabla || (/^[\s]*$/.test(Tabla))) {
      error += " Tabla,";
      contError++;
    }

    if (!ModificadoPor || (/^[\s]*$/.test(ModificadoPor))) {
      error += " ModificadoPor,";
      contError++;
    }

    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }
    
      db.query(
        `CALL sp_ModificaPorCatalogo('${Id}','${NuevaDescripcion}','${Tabla}','${ModificadoPor}','${Rol}')`,
        (err, result) => {
          if (err) {
            return res.status(500).send({
              error: err.sqlMessage,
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
              //error: err.sqlMessage,
            });
          }
        }
      );
    
  },


};