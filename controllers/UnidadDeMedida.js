
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createUnidadDeMedida: (req, res) => {
    const UnidadDeMedida = req.body.UnidadDeMedida;
    const IdUsuarioCreador = req.body.CreadoPor;
    
    if (UnidadDeMedida == null || /^[\s]*$/.test(UnidadDeMedida)) {
      return res.status(409).send({
        error: "Ingrese Unidad De Medida",
      });
    } else {
      db.query(`CALL sp_AgregarUnidadDeMedida('${UnidadDeMedida}', '${IdUsuarioCreador}')`, (err, result) => {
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
  getUnidadesDeMedidaInfo: (req, res) => {
    db.query(`CALL sp_ListadoUnidadDeMedida()`, (err, result) => {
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
  getUnidadDeMedidaDetail: (req, res) => {
    const idUnidadDeMedida = req.body.idUnidadDeMedida;
    db.query(`CALL sp_DetalleUnidadDeMedida('${idUnidadDeMedida}')`, (err, result) => {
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
  modifyUnidadDeMedida: (req, res) => {
    const IdUnidadDeMedida = req.body.IdUnidadDeMedida;
    const NuevoUnidadDeMedida = req.body.NuevoUnidadDeMedida;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdUnidadDeMedida == null || /^[\s]*$/.test(IdUnidadDeMedida)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoUnidadDeMedida == null || /^[\s]*$/.test(NuevoUnidadDeMedida)) {
      return res.status(409).send({
        error: "Ingrese Nueva Unidad de medida",
      });
    } else {
      db.query(
        `CALL sp_ModificaUnidadDeMedida('${IdUnidadDeMedida}','${NuevoUnidadDeMedida}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteUnidadDeMedida: (req, res) => {
    
    const IdUnidadDeMedida = req.body.IdUnidadDeMedida;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaUnidadDeMedida('${IdUnidadDeMedida}', '${IdUsuarioModificador}', '${Rol}')`,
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
