const { now } = require("moment");
const db = require("../config/db.js");

module.exports = {
  
//LISTADO COMPLETO
getListaPAE: (req, res) => {
     const Anio =req.query.Anio;
     
      db.query(`CALL sp_ListadoPAE('${Anio}')`, (err, result) => {

        if (err) {
          return res.status(500).send({
            error: err,
          });
        }
  
        if (result.length ) {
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

  createPae: (req, res) => {
    const Nombre = req.body.Nombre;
    const CreadoPor = req.body.CreadoPor;
    const Tipo = req.body.Tipo;
    const Ruta = req.body.Ruta;
    const PerteneceA = req.body.PerteneceA;
    const FechaPublicacion = req.body.FechaPublicacion;

      db.query(`CALL sp_AgregarPAE('${Nombre}', '${Tipo}', '${Ruta}', '${PerteneceA}', '${CreadoPor}','${FechaPublicacion}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err,
          });
        }
        if (result.length) {
          const data = result[0][0];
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


deletePAE: (req, res) => {

  const Id = req.body.Id;
  const ModificadoPor = req.body.ModificadoPor;

  db.query(
    `CALL sp_BajaLogicaPae('${Id}', '${ModificadoPor}')`,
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



  modifyPAE: (req, res) => {
    const CampoModificar = req.body.CampoModificar || req.query.CampoModificar;
    const Campo = req.body.Campo || req.query.Campo;
    const IdPAE = req.body.IdPAE || req.query.IdPAE;

    
    console.log("backpae",CampoModificar);
    if (Campo == null || /^[\s]*$/.test(Campo)) {
        return res.status(409).send({
          error: "Ingrese Campo a modificar",
        });
      } else {
      db.query(
        `CALL sp_ModificaPAE('${CampoModificar}','${Campo}','${IdPAE}')`,
        (err, result) => {
          if (err) {
            return res.status(500).send({
              error: err,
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

}