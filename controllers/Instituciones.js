
const db = require("../config/db.js");



module.exports = {
  //CREAR
  // createInstitucion: (req, res) => {
  //   const Institucion = req.body.Institucion;
  //   const IdUsuarioCreador = req.body.CreadoPor;
  //   const Rol= req.body.Rol;
  //   if (Institucion == null || /^[\s]*$/.test(Institucion)) {
  //     return res.status(409).send({
  //       error: "Ingrese Institucion",
  //     });
  //   } else if (Rol == null || /^[\s]*$/.test(Rol)) {
  //     return res.status(409).send({
  //       error: "Ingrese Rol",
  //     });
  //   } else {
  //     db.query(`CALL sp_AgregarInstitucion('${Institucion}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  //           data,
  //         });
  //       } else {
  //         return res.status(409).send({
  //           error: "¡Sin Información!",
  //         });
  //       }
  //     });
  //   }
  // },

  //LISTADO COMPLETO
  // getInstitucionInfo: (req, res) => {
  //   const IdUsuario = req.query.IdUsuario;
  //   const IdInstitucion = req.query.IdInstitucion;
  //   const Rol = req.body.Rol;
  //   db.query(`CALL sp_ListadoInstitucion('${IdUsuario}', '${IdInstitucion}' , '${Rol}')`, (err, result) => {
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

  // DETALLE POR ID
  // getInstitucionDetail: (req, res) => {
  //   const InstitucionId = req.body.IdInstitucion;
  //   db.query(`CALL sp_DetalleInstitucion('${InstitucionId}')`, (err, result) => {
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

  //MODIFICA POR ID
  // modifyInstitucion: (req, res) => {
  //   const InstitucionId = req.body.IdInstitucion;
  //   const NuevoInstitucion = req.body.NuevoInstitucion;
  //   const IdUsuarioModificador = req.body.ModificadoPor;
  //   const Rol = req.body.Rol;

  //   if (InstitucionId == null || /^[\s]*$/.test(InstitucionId)) {
  //     return res.status(409).send({
  //       error: "Ingrese Id",
  //     });
  //   }
    
  //   if (NuevoInstitucion == null || /^[\s]*$/.test(NuevoInstitucion)) {
  //     return res.status(409).send({
  //       error: "Ingrese Nuevo Institucion",
  //     });
  //   } else {
  //     db.query(
  //       `CALL sp_ModificaInstitucion('${InstitucionId}','${NuevoInstitucion}','${IdUsuarioModificador}' ,'${Rol}')`,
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
  // deleteInstitucion: (req, res) => {
    
  //   const IdInstitucion = req.body.IdInstitucion;
  //   const IdUsuarioModificador = req.body.IdUser;
  //   const Rol= req.body.Rol;

  //   db.query(
  //     `CALL sp_BajaLogicaInstitucion('${IdInstitucion}', '${IdUsuarioModificador}', '${Rol}')`,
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
