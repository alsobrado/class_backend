
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createObjetivo: (req, res) => {
    const Objetivo = req.body.Objetivo;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (Objetivo == null || /^[\s]*$/.test(Objetivo)) {
      return res.status(409).send({
        error: "Ingrese Objetivo",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarObjetivo('${Objetivo}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getObjetivoInfo: (req, res) => {
    db.query(`CALL sp_ListadoObjetivos()`, (err, result) => {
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
  getObjetivoDetail: (req, res) => {
    const ObjetivoId = req.body.IdObjetivo;
    db.query(`CALL sp_DetalleObjetivo('${ObjetivoId}')`, (err, result) => {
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
  modifyObjetivo: (req, res) => {
    const ObjetivoId = req.body.IdObjetivo;
    const NuevoObjetivo = req.body.NuevoObjetivo;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (ObjetivoId == null || /^[\s]*$/.test(ObjetivoId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoObjetivo == null || /^[\s]*$/.test(NuevoObjetivo)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Objetivo",
      });
    } else {
      db.query(
        `CALL sp_ModificaObjetivo('${ObjetivoId}','${NuevoObjetivo}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteObjetivo: (req, res) => {
    
    const IdObjetivo = req.body.IdObjetivo;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaObjetivo('${IdObjetivo}', '${IdUsuarioModificador}', '${Rol}')`,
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
