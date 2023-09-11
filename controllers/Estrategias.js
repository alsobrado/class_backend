
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createEstrategia: (req, res) => {
    const Estrategia = req.body.Estrategia;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;
    if (Estrategia == null || /^[\s]*$/.test(Estrategia)) {
      return res.status(409).send({
        error: "Ingrese Estrategia",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarEstrategia('${Estrategia}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getEstrategiaInfo: (req, res) => {
    db.query(`CALL sp_ListadoEstrategia()`, (err, result) => {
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
  getEstrategiaDetail: (req, res) => {
    const IdEstrategia = req.body.IdEstrategia;
    db.query(`CALL sp_DetalleEstrategia('${IdEstrategia}')`, (err, result) => {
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
  modifyEstrategia: (req, res) => {
    const IdEstrategia = req.body.IdEstrategia;
    const NuevoEstrategia = req.body.NuevoEstrategia;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdEstrategia == null || /^[\s]*$/.test(IdEstrategia)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoEstrategia == null || /^[\s]*$/.test(NuevoEstrategia)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Estrategia",
      });
    } else {
      db.query(
        `CALL sp_ModificaEstrategia('${EstrategiaId}','${NuevoEstrategia}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  deleteEstrategia: (req, res) => {
    
    const IdEstrategia = req.body.IdEstrategia;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaEstrategia('${IdEstrategia}', '${IdUsuarioModificador}', '${Rol}')`,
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
