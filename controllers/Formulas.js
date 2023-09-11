
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createFormula: (req, res) => {
    const Formula = req.body.Formula;
    const IdUsuarioCreador = req.body.IdUsuarioCreador;
    const Rol= req.body.Rol;
    if (Formula == null || /^[\s]*$/.test(Formula)) {
      return res.status(409).send({
        error: "Ingrese Formula",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarFormula('${Formula}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getFormulaInfo: (req, res) => {
    db.query(`CALL sp_ListadoFormulas()`, (err, result) => {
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
  getFormulaDetail: (req, res) => {
    const IdFormula = req.body.IdFormula;
    db.query(`CALL sp_DetalleFormula('${IdFormula}')`, (err, result) => {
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
  modifyFormula: (req, res) => {
    const IdFormula = req.body.IdFormula;
    const NuevoFormula = req.body.NuevoFormula;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdFormula == null || /^[\s]*$/.test(IdFormula)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoFormula == null || /^[\s]*$/.test(NuevoFormula)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Formula",
      });
    } else {
      db.query(
        `CALL sp_ModificaFormulas('${IdFormula}','${NuevoFormula}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  deleteFormula: (req, res) => {
    
    const IdFormula = req.body.IdFormula;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaFormula('${IdFormula}', '${IdUsuarioModificador}', '${Rol}')`,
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
