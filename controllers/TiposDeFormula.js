const db = require("../config/db.js");



module.exports = {
  //CREAR
  createTipoDeFormula: (req, res) => {
    const TipoDeFormula = req.body.TipoDeFormula;
    const IdUsuarioCreador = req.body.CreadoPor;
  
    if (TipoDeFormula == null || /^[\s]*$/.test(TipoDeFormula)) {
      return res.status(409).send({
        error: "Ingrese tipo de formula",
      });
    } else {
      db.query(`CALL sp_AgregarTipoDeFormula('${TipoDeFormula}', '${IdUsuarioCreador}')`, (err, result) => {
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
  getTiposDeFormulaInfo: (req, res) => {
    db.query(`CALL sp_ListadoTipoDeFormula()`, (err, result) => {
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
  getTipoDeFormulaDetail: (req, res) => {
    const idTipoDeFormula = req.body.idTipoDeFormula;
    db.query(`CALL sp_DetalleTipoDeFormula('${idTipoDeFormula}')`, (err, result) => {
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
  modifyTipoDeFormula: (req, res) => {
    const IdTipoDeFormula = req.body.IdTipoDeFormula;
    const NuevoTipoDeFormula = req.body.NuevoTipoDeFormula;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdTipoDeFormula == null || /^[\s]*$/.test(IdTipoDeFormula)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoTipoDeFormula == null || /^[\s]*$/.test(NuevoTipoDeFormula)) {
      return res.status(409).send({
        error: "Ingrese Nuevo tipo de formula",
      });
    } else {
      db.query(
        `CALL sp_ModificaTipoDeFormula('${IdTipoDeFormula}','${NuevoTipoDeFormula}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteTipoDeFormula: (req, res) => {
    
    const IdTipoDeFormula = req.body.IdTipoDeFormula;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaTipoDeFormula('${IdTipoDeFormula}', '${IdUsuarioModificador}', '${Rol}')`,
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
