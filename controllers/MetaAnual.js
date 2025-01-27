const db = require("../config/db.js");
const {sendEmail} = require("../controllers/mail/sendMail.js");
const {createCorreo} = require("../controllers/Correos.js");

module.exports = {
  //CREAR
  //Pendiente agregar validacion
  createMetaAnual: (req, res) => {

    const { IdMir, Estado,  MetaAnual, CreadoPor, Id, Rol, IdEntidad  } = req.body;
   
    
    let contError = 0;
    let error = "Ingrese:";
    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
      contError++;
    }
    
    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }
    
    // if (!MetaAnual || (/^[\s]*$/.test(MetaAnual))) {
    //   error += " MetaAnual,";
    //   contError++;
    // }

    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    // if (!Id || (/^[\s]*$/.test(Id))) {
    //   error += " Id,";
    //   contError++;
    // }
    
    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }

    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }

   


    db.query(
      `CALL sp_AgregarMetaAnual('${MetaAnual}', '${CreadoPor}', '${IdMir}', '${Estado}', '${Id}', '${Rol}', '${IdEntidad}')`,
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
            data,
          });
        } else {
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      }
    );
  },

  createGenericMA: (req, res) => {

  
    const { IdMir, Estado,  MetaAnual, CreadoPor, Id, Rol, IdEntidad  } = req.body;

   
    let contError = 0;
    let error = "Ingrese:";

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
      contError++;
    }

    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }
    
    // if (!MetaAnual || (/^[\s]*$/.test(MetaAnual))) {
    //   error += " MetaAnual,";
    //   contError++;
    // }

    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    // if (!Id || (/^[\s]*$/.test(Id))) {
    //   error += " Id,";
    //   contError++;
    // }
    
    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }

    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }

    const nombreProcedimiento = `spx_AgregarMa_${Rol}`;

    
    if (Estado == null || /^[\s]*$/.test(Estado)) {
      return res.status(409).send({
        error: "Ingrese Estado",
      });
    }

    if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL ${nombreProcedimiento}('${MetaAnual}', '${CreadoPor}', '${IdMir}', '${Estado}', '${Id}', '${Rol}', '${IdEntidad}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err,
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
            console.log("Estado:" + Estado);
          if(Estado=="En Captura")
          d = {
            to: "jasobrado@cecapmex.com",
            subject: "¡Meta Anual llenada con éxito!",
            nombre: Nombre,
            mensaje: "Tu Meta Anual ha sido llenada con éxito, a continuación debe de ser validada por un usuario validador.",
            puesto: Puesto,
          };else
          if(Estado=="En Autorización")
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡Meta Anual validada con éxito!",
              nombre: Nombre,
              mensaje: "Tu Meta Anual ha sido validada con éxito, a continuación debe de ser autorizada por un usuario autorizador.",
              puesto: Puesto,
            };else
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡Meta Anual autorizada con éxito!",
              nombre: Nombre,
              mensaje: "Tu Meta Anual ha sido autorizada con éxito, igualmente, se ha creado una Ficha Técnica a partir de la misma.",
              puesto: Puesto,
            } 
          sendEmail(d);
          createCorreo(d);
        });
          const data = result[0][0];
          // if (data.error) {
          //   return res.status(409).send({
          //     result: data,
          //   });
          // }

          return res.status(200).send({
            data,
          });
        } else {
          return res.status(409).send({
            error: result,
          });
        }
      });
    }
  },
  //LISTADO COMPLETO
  getListaMetaAnual: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    const IdEntidad = req.query.IdEntidad;
    const Rol = req.query.Rol;
    const Estado = req.query.Estado
    db.query(
      `CALL sp_ListadoMetaAnual('${IdUsuario}', '${IdEntidad}' , '${Rol}' , '${Estado}')`,
      (err, result) => {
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
      }
    );
  },

  getMetaAnualDetail: (req, res) => {
    const idMA = req.body.IdMetaAnual;

    if (idMA == null || /^[\s]*$/.test(idMA)) {
      return res.status(409).send({
        error: "Ingrese  Id MA",
      });
    } else {
      db.query(`CALL sp_DetalleMetaAnual('${idMA}')`, (err, result) => {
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

  //BORRADO LOGICO
  deleteMetaAnual: (req, res) => {
    const Id = req.body.IdMA;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaMetaAnual('${Id}', '${IdUsuarioModificador}', '${Rol}')`,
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
