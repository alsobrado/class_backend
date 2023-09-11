
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createEje: (req, res) => {
    const Eje = req.body.Eje;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (Eje == null || /^[\s]*$/.test(Eje)) {
      return res.status(409).send({
        error: "Ingrese Eje",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarEje('${Eje}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getEjeInfo: (req, res) => {
    db.query(`CALL sp_ListadoEjes()`, (err, result) => {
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
  getEjeDetail: (req, res) => {
    const IdEje = req.body.IdEje;
    db.query(`CALL sp_DetalleEje('${IdEje}')`, (err, result) => {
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
  modifyEje: (req, res) => {
    const IdEje = req.body.IdEje;
    const NuevoEje = req.body.NuevoEje;
    const IdUsuarioModificador = req.body.IdUsuarioModificador;
    const Rol = req.body.Rol;

    if (IdEje == null || /^[\s]*$/.test(IdEje)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoEje == null || /^[\s]*$/.test(NuevoEje)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Eje",
      });
    } else {
      db.query(
        `CALL sp_ModificaEje('${IdEje}','${NuevoEje}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  deleteEje: (req, res) => {
    
    const IdEje = req.body.IdEje;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaEje('${IdEje}', '${IdUsuarioModificador}', '${Rol}')`,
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
