
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createClasificacionProgramatica: (req, res) => {
    const ClasificacionProgramatica = req.body.ClasificacionProgramatica;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (ClasificacionProgramatica == null || /^[\s]*$/.test(ClasificacionProgramatica)) {
      return res.status(409).send({
        error: "Ingrese Clasificacion Programatica",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarClasificacionProgramatica('${ClasificacionProgramatica}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getClasificacionProgramaticaInfo: (req, res) => {
    db.query(`CALL sp_ListadoClasificacionProgramatica()`, (err, result) => {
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
  getClasificacionProgramaticaDetail: (req, res) => {
    const IdClasificacionProgramatica = req.body.IdClasificacionProgramatica;
    db.query(`CALL sp_DetalleClasificacionProgramatica('${IdClasificacionProgramatica}')`, (err, result) => {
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
  modifyClasificacionProgramatica: (req, res) => {
    const IdClasificacionProgramatica = req.body.IdClasificacionProgramatica;
    const NuevoClasificacionProgramatica = req.body.NuevoClasificacionProgramatica;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdClasificacionProgramatica == null || /^[\s]*$/.test(IdClasificacionProgramatica)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoClasificacionProgramatica == null || /^[\s]*$/.test(NuevoClasificacionProgramatica)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Clasificacion Programatica",
      });
    } else {
      db.query(
        `CALL sp_ModificaClasificacionProgramatica('${IdClasificacionProgramatica}','${NuevoClasificacionProgramatica}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  deleteClasificacionProgramatica: (req, res) => {
    
    const IdClasificacionProgramatica = req.body.IdClasificacionProgramatica;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaClasificacionProgramatica('${IdClasificacionProgramatica}', '${IdUsuarioModificador}', '${Rol}')`,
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
