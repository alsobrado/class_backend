
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createLineaDeAccion: (req, res) => {
    const LineaDeAccion = req.body.LineaDeAccion;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;
    if (LineaDeAccion == null || /^[\s]*$/.test(LineaDeAccion)) {
      return res.status(409).send({
        error: "Ingrese Linea De Accion",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarLineaDeAccion('${LineaDeAccion}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getLineaDeAccionInfo: (req, res) => {
    db.query(`CALL sp_ListadoLineaDeAccion()`, (err, result) => {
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
  getLineaDeAccionDetail: (req, res) => {
    const LineaDeAccionId = req.body.IdLineaDeAccion;
    db.query(`CALL sp_DetalleLineaDeAccion('${LineaDeAccionId}')`, (err, result) => {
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
  modifyLineaDeAccion: (req, res) => {
    const LineaDeAccionId = req.body.IdLineaDeAccion;
    const NuevoLineaDeAccion = req.body.NuevoLineaDeAccion;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (LineaDeAccionId == null || /^[\s]*$/.test(LineaDeAccionId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoLineaDeAccion == null || /^[\s]*$/.test(NuevoLineaDeAccion)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Linea De Accion",
      });
    } else {
      db.query(
        `CALL sp_ModificaLineaDeAccion('${LineaDeAccionId}','${NuevoLineaDeAccion}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteLineaDeAccion: (req, res) => {
    
    const IdLineaDeAccion = req.body.IdLineaDeAccion;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaLineaDeAccion('${IdLineaDeAccion}', '${IdUsuarioModificador}', '${Rol}')`,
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
