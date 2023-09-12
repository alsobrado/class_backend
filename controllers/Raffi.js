const { now } = require("moment");
const db = require("../config/db.js");

module.exports = {

//Crea Raffi
createRaffi: (req, res) => {
        const Raffi = req.body.Raffi;
        const CreadoPor = req.body.CreadoPor;
        const IdMir = req.body.IdMir;
        const IdMa = req.body.IdMa;
        const Id = req.body.Id;
        const Estado = req.body.Estado;
        const Rol= req.body.Rol;
    
          db.query(`CALL sp_AgregarRAFFI('${Raffi}', '${CreadoPor}', '${IdMir}', '${IdMa}', '${Id}', '${Estado}', '${Rol}')`, (err, result) => {
            if (err) {
              return res.status(500).send({
                error: "Error",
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

modifyRaffi: (req, res) => {
  
  const Id = req.body.Id;
  const Raffi = req.body.Raffi;
  const ModificadoPor = req.body.ModificadoPor;
  const Rol = req.body.Rol;


    db.query(`CALL sp_ModificaRAFFI('${Id}','${Raffi}', '${ModificadoPor}', '${Rol}' )`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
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

//detalle ficha tecnica
getRaffiDetail: (req, res) => {
    const IdRF = req.body.IdRF;
    db.query(`CALL sp_DetalleRAFFI('${IdRF}')`, (err, result) => {
      if (err) {
        console.log(err);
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
     
//LISTADO COMPLETO
getListaRaffi: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
      
     const Rol =req.query.Rol
     
      db.query(`CALL sp_ListadoRAFFI('${IdUsuario}', '${Rol}')`, (err, result) => {

        if (err) {
          return res.status(500).send({
            error: err,
          });
        }
  
        if (result.length ) {
          const data = result[0];
         // console.log(data);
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

}