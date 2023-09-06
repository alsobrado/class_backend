const db = require("../config/db.js");

module.exports = {
  // DETALLE POR ID
  getDetallesUsuario: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    const Rol = req.body.Rol;
    db.query(`CALL sp_DetalleUsuario('${IdUsuario}','${Rol}')`, (err, result) => {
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
  },// ACTUALIZA PRIMER REGISTRO DE SESIÓN
  updateRegistroDeSesion: (req, res) => {
    const IdUsuario = req.body.IdUsuario;
    db.query(`CALL sp_ActualizaPrimerInicioDeSesion('${IdUsuario}')`, (err, result) => {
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

  // Listado Usuarios
  // getListadoUsuarios: (req, res) => {
  //   const IdUsuario = req.query.IdUsuario;
  //   const IdInstitucion = req.query.IdInstitucion;
  //   const Rol = req.body.Rol;
  //   db.query(`CALL sp_ListadoUsuarios('${IdUsuario}', '${IdInstitucion}' , '${Rol}')`, (err, result) => {
  //     if (err) {
  //       return res.status(500).send({
  //         error: "Error",
  //       });
  //     }
  //     if (result.length) {
  //       const data = result[0];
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

  // Existe Usuario
  existeUsuario: (req, res) => {
    const NombreUsuario = req.body.NombreUsuario;
    const CorreoElectronico = req.body.CorreoElectronico;

    db.query(
      `CALL sp_ExisteUsuario('${NombreUsuario}','${CorreoElectronico}')`,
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
            data,
          });
        } else {
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      }
    );
  },

  // Agregar Usuario
  // registrarUsuario: (req, res) => {
  //   const IdUsuarioCentral = req.body.IdUsuarioCentral;
  //   const IdInstitucion = req.body.IdInstitucion;
  //   const Cargo = req.body.Cargo;
  //   const IdRol = req.body.IdRol;
  //   const CreadoPor = req.body.CreadoPor;

  //   db.query(
  //     `CALL sp_AgregarUsuario('${IdUsuarioCentral}','${IdInstitucion}','${Cargo}', '${IdRol}','${CreadoPor}')`,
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

  //MODIFICA POR ID
  // modificaUsuario: (req, res) => {
  //   const IdUsuarioTi = req.body.IdUsuarioTiCentral;
  //   const Nombre = req.body.Nombre;
  //   const ApellidoPaterno = req.body.ApellidoPaterno;
  //   const ApellidoMaterno = req.body.ApellidoMaterno;
  //   const IdInstitucion = req.body.IdInstitucion;
  //   const IdRol = req.body.IdRol;
  //   const Cargo = req.body.Cargo;
  //   const Telefono = req.body.Telefono;
  //   const Celular = req.body.Celular;
  //   const ModificadoPor = req.body.ModificadoPor;

    

  //   db.query(
  //     `CALL sp_ModificaUsuario('${IdUsuarioTi}','${Nombre}','${ApellidoPaterno}','${ApellidoMaterno}','${IdInstitucion}','${IdRol}','${Cargo}','${Telefono}','${Celular}','${ModificadoPor}')`,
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

  //BORRADO LOGICO
  // deleteUsuario: (req, res) => {
    
  //   const IdUsuario = req.body.IdUsuarioTiCentral;
  //   const IdUsuarioModificador = req.body.ModificadoPor;
  //   const Rol= req.body.Rol;

  //   db.query(
  //     `CALL sp_BajaLogicaUsuario('${IdUsuario}', '${IdUsuarioModificador}', '${Rol}')`,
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
