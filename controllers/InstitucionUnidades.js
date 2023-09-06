const db = require("../config/db.js");

module.exports = {
  //CREAR
  // createInstitucionUnidad: (req, res) => {
    
  //   const IdUsuarioCreador = req.body.CreadoPor;
  //   const IdInstitucion = req.body.IdInstitucion;
  //   const IdUnidad = req.body.IdUnidad;
  //   const Rol= req.body.Rol;

  //   if (IdInstitucion == null || /^[\s]*$/.test(IdInstitucion)) {
  //       return res.status(409).send({
  //         error: "Ingrese ID Institucion",
  //       });
  //     } 

  //   if (IdUnidad == null || /^[\s]*$/.test(IdUnidad)) {
  //     return res.status(409).send({
  //       error: "Ingrese ID Unidad",
  //     });
  //   } else if (Rol == null || /^[\s]*$/.test(Rol)) {
  //     return res.status(409).send({
  //       error: "Ingrese Rol",
  //     });
  //   } else {
  //     db.query(`CALL sp_CreaRelacionInstitucionUnidad('${IdUsuarioCreador}', '${IdInstitucion}', '${IdUnidad}', '${Rol}')`, (err, result) => {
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

  // DETALLE POR ID
//   getProgramaInstitucionDetail: (req, res) => {
//     const IdProgramaInstitucion = req.body.IdProgramaInstitucion;
//     db.query(`CALL sp_DetalleProgramaPorInstitucion('${IdProgramaInstitucion}')`, (err, result) => {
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
//   },

  //LISTADO COMPLETO
  // getInstitucionesUnidad: (req, res) => {
  //   db.query(`CALL sp_ListaRelacionInstitucionUnidad()`, (err, result) => {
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
  //  getInstitucionesUnidadDetail: (req, res) => {
  //   const IdInstitucion = req.body.IdInstitucion;

  //   if (IdInstitucion == null || /^[\s]*$/.test(IdInstitucion)) {
  //       return res.status(409).send({
  //         error: "Ingrese ID Institucion",
  //       });
  //     } 
    
  //   db.query(`CALL sp_ConsultaRelacionInstitucionUnidad('${IdInstitucion}')`, (err, result) => {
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



  //BORRADO LOGICO
  // deleteInstitucionUnidad: (req, res) => {
  //   const IdUser = req.body.IdUser;
  //   const Id = req.body.Id;
  //   if (Id == null || /^[\s]*$/.test(Id)) {
  //       return res.status(409).send({
  //         error: "Ingrese ID",
  //       });
  //     } 
  //   db.query(
  //     `CALL sp_EliminaRelacionInstitucionUnidad('${IdUser}', '${Id}')`,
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
