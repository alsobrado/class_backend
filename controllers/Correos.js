const db = require("../config/db.js");



module.exports = {
  //CREAR
  createCorreo: (mailData) => {
  
    //const IdEntidad = req.body.IdEntidad;

    // const {Remitente, Destinatario, Titulo, Mensaje, Informacion } = req.body;
  
    
      db.query(`CALL sp_AgregarCorreo('${mailData.nombre}', '${mailData.subject}', '${mailData.mensaje}', '${mailData.puesto}', 'class_db')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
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


  

  //LISTADO COMPLETO
  getCorreos: (req, res) => {
    db.query(`CALL sp_ListadoCorreos()`, (err, result) => {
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
  getCorreoDetail: (req, res) => {
    const IdCorreo = req.query.IdCorreo;
    db.query(`CALL sp_DetalleCorreo('${IdCorreo}')`, (err, result) => {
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
 

  //BORRADO LOGICO
 
};
