
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createEjePND: (req, res) => {
    const EjePND = req.body.EjePND;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (EjePND == null || /^[\s]*$/.test(EjePND)) {
      return res.status(409).send({
        error: "Ingrese Eje PND",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarEjePND('${EjePND}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getEjePNDInfo: (req, res) => {
    db.query(`CALL sp_ListadoEjePND()`, (err, result) => {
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
  getEjePNDDetail: (req, res) => {
    const EjePNDId = req.body.IdEjePND;
    db.query(`CALL sp_DetalleEjePND('${EjePNDId}')`, (err, result) => {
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
  modifyEjePND: (req, res) => {
    const IdEjePND = req.body.IdEjePND;
    const NuevoEjePND = req.body.NuevoEjePND;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;


    if (IdEjePND == null || /^[\s]*$/.test(IdEjePND)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoEjePND == null || /^[\s]*$/.test(NuevoEjePND)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Eje PND",
      });
    } else {
      db.query(
        `CALL sp_ModificaEjePND('${IdEjePND}','${NuevoEjePND}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  deleteEjePND: (req, res) => {
    
    const IdEjePND = req.body.IdEjePND;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaEjePND('${IdEjePND}', '${IdUsuarioModificador}', '${Rol}')`,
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
