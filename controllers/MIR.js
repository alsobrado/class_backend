const { now } = require("moment");
const db = require("../config/db.js");
const {sendEmail} = require("../controllers/mail/sendMail.js");
const {createCorreo} = require("../controllers/Correos.js");
module.exports = {

  //CREAR 2
  createMIR: (req, res) => {

    const MIR = req.body.MIR;
    const Estado = req.body.Estado;
    const CreadoPor = req.body.CreadoPor;
    const Anio = req.body.AnioFiscal;
    const IdEntidad = req.body.IdEntidad;
    const Programa = req.body.Programa;
    const Tematica = req.body.Tematica;
    const Eje = req.body.Eje;
    const IdMir = req.body.IdMir;
    const Rol = req.body.Rol;

    
    if (Estado == null || /^[\s]*$/.test(Estado)) {
      return res.status(409).send({
        error: "Ingrese Estado",
      });
    }

    if (MIR == null || /^[\s]*$/.test(MIR)) {
      return res.status(409).send({
        error: "Ingrese MIR",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      console.log("envio correo");
      d = {
        to: "jasobrado@cecapmex.com",
        subject: "¡Bienvenido!",
        nombre: "Alberto",
        mensaje:
          "tu usuario para ingresar a nuestros sitemas ha sido creado exitosamente.",
        
      };
      sendEmail(d);
      db.query(`CALL sp_AgregarMIR('${MIR}', '${Estado}', '${CreadoPor}', '${Anio}', '${IdEntidad}', '${Programa}', '${Eje}', '${Tematica}', '${IdMir}', '${Rol}')`, (err, result) => {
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

  createGenericMIR: (req, res) => {

    const MIR = req.body.MIR;
    const Estado = req.body.Estado;
    const CreadoPor = req.body.CreadoPor;
    const Anio = req.body.AnioFiscal;
    const IdEntidad = req.body.IdEntidad;
    const Programa = req.body.Programa;
    const Tematica = req.body.Tematica;
    const Eje = req.body.Eje;
    const IdMir = req.body.IdMir;
    const Rol = req.body.Rol;

    const nombreProcedimiento = `spx_AgregarMIR_${Rol}`;
    
    if (Estado == null || /^[\s]*$/.test(Estado)) {
      return res.status(409).send({
        error: "Ingrese Estado",
      });
    }

    if (MIR == null || /^[\s]*$/.test(MIR)) {
      return res.status(409).send({
        error: "Ingrese MIR",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL ${nombreProcedimiento}('${MIR}', '${Estado}', '${CreadoPor}', '${Anio}', '${IdEntidad}', '${Programa}', '${Eje}', '${Tematica}', '${IdMir}', '${Rol}')`, (err, result) => {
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
            
          if(Estado=="En Revisión")
          d = {
            to: "jasobrado@cecapmex.com",
            subject: "¡MIR creada con éxito!",
            nombre: Nombre,
            mensaje: "Tu MIR ha sido creada con éxito, a continuación debe de ser validada por un usuario validador.",
            puesto: Puesto,
          };else
          if(Estado=="En Autorización")
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡MIR validada con éxito!",
              nombre: Nombre,
              mensaje: "Tu MIR ha sido validada con éxito, a continuación debe de ser autorizada por un usuario autorizador.",
              puesto: Puesto,
            };else
            d = {
              to: "jasobrado@cecapmex.com",
              subject: "¡MIR autorizada con éxito!",
              nombre: Nombre,
              mensaje: "Tu MIR ha sido autorizada con éxito, igualmente, se ha creado una Meta Anual a partir de la misma.",
              puesto: Puesto,
            } 
          sendEmail(d);
          createCorreo(d);
        });
          const data = result[0][0];
          console.log("data: ",data);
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
            error: result,
          });
        }
      });
    }
  },

  //LISTADO COMPLETO
  getMIRInfo: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    const IdEntidad = req.query.IdEntidad;
    const Rol = req.query.Rol;
    const Estado = req.query.Estado
  
   
  
    db.query(`CALL sp_ListadoMIRs('${IdUsuario}', '${IdEntidad}', '${Rol}', '${Estado}')`, (err, result) => {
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


  // LISTADO ID
  getMIRId: (req, res) => {
    const Col = req.query.Col;
    const Descripcion = req.query.Descripcion;
    db.query(`CALL sp_IdPorColumna('${Col}','${Descripcion}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }
      if (result.length) {
        const data = result[0];
        if (data.error || null || data == undefined) {
          return res.status(409).send({
            result: 'Sin coincidencias',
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


  //BORRADO LOGICO
  deleteMir: (req, res) => {

    const Id = req.body.Id;
    const ModificadoPor = req.body.ModificadoPor;

    db.query(
      `CALL sp_BajaLogicaMir('${Id}', '${ModificadoPor}')`,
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


  //CREAR COMENTARIO
  createCommentMIR: (req, res) => {

    const IdMir = req.body.IdMir;
    const Coment = req.body.Coment;
    const CreadoPor = req.body.CreadoPor;
    const MIR_MA = req.body.MIR_MA;

    if (IdMir == null || /^[\s]*$/.test(IdMir)) {
      return res.status(409).send({
        error: "Ingrese IdMir",
      });
    } else {
      db.query(`CALL sp_AgregarComentarioMir('${IdMir}', '${Coment}', '${CreadoPor}', '${MIR_MA}')`, (err, result) => {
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

  // LISTADO COMENTARIOS ID
  getComentMir: (req, res) => {
    const IdMir = req.query.IdMir;
    db.query(`CALL sp_ComentariosMirPorId('${IdMir}')`, (err, result) => {

      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }
      if (result.length) {
        const data = result[0];
        if (data.error || null || data == undefined) {
          return res.status(409).send({
            result: 'Sin coincidencias',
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
  getRelatedModules: (req, res) => {
    const IdMir = req.query.IdMir;

    db.query(`CALL sp_ValidaMAFTdeMir('${IdMir}')`, (err, result) => {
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

  // LISTADO COMENTARIOS ID
  getMAyMTPorIdMIR: (req, res) => {
    const IdMir = req.query.IdMIR;
    db.query(`CALL spx_ObtenerMAyFt(?)`, [IdMir], (err, result) => {

      if (err) {
        return res.status(500).send({
          error: err,
        });
      }
      if (result.length) {
        const data = result[0];
        if (data.error || null || data == undefined) {
          return res.status(409).send({
            result: 'Sin coincidencias',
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

  updateInfo: (req, res) => {
    const { MIR, MA, FT, CreadoPor, IdMir, IdMa, IdFT, Rol, Estado, IdRF, RF } = req.body;
    
    let contError = 0;
    let error = "Ingrese:";
    
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    if (!MIR || (/^[\s]*$/.test(MIR))) {
      error += " MIR,";
      contError++;
    }

    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }

    // if (!MA || (/^[\s]*$/.test(MA))) {
    //   error += " MA,";
    //   contError++;
    // }

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
      contError++;
    }

    if (!IdMa || (/^[\s]*$/.test(IdMa))) {
      error += " IdMa,";
      contError++;
    }

    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    db.query(`CALL spx_ActualizarJSONMIRMAFT(?,?,?,?,?,?,?,?,?,?,?)`, [IdMir, IdMa, IdFT, MIR, MA, FT, Rol, CreadoPor, Estado, IdRF, RF], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Documentos modificados exitosamente.",
      });

    });

  }



};


