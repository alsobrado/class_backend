
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createObjetivoDS: (req, res) => {
    const ObjetivoDS = req.body.ObjetivoDS;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (ObjetivoDS == null || /^[\s]*$/.test(ObjetivoDS)) {
      return res.status(409).send({
        error: "Ingrese ObjetivoDS",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarObjetivoDS('${ObjetivoDS}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getObjetivoDSInfo: (req, res) => {
    db.query(`CALL sp_ListadoObjetivoDS()`, (err, result) => {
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
  getObjetivoDSDetail: (req, res) => {
    const ObjetivoDSId = req.body.IdObjetivoDS;
    db.query(`CALL sp_DetalleObjetivoDS('${ObjetivoDSId}')`, (err, result) => {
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
  modifyObjetivoDS: (req, res) => {
    const ObjetivoDSId = req.body.IdObjetivoDS;
    const NuevoObjetivoDS = req.body.NuevoObjetivoDS;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (ObjetivoDSId == null || /^[\s]*$/.test(ObjetivoDSId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoObjetivoDS == null || /^[\s]*$/.test(NuevoObjetivoDS)) {
      return res.status(409).send({
        error: "Ingrese Nuevo ObjetivoDS",
      });
    } else {
      db.query(
        `CALL sp_ModificaObjetivoDS('${ObjetivoDSId}','${NuevoObjetivoDS}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteObjetivoDS: (req, res) => {
    
    const IdObjetivoDS = req.body.IdObjetivoDS;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaObjetivoDS('${IdObjetivoDS}', '${IdUsuarioModificador}', '${Rol}')`,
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
