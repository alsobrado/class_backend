const db = require("../config/db.js");



module.exports = {
  //CREAR
  createTematica: (req, res) => {
    const Tematica = req.body.Tematica;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (Tematica == null || /^[\s]*$/.test(Tematica)) {
      return res.status(409).send({
        error: "Ingrese tematica",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarTematica('${Tematica}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getTematicaInfo: (req, res) => {
    db.query(`CALL sp_ListadoTematica()`, (err, result) => {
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
  getTematicaDetail: (req, res) => {
    const idTematica = req.body.idTematica;
    db.query(`CALL sp_DetalleTematica('${idTematica}')`, (err, result) => {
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
  modifyTematica: (req, res) => {
    const IdTematica = req.body.IdTematica;
    const NuevoTematica = req.body.NuevoTematica;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdTematica == null || /^[\s]*$/.test(IdTematica)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoTematica == null || /^[\s]*$/.test(NuevoTematica)) {
      return res.status(409).send({
        error: "Ingrese Nueva Tematica",
      });
    } else {
      db.query(
        `CALL sp_ModificaTematica('${IdTematica}','${NuevoTematica}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteTematica: (req, res) => {
    
    const IdTematica = req.body.IdTematica;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaTematica('${IdTematica}', '${IdUsuarioModificador}', '${Rol}')`,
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
