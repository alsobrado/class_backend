const db = require("../config/db.js");

module.exports = {
  //CREAR
  createFechaDeCaptura: (req, res) => {
    const Descripcion = req.body.Descripcion;
    const FechaDeCaptura = req.body.FechaDeCaptura;
    const IdUsuarioCreador = req.body.CreadoPor;

    if (Descripcion == null || /^[\s]*$/.test(Descripcion)) {
      return res.status(409).send({
        error: "Ingrese Descripcion",
      });
    } else if (FechaDeCaptura == null || /^[\s]*$/.test(FechaDeCaptura)) {
      return res.status(409).send({
        error: "Ingrese FechaDeCaptura",
      });
    } else {
      db.query(
        `CALL sp_AgregarFechaDeCaptura('${Descripcion}', '${FechaDeCaptura}', '${IdUsuarioCreador}')`,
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
              data,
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

  //LISTADO COMPLETO
  getFechaDeCapturaInfo: (req, res) => {
    db.query(`CALL sp_ListadoFechaDeCaptura()`, (err, result) => {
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
  getFechaDeCapturaDetail: (req, res) => {
    const FechaDeCapturaId = req.body.IdFechaDeCaptura;
    db.query(
      `CALL sp_DetalleFechaDeCaptura('${FechaDeCapturaId}')`,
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

  //MODIFICA POR ID
  modifyFechaDeCaptura: (req, res) => {
    const NuevoDescripcion = req.body.NuevoDescripcion;
    const FechaDeCapturaId = req.body.IdFechaDeCaptura;
    const NuevoFechaDeCaptura = req.body.NuevoFechaDeCaptura;
    const IdUsuarioModificador = req.body.ModificadoPor;

    if (FechaDeCapturaId == null || /^[\s]*$/.test(FechaDeCapturaId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }

    if (NuevoDescripcion == null || /^[\s]*$/.test(NuevoDescripcion)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Descripcion",
      });
    } else if (NuevoFechaDeCaptura == null || /^[\s]*$/.test(NuevoFechaDeCaptura)) {
        return res.status(409).send({
          error: "Ingrese Nuevo Fecha De Captura",
        });
      } else {
      db.query(
        `CALL sp_ModificaFechaDeCaptura('${FechaDeCapturaId}','${NuevoDescripcion}','${NuevoFechaDeCaptura}','${IdUsuarioModificador}')`,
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
    }
  },

  //BORRADO LOGICO
  deleteFechaDeCaptura: (req, res) => {
    const IdFechaDeCaptura = req.body.IdFechaDeCaptura;
    const IdUsuarioModificador = req.body.IdUser;

    db.query(
      `CALL sp_BajaLogicaFechaDeCaptura('${IdFechaDeCaptura}', '${IdUsuarioModificador}')`,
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
