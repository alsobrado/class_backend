
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createObjetivoPEENL: (req, res) => {
    const ObjetivoPEENL = req.body.ObjetivoPEENL;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (ObjetivoPEENL == null || /^[\s]*$/.test(ObjetivoPEENL)) {
      return res.status(409).send({
        error: "Ingrese ObjetivoPEENL",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarObjetivoPEENL('${ObjetivoPEENL}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getObjetivoPEENLInfo: (req, res) => {
    db.query(`CALL sp_ListadoObjetivoPEENL()`, (err, result) => {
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
  getObjetivoPEENLDetail: (req, res) => {
    const ObjetivoPEENLId = req.body.IdObjetivoPEENL;
    const Rol = req.body.Rol;
    db.query(`CALL sp_DetalleObjetivoPEENL('${ObjetivoPEENLId}', '${Rol}' )`, (err, result) => {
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
  modifyObjetivoPEENL: (req, res) => {
    const ObjetivoPEENLId = req.body.IdObjetivoPEENL;
    const NuevoObjetivoPEENL = req.body.NuevoObjetivoPEENL;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (ObjetivoPEENLId == null || /^[\s]*$/.test(ObjetivoPEENLId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoObjetivoPEENL == null || /^[\s]*$/.test(NuevoObjetivoPEENL)) {
      return res.status(409).send({
        error: "Ingrese Nuevo ObjetivoPEENL",
      });
    } else {
      db.query(
        `CALL sp_ModificaObjetivoPEENL('${ObjetivoPEENLId}','${NuevoObjetivoPEENL}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteObjetivoPEENL: (req, res) => {
    
    const IdObjetivoPEENL = req.body.IdObjetivoPEENL;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaObjetivoPEENL('${IdObjetivoPEENL}', '${IdUsuarioModificador}', '${Rol}')`,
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
