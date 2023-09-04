
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createFrecuencia: (req, res) => {
    const Frecuencia = req.body.Frecuencia;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;
    if (Frecuencia == null || /^[\s]*$/.test(Frecuencia)) {
      return res.status(409).send({
        error: "Ingrese Frecuencia",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarFrecuencia('${Frecuencia}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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

  //LISTADO COMPLETO
  getFrecuenciaInfo: (req, res) => {
    db.query(`CALL sp_ListadoFrecuencias()`, (err, result) => {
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
  getFrecuenciaDetail: (req, res) => {
    const FrecuenciaId = req.body.IdFrecuencia;
    db.query(`CALL sp_DetalleFrecuencia('${FrecuenciaId}')`, (err, result) => {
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
  modifyFrecuencia: (req, res) => {
    const FrecuenciaId = req.body.IdFrecuencia;
    const NuevoFrecuencia = req.body.NuevoFrecuencia;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (FrecuenciaId == null || /^[\s]*$/.test(FrecuenciaId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoFrecuencia == null || /^[\s]*$/.test(NuevoFrecuencia)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Frecuencia",
      });
    } else {
      db.query(
        `CALL sp_ModificaFrecuencia('${FrecuenciaId}','${NuevoFrecuencia}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  deleteFrecuencia: (req, res) => {
    
    const IdFrecuencia = req.body.IdFrecuencia;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaFrecuencia('${IdFrecuencia}', '${IdUsuarioModificador}', '${Rol}')`,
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
