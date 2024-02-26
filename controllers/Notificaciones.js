
const db = require("../config/db.js");



module.exports = {
  //CREAR
  solicitarNotificacion: (req, res) => {
    const IdUsuarioDestino = req.body.IdUsuarioDestino;
    const Titulo = req.body.Titulo;
    const Mensaje = req.body.Mensaje;
    const CreadoPor = req.body.CreadoPor;
    const IdDocumento = req.body.IdDocumento

    console.log("IdDocumento: ", IdDocumento);

    if (Titulo == null || /^[\s]*$/.test(Titulo)) {
      return res.status(409).send({
        error: "Ingrese Titulo",
      });
    } else if (Mensaje == null || /^[\s]*$/.test(Mensaje)) {
      return res.status(409).send({
        error: "Ingrese Mensaje",
      });
    } else {
      db.query(`CALL sp_SolicitarNotificacion('${IdUsuarioDestino}', '${Titulo}', '${Mensaje}', '${CreadoPor}', '${IdDocumento}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlState,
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
    }
  },

  // DETALLE POR ID
  getNotificaciones: (req, res) => {
    const IdUsuarioDestino = req.body.IdUsuarioDestino;
    db.query(`CALL sp_ListadoNotificaciones('${IdUsuarioDestino}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlState,
        });
      }
      if (result.length) {
        const data = result[0];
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
          err
        });
      }
    });
  },

  // DETALLE NOTIF ENVIADAS
  getNotificacionesEnviadas: (req, res) => {
    const IdUsuario = req.body.IdUsuario;
    db.query(`CALL sp_ListadoNotificacionesEnviadas('${IdUsuario}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err,
        });
      }
      if (result.length) {
        const data = result[0];
        if (data.error) {
          return res.status(409).send({
            result: data,
          });
        }
        return res.status(200).send({
          data,
        });
      } else {
        return res.status(200).send({
          data,
        });
      }
    });
  },

  //BORRADO LOGICO
  borraNotificacion: (req, res) => {

    const IdNotificacion = req.body.IdNotificacion;

    db.query(
      `CALL sp_BajaNotificacion('${IdNotificacion}')`,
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

  //////////////////////// APIS nuevas ////////////////////////

  getTodosLosUsuarios: (req, res) => {
    const Rol = req.body.Rol;
    const IdEntidad = req.body.IdEntidad;
    const IdApp = req.body.IdApp;


    if (IdEntidad == null || /^[\s]*$/.test(IdEntidad)) {
      return res.status(409).send({
        error: "Ingrese IdEntidad",
      });
    } else if (IdApp == null || /^[\s]*$/.test(IdApp)) {
      return res.status(409).send({
        error: "Ingrese IdApp",
      });
    } else {
      db.query(`CALL spx_ObtenerUsuariosRol('${Rol}', '${IdEntidad}', '${IdApp}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlState,
          });
        }
        if (result.length) {
          const data = result[0];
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

  createNotification: (req, res) => {
    const Titulo = req.body.Titulo;
    const Mensaje = req.body.Mensaje;
    const IdDocumento = req.body.IdDocumento;
    const Rol = req.body.Rol;
    const IdEntidad = req.body.IdEntidad;
    const IdApp = req.body.IdApp;
    const CreadoPor = req.body.CreadoPor;

    if (Titulo == null || /^[\s]*$/.test(Titulo)) {
      return res.status(409).send({
        error: "Ingrese Titulo",
      });
    } else if (Mensaje == null || /^[\s]*$/.test(Mensaje)) {
      return res.status(409).send({
        error: "Ingrese Mensaje",
      });
    } else {
      // Utilizar map para generar un array de promesas
      const promises = Rol.map((role) => {
        return new Promise((resolve, reject) => {
          db.query(
            `CALL spx_CrearNotificacion('${Titulo}', '${Mensaje}', '${IdDocumento}', '${role}', '${IdEntidad}', '${IdApp}', '${CreadoPor}')`,
            (err, result) => {
              if (err) {
                reject(err.sqlState);
              }
              if (result.length) {
                resolve(result[0][0]);
              } else {
                reject("¡Sin Información!");
              }
            }
          );
        });
      });

      // Ejecutar todas las promesas
      Promise.all(promises)
        .then((data) => {
          return res.status(200).send({ data });
        })
        .catch((error) => {
          return res.status(500).send({ error });
        });
    }
  },

  // DETALLE POR ID


  verNotificaciones: (req, res) => {

    const { IdNoti, IdUsuario } = req.body;

    let contError = 0;
    let error = "Ingrese:";

    if (!IdNoti || (/^[\s]*$/.test(IdNoti))) {
      error += " IdNoti,";
      contError++;
    }

    if (!IdUsuario || (/^[\s]*$/.test(IdUsuario))) {
      error += " IdUsuario,";
      contError++;
    }

    console.log("IdNoti: ",IdNoti, "IdUsuario: ", IdUsuario );
    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }
    db.query(`CALL spx_seeNoti(?,?)`, [IdNoti, IdUsuario,], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err,
        });

      }
      let data = []
      if (result.length) {
        data = result[0]
      }
      return res.status(200).send({
        data
      });

    });
  },

};
