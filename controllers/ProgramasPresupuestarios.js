const db = require("../config/db.js");



module.exports = {
  //CREAR
  createProgramagraPresupuestario: (req, res) => {
    const NombrePrograma = req.body.NombrePrograma;
    const IdInstitucion = req.body.IdInstitucion;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (NombrePrograma == null || /^[\s]*$/.test(NombrePrograma)) {
        if (IdInstitucion == null || /^[\s]*$/.test(IdInstitucion))
            return res.status(409).send({
                error: "Ingrese nombre de programa e Id Institucion",
      })
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarProgramaPresupuestario('${NombrePrograma}','${IdInstitucion}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getProgramagrasPresupuestariosInfo: (req, res) => {
    db.query(`CALL sp_ListadoProgramaPresupuestario()`, (err, result) => {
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
  getProgramagraPresupuestarioDetail: (req, res) => {
    const idProgramaPresupuestario = req.body.idProgramaPresupuestario;
    db.query(`CALL sp_DetalleProgramaPresupuestario('${idProgramaPresupuestario}')`, (err, result) => {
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

  // DETALLE POR ID Institucion
  getProgramaInstitucionDetail: (req, res) => {
    
    const IdInstitucion = req.query.IdInstitucion;
    db.query(`CALL sp_DetalleProgramaPorInstitucion('${IdInstitucion}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }
      if (result.length) {
        const data = result[0];
        if (data[0].error) {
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
  modifyProgramaPresupuestario: (req, res) => {
    const IdProgramaPresupuestario = req.body.IdProgramaPresupuestario;
    const NuevoProgramaPresupuestario = req.body.NuevoProgramaPresupuestario;
    const IdInstitucion = req.body.IdInstitucion;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdProgramaPresupuestario == null || /^[\s]*$/.test(IdProgramaPresupuestario)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoProgramaPresupuestario == null || /^[\s]*$/.test(NuevoProgramaPresupuestario)) {
      return res.status(409).send({
        error: "Ingrese nombre de programa e Id Institucion",
      });
    } else {
      db.query(
        `CALL sp_ModificaProgramaPresupuestario('${IdProgramaPresupuestario}','${NuevoProgramaPresupuestario}','${IdInstitucion}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteProgramaPresupuestario: (req, res) => {
    
    const IdProgramaPresupuestario = req.body.IdProgramaPresupuestario;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaProgramaPresupuestario('${IdProgramaPresupuestario}', '${IdUsuarioModificador}', '${Rol}')`,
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
