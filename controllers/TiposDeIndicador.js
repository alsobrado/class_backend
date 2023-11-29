const db = require("../config/db.js");



module.exports = {
  //CREAR
  createTipoDeIndicador: (req, res) => {
    const TipoDeIndicador = req.body.TipoDeIndicador;
    const CreadoPor = req.body.CreadoPor;
    const Rol = req.body.Rol;
  
    if (TipoDeIndicador == null || /^[\s]*$/.test(TipoDeIndicador)) {
      return res.status(409).send({
        error: "Ingrese tipo de indicador",
      });
    } else {
      db.query(`CALL sp_AgregarTipoDeIndicador('${TipoDeIndicador}', '${CreadoPor}', '${Rol}')`, (err, result) => {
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
    const IdTipoDeIndicador = req.body.IdTipoDeIndicador;
    db.query(`CALL sp_DetalleTipoDeIndicador('${IdTipoDeIndicador}')`, (err, result) => {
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
    const ModificadoPor = req.body.ModificadoPor;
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
        `CALL sp_ModificaTipoDeIndicador('${IdTipoDeIndicador}','${NuevoTipoDeIndicador}','${ModificadoPor}','${Rol}')`,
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
    const ModificadoPor = req.body.ModificadoPor;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaTipoDeIndicador('${IdTipoDeIndicador}', '${ModificadoPor}', '${Rol}')`,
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
