
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createUnidadDeMedida: (req, res) => {
    const UnidadDeMedida = req.body.UnidadDeMedida;
    const CreadoPor = req.body.CreadoPor;
    const Rol = req.body.Rol;
    
    if (UnidadDeMedida == null || /^[\s]*$/.test(UnidadDeMedida)) {
      return res.status(409).send({
        error: "Ingrese Unidad De Medida",
      });
    } else {
      db.query(`CALL sp_AgregarUnidadDeMedida('${UnidadDeMedida}', '${CreadoPor}' , '${Rol}')`, (err, result) => {
        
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
    const IdUnidadDeMedida = req.query.IdUnidadDeMedida;
    console.log(IdUnidadDeMedida);
    db.query(`CALL sp_DetalleUnidadDeMedida('${IdUnidadDeMedida}')`, (err, result) => {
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
    const ModificadoPor = req.body.ModificadoPor;
    const Rol = req.body.Rol;
    console.log(req.body);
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
        `CALL sp_ModificaUnidadDeMedida('${IdUnidadDeMedida}','${NuevoUnidadDeMedida}','${ModificadoPor}','${Rol}')`,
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
    const ModificadoPor = req.body.ModificadoPor;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaUnidadDeMedida('${IdUnidadDeMedida}', '${ModificadoPor}', '${Rol}')`,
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
