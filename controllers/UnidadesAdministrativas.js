const db = require("../config/db.js");

module.exports = {
  //CREAR
  // createUnidadesAdministrativas: (req, res) => {
  //   const Unidad = req.body.Unidad;
  //   const IdUsuarioCreador = req.body.CreadoPor;

  //   if (Unidad == null || /^[\s]*$/.test(Unidad)) {
  //     return res.status(409).send({
  //       error: "Ingrese Unidad",
  //     });
  //   } else {
  //     db.query(
  //       `CALL sp_AgregarUnidadAdmin('${Unidad}', '${IdUsuarioCreador}')`,
  //       (err, result) => {
  //         if (err) {
  //           return res.status(500).send({
  //             error: "Error",
  //           });
  //         }
  //         if (result.length) {
  //           const data = result[0][0];
  //           if (data.error) {
  //             return res.status(409).send({
  //               result: data,
  //             });
  //           }
  //           return res.status(200).send({
  //             data,
  //           });
  //         } else {
  //           return res.status(409).send({
  //             error: "¡Sin Información!",
  //           });
  //         }
  //       }
  //     );
  //   }
  // },

  // DETALLE POR ID
  // getUnidadesAdminDetail: (req, res) => {
  //   const IdUnidades = req.body.IdUnidades;
  //   db.query(`CALL sp_DetalleUnidadesAdmin('${IdUnidades}')`, (err, result) => {
  //     if (err) {
  //       return res.status(500).send({
  //         error: "Error",
  //       });
  //     }
  //     if (result.length) {
  //       const data = result[0][0];
  //       if (data.error) {
  //         return res.status(409).send({
  //           result: data,
  //         });
  //       }
  //       return res.status(200).send({
  //         data,
  //       });
  //     } else {
  //       return res.status(409).send({
  //         error: "¡Sin Información!",
  //       });
  //     }
  //   });
  // },

  //LISTADO X Institucion
  // getUnidadesXInstitucion: (req, res) => {
  //   const Institucion = req.query.Institucion;
  //   db.query(
  //     `CALL sp_ListadoUnidadesXInstitucion('${Institucion}')`,
  //     (err, result) => {
  //       if (err) {
  //         return res.status(500).send({
  //           error: "Error",
  //         });
  //       }

  //       if (result.length) {
  //         const data = result[0];
  //         return res.status(200).send({
  //           data,
  //         });
  //       } else {
  //         return res.status(409).send({
  //           error: "¡Sin Información!",
  //         });
  //       }
  //     }
  //   );
  // },

  //LISTADO COMPLETO
  // getUnidadesAdminInfo: (req, res) => {
  //   db.query(`CALL sp_ListadoUnidadesAdmin()`, (err, result) => {
  //     if (err) {
  //       return res.status(500).send({
  //         error: "Error",
  //       });
  //     }

  //     if (result.length) {
  //       const data = result[0];
  //       return res.status(200).send({
  //         data,
  //       });
  //     } else {
  //       return res.status(409).send({
  //         error: "¡Sin Información!",
  //       });
  //     }
  //   });
  // },

  //MODIFICA POR ID
  // modifyUnidadAdmin: (req, res) => {
  //   const IdUnidadAdmin = req.body.IdUnidadAdmin;
  //   const NuevaUnidad = req.body.NuevaUnidad;
  //   const IdUsuarioModificador = req.body.ModificadoPor;
  //   const Rol = req.body.Rol;

  //   if (IdUnidadAdmin == null || /^[\s]*$/.test(IdUnidadAdmin)) {
  //     return res.status(409).send({
  //       error: "Ingrese Id",
  //     });
  //   }

  //   if (NuevaUnidad == null || /^[\s]*$/.test(NuevaUnidad)) {
  //     return res.status(409).send({
  //       error: "Ingrese Nueva Unidad Adminstrativa",
  //     });
  //   } else {
  //     db.query(
  //       `CALL sp_ModificaUnidadAdmin('${IdUnidadAdmin}','${NuevaUnidad}','${IdUsuarioModificador}','${Rol}')`,
  //       (err, result) => {
  //         if (err) {
  //           return res.status(500).send({
  //             error: "Error",
  //           });
  //         }
  //         if (result.length) {
  //           const data = result[0][0];
  //           if (data.error) {
  //             return res.status(409).send({
  //               result: data,
  //             });
  //           }
  //           return res.status(200).send({
  //             result: data,
  //           });
  //         } else {
  //           return res.status(409).send({
  //             error: "¡Sin Información!",
  //           });
  //         }
  //       }
  //     );
  //   }
  // },

  //BORRADO LOGICO
  // deleteUnidadAdmin: (req, res) => {
  //   const IdUnidadAdmin = req.body.IdUnidadAdmin;
  //   const IdUsuarioModificador = req.body.IdUser;
  //   const Rol= req.body.Rol;

  //   db.query(
  //     `CALL sp_BajaLogicaUnidadAdmin('${IdUnidadAdmin}', '${IdUsuarioModificador}', '${Rol}')`,
  //     (err, result) => {
  //       if (err) {
  //         return res.status(500).send({
  //           error: "Error",
  //         });
  //       }
  //       if (result.length) {
  //         const data = result[0][0];
  //         if (data.error) {
  //           return res.status(409).send({
  //             result: data,
  //           });
  //         }
  //         return res.status(200).send({
  //           result: data,
  //         });
  //       } else {
  //         return res.status(409).send({
  //           error: "¡Sin Información!",
  //         });
  //       }
  //     }
  //   );
  // },
};
