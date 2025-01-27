const { now } = require("moment");
const db = require("../config/db.js");
const {sendEmail} = require("../controllers/mail/sendMail.js");
const {createCorreo} = require("../controllers/Correos.js");

module.exports = {

  //Crea Raffi
  createRaffi: (req, res) => {
    const Raffi = req.body.Raffi;
    const CreadoPor = req.body.CreadoPor;
    //const IdMir = req.body.IdMir;
    const IdMa = req.body.IdMa;
    const Id = req.body.Id;
    const Estado = req.body.Estado;
    const Rol = req.body.Rol;
    const IdEntidad = req.body.IdEntidad;

    db.query(`CALL spX_AgregarRAFFI2('${Raffi}', '${CreadoPor}',  '${IdMa}', '${Estado}', '${Id}', '${Rol}', '${IdEntidad}')`, (err, result) => {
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
    const IdEntidad = req.query.IdEntidad;
    const Rol = req.query.Rol;
    const Estado = req.query.Estado

    db.query(`CALL sp_ListadoRAFFI('${IdUsuario}','${IdEntidad}', '${Rol}', '${Estado}')`, (err, result) => {

      if (err) {
        return res.status(500).send({
          error: err,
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

  createGenericRF: (req, res) => {
  
    const {Raffi,  CreadoPor,  IdMa, Id, Estado, Rol, IdEntidad } = req.body;
 
  
    let contError = 0;
    let error = "Ingrese:";
    
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }


    if (!IdMa || (/^[\s]*$/.test(IdMa))) {
      error += " IdMa,";
      contError++;
    }

    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }

    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    const nombreProcedimiento = `spx_AgregarRF_${Rol}`;

      db.query(`CALL ${nombreProcedimiento}('${Raffi}', '${CreadoPor}', '${IdMa}', '${Estado}', '${Id}', '${Rol}', '${IdEntidad}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
          });
        }
        if (result.length) {
          db.query(
            `SELECT CONCAT(Nombre," ",ApellidoPaterno," ",ApellidoMaterno) as nombre, CorreoElectronico FROM TiCentral.Usuarios
            WHERE Id = '${CreadoPor}'`,
            (error, result) => {
              if (error) {
                return res.status(500).send({
                  error: "Error Consulta",
                });
              }
              Nombre = result[0]?.nombre;
              correo = result[0]?.CorreoElectronico;
              Puesto = result[0]?.Puesto;
            
          if(Estado=="En Revisión")
          d = {
            to: "jasobrado@cecapmex.com",
            subject: "¡RAFFI llenada con éxito!",
            nombre: Nombre,
            mensaje: "Tu RAFFI ha sido llenada con éxito, a continuación debe de ser validada por un usuario validador.",
            puesto:Puesto,
          };else
          if(Estado=="En Autorización")
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡RAFFI validada con éxito!",
              nombre: Nombre,
              mensaje: "Tu RAFFI ha sido validada con éxito, a continuación debe de ser autorizada por un usuario autorizador.",
              puesto:Puesto,
            };else
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡RAFFI autorizada con éxito!",
              nombre: Nombre,
              mensaje: "Tu RAFFI ha sido autorizada con éxito.",
              puesto:Puesto,
            } 
          sendEmail(d);
          createCorreo(d);
        });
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

}