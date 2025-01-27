const db = require("../config/db.js");
const {sendEmail} = require("../controllers/mail/sendMail.js");
const {createCorreo} = require("../controllers/Correos.js");

module.exports = {

//Crea Ficha Tecnica
  createFichaTecnica: (req, res) => {
  
    //const IdEntidad = req.body.IdEntidad;

    const {FichaTecnica,  CreadoPor, IdMir, IdMa, Id, Estado, Rol, IdEntidad } = req.body;
  
    let contError = 0;
    let error = "Ingrese:";
    
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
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

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }



      db.query(`CALL sp_AgregarFichaTecnica('${FichaTecnica}', '${CreadoPor}', '${IdMir}', '${IdMa}', '${Id}', '${Estado}', '${Rol}', '${IdEntidad}')`, (err, result) => {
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


  createGenericFT: (req, res) => {
  
    //const IdEntidad = req.body.IdEntidad;

    const {FichaTecnica,  CreadoPor, IdMir, IdMa, Id, Estado, Rol, IdEntidad } = req.body;
  
    let contError = 0;
    let error = "Ingrese:";
    
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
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

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }

    const nombreProcedimiento = `spx_AgregarFT_${Rol}`;

      db.query(`CALL ${nombreProcedimiento}('${FichaTecnica}', '${CreadoPor}', '${IdMir}', '${IdMa}', '${Id}', '${Estado}', '${Rol}', '${IdEntidad}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
          });
        }
        if (result.length) {
          db.query(
            `SELECT CONCAT(Nombre," ",ApellidoPaterno," ",ApellidoMaterno) as nombre, CorreoElectronico, Puesto FROM TiCentral.Usuarios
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
            subject: "¡Ficha Técnica llenada con éxito!",
            nombre: Nombre,
            mensaje: "Tu Ficha Técnica ha sido llenada con éxito, a continuación debe de ser validada por un usuario validador.",
            puesto: Puesto,
          };else
          if(Estado=="En Autorización")
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡Ficha Técnica validada con éxito!",
              nombre: Nombre,
              mensaje: "Tu Ficha Técnica ha sido validada con éxito, a continuación debe de ser autorizada por un usuario autorizador.",
              puesto: Puesto,
            };else
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡Ficha Técnica autorizada con éxito!",
              nombre: Nombre,
              mensaje: "Tu Ficha Técnica ha sido autorizada con éxito, igualmente, se ha creado una RAFFI a partir de la misma.",
              puesto: Puesto,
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

//detalle ficha tecnica
  getFichaTecnicaDetail: (req, res) => {
    const idFichaTecnica = req.body.IdFichaTecnica;
    db.query(`CALL sp_DetalleFichaTecnica('${idFichaTecnica}')`, (err, result) => {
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
getListaFichaTecnica: (req, res) => {
      const IdUsuario = req.query.IdUsuario;
      const IdEntidad = req.query.IdEntidad;
      const Rol = req.query.Rol;
      const Estado = req.query.Estado

      db.query(`CALL sp_ListadoFichaTecnica('${IdUsuario}', '${IdEntidad}' , '${Rol}', '${Estado}')`, (err, result) => {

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
  }
}