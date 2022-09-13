module.exports = {
    //CREAR
    createRol: (req, res) => {
      const ObjetivoPEENL = req.body.ObjetivoPEENL;
      const IdUsuarioCreador = req.body.CreadoPor;
  
      if (ObjetivoPEENL == null || /^[\s]*$/.test(ObjetivoPEENL)) {
        return res.status(409).send({
          error: "Ingrese Rol",
        });
      } else {
        db.query(`CALL sp_AgregarRol('${Rol}', '${IdUsuarioCreador}')`, (err, result) => {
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
  
    // DETALLE POR ID
    getRolDetail: (req, res) => {
      const RolId = req.body.IdRol;
      db.query(`CALL sp_DetalleRol('${RolId}')`, (err, result) => {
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
  
    //LISTADO COMPLETO
    getRolInfo: (req, res) => {
      db.query(`CALL sp_ListadoRol()`, (err, result) => {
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
  
    //MODIFICA POR ID
    modifyRol: (req, res) => {
      const rolId = req.body.IdRol;
      const NuevoRol = req.body.NuevoRol;
      const IdUsuarioModificador = req.body.ModificadoPor;
  
      if (rolId == null || /^[\s]*$/.test(rolId)) {
        return res.status(409).send({
          error: "Ingrese Id",
        });
      }
      
      if (NuevoRol == null || /^[\s]*$/.test(NuevoRol)) {
        return res.status(409).send({
          error: "Ingrese Nuevo Rol",
        });
      } else {
        db.query(
          `CALL sp_ModificaRol('${rolId}','${NuevoRol}','${IdUsuarioModificador}')`,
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
    deleteRol: (req, res) => {
      const IdRol = req.body.IdRol;
      const IdUsuarioModificador = req.body.IdUser;
      db.query(
        `CALL sp_BajaLogicaRol('${IdRol}', '${IdUsuarioModificador}')`,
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
  