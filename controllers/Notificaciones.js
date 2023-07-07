
const db = require("../config/db.js");



module.exports = {
  //CREAR
  crearNotificacion: (req, res) => {
    const IdUsuarioDestino = req.body.IdUsuarioDestino;
    const Titulo = req.body.Titulo;
    const Mensaje = req.body.Mensaje;
    const IdUsuarioCreador = req.body.IdUsuarioCreador;
    const IdDocumento = req.body.IdDocumento

    if (Titulo == null || /^[\s]*$/.test(Titulo)) {
      return res.status(409).send({
        error: "Ingrese Titulo",
      });
    } else if(Mensaje == null || /^[\s]*$/.test(Mensaje)){
        return res.status(409).send({
            error: "Ingrese Mensaje",
          }); 
    } else {
      db.query(`CALL sp_AgregaNotificacion('${IdUsuarioDestino}', '${Titulo}', '${Mensaje}', '${IdUsuarioCreador}', '${IdDocumento}')`, (err, result) => {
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

  // DETALLE POR ID
  getNotificaciones: (req, res) => {
    const IdUsuarioDestino = req.body.IdUsuarioDestino;
    db.query(`CALL sp_ListadoNotificaciones('${IdUsuarioDestino}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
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
  },

    // DETALLE NOTIF ENVIADAS
    getNotificacionesEnviadas: (req, res) => {
      const IdUsuario = req.body.IdUsuario;
      db.query(`CALL sp_ListadoNotificacionesEnviadas('${IdUsuario}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: "Error",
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
};
