const db = require("../config/db.js");



module.exports = {
  //CREAR
  createTipoDeIndicador: (req, res) => {
    const TipoDeIndicador = req.body.TipoDeIndicador;
    const IdUsuarioCreador = req.body.CreadoPor;
  
    if (TipoDeIndicador == null || /^[\s]*$/.test(TipoDeIndicador)) {
      return res.status(409).send({
        error: "Ingrese tipo de indicador",
      });
    } else {
      db.query(`CALL sp_AgregarTipoDeIndicador('${TipoDeIndicador}', '${IdUsuarioCreador}')`, (err, result) => {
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
  getTiposDeIndicadorInfo: (req, res) => {
    db.query(`CALL sp_ListadoTipoDeIndicador()`, (err, result) => {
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
  getTipoDeIndicadorDetail: (req, res) => {
    const idTipoDeIndicador = req.body.idTipoDeIndicador;
    db.query(`CALL sp_DetalleTipoDeIndicador('${idTipoDeIndicador}')`, (err, result) => {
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
  modifyTipoDeIndicador: (req, res) => {
    const IdTipoDeIndicador = req.body.IdTipoDeIndicador;
    const NuevoTipoDeIndicador = req.body.NuevoTipoDeIndicador;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdTipoDeIndicador == null || /^[\s]*$/.test(IdTipoDeIndicador)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoTipoDeIndicador == null || /^[\s]*$/.test(NuevoTipoDeIndicador)) {
      return res.status(409).send({
        error: "Ingrese nuevo tipo de indicador",
      });
    } else {
      db.query(
        `CALL sp_ModificaTipoDeIndicador('${IdTipoDeIndicador}','${NuevoTipoDeIndicador}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteTipoDeIndicador: (req, res) => {
    
    const IdTipoDeIndicador = req.body.IdTipoDeIndicador;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaTipoDeIndicador('${IdTipoDeIndicador}', '${IdUsuarioModificador}', '${Rol}')`,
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
