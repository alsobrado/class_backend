
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createModalidad: (req, res) => {
    const Modalidad = req.body.Modalidad;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (Modalidad == null || /^[\s]*$/.test(Modalidad)) {
      return res.status(409).send({
        error: "Ingrese Modalidad",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarModalidad('${Modalidad}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getModalidadInfo: (req, res) => {
    db.query(`CALL sp_ListadoModalidad()`, (err, result) => {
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
  getModalidadDetail: (req, res) => {
    const ModalidadId = req.body.IdModalidad;
    db.query(`CALL sp_DetalleModalidad('${ModalidadId}')`, (err, result) => {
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
  modifyModalidad: (req, res) => {
    const ModalidadId = req.body.IdModalidad;
    const NuevoModalidad = req.body.NuevoModalidad;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (ModalidadId == null || /^[\s]*$/.test(ModalidadId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoModalidad == null || /^[\s]*$/.test(NuevoModalidad)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Modalidad",
      });
    } else {
      db.query(
        `CALL sp_ModificaModalidad('${ModalidadId}','${NuevoModalidad}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteModalidad: (req, res) => {
    
    const IdModalidad = req.body.IdModalidad;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaModalidad('${IdModalidad}', '${IdUsuarioModificador}', '${Rol}')`,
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
