const db = require("../config/db.js");

module.exports = {
  //CREAR
  createFechaDeCaptura: (req, res) => {
    const Descripcion = req.body.Descripcion;
    const FechaCapturaInicio = req.body.FechaCapturaInicio;
    const FechaCapturaFinal = req.body.FechaCapturaFinal;
    const Modulo = req.body.Modulo;
    const IdUsuarioCreador = req.body.IdUsuarioCreador;

    

    if (Descripcion == null || /^[\s]*$/.test(Descripcion)) {
      return res.status(409).send({
        error: "Ingrese Descripcion",
      });
    } else if (FechaCapturaInicio == null || /^[\s]*$/.test(FechaCapturaInicio)) {

      return res.status(409).send({
        error: "Ingrese FechaCapturaInicio",
      });
    } else if (FechaCapturaFinal == null || /^[\s]*$/.test(FechaCapturaFinal)) {
      return res.status(409).send({
        error: "Ingrese FechaCapturaFinal",
      });
    } else if (Modulo == null || /^[\s]*$/.test(Modulo)) {
      return res.status(409).send({
        error: "Ingrese Modulo",
      });
    } else {
      db.query(
        `CALL sp_AgregarFechaDeCaptura('${Descripcion}', '${FechaCapturaInicio}', '${FechaCapturaFinal}','${Modulo}', '${IdUsuarioCreador}')`,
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
    const NuevoFechaCapturaInicio = req.body.NuevoFechaCapturaInicio;
    const NuevoFechaCapturaFinal = req.body.NuevoFechaCapturaFinal;
    const NuevoModulo = req.body.NuevoModulo;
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
    } else if (NuevoFechaCapturaInicio == null || /^[\s]*$/.test(NuevoFechaCapturaInicio)) {
        return res.status(409).send({
          error: "Ingrese Nueva Fecha De Captura Inicial",
        });
      } else if (NuevoFechaCapturaFinal == null || /^[\s]*$/.test(NuevoFechaCapturaFinal)) {
        return res.status(409).send({
          error: "Ingrese Nueva Fecha De Captura Final",
        });
      } else if (NuevoModulo == null || /^[\s]*$/.test(NuevoModulo)) {
        return res.status(409).send({
          error: "Ingrese Nuevo Modulo",
        });
      } else {
      db.query(
        `CALL sp_ModificaFechaDeCaptura('${FechaDeCapturaId}','${NuevoDescripcion}','${NuevoFechaCapturaInicio}','${NuevoFechaCapturaFinal}','${NuevoModulo}','${IdUsuarioModificador}')`,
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

  //Validación Fecha Captura
  getValidacionFechaCapt: (req, res) => {
    const Rol = req.body.Rol || req.query.Rol;
    const Modulo= req.body.Modulo || req.query.Modulo;
    db.query(
      `CALL sp_ValidaFechaCaptura('${Rol}','${Modulo}')`,
      (err, result) => {
        if (err) {
          return res.status(500).send({
            error: "Error",
          });
        }
        if (result.length) {
          const data = result[0][0];
          if (data && data.valida) {
            return res.status(200).send({
              data,
            });
          } else {
            return res.status(409).send({
              error: "¡Sin Información!",
            });
          }
        } else {
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      }
    );
  },
};
