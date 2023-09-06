const db = require("../config/db.js");

module.exports = {
  usuarioXInstitucion: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    const Institucion = req.query.Institucion;
    if (Institucion == null || /^[\s]*$/.test(Institucion)) {
      return res.status(409).send({
        error: "Ingrese una Institucion",
      });
    }

    if (IdUsuario == null || /^[\s]*$/.test(IdUsuario)) {
      return res.status(409).send({
        error: "Ingrese Id Usuario",
      });
    }else {
      db.query(`CALL sp_UsuariosXInstitucion('${IdUsuario}', '${Institucion}')`,
        (err, result) => {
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
        }
      );
      }

  },
 //CREAR 
//  vincularUsuarioInsitucion: (req, res) => {
//     const IdUsuario = req.body.IdUsuario;
//     const IdInstitucion = req.body.IdInstitucion;
//     const IdUsuarioCreador = req.body.CreadoPor;

 
    
//     if (IdInstitucion == null || /^[\s]*$/.test(IdInstitucion)) {
//       return res.status(409).send({
//         error: "Ingrese Id Usuario",
//       });
//     }

//     if (IdUsuario == null || /^[\s]*$/.test(IdUsuario)) {
//       return res.status(409).send({
//         error: "Ingrese Id Institucion",
//       });
//     } else {
//       let i = '1';

//       IdInstitucion.forEach(element => {
//          db.query(`CALL sp_VincularUsuarioInstitucion('${IdUsuario}', '${element.IdInstitucion}','${IdUsuarioCreador}','${i}')`);
//          i = '2';
//       });

//       return res.status(200).send({
//                message: "Vinculacion exitosa",
//              });
  
//       // db.query(`CALL sp_VincularUsuarioInstitucion('${IdUsuario}', '${IdInstitucion}','${IdUsuarioCreador}')`, (err, result) => {
//       //   if (err) {
//       //     return res.status(500).send({
//       //       error: "Error",
//       //     });
//       //   }
//       //   if (result.length) {
//       //     const data = result[0][0];
//       //     if (data.error) {
//       //       return res.status(409).send({
//       //         result: data,
//       //       });
//       //     }
//       //     return res.status(200).send({
//       //       data,
//       //     });
//       //   } else {
//       //     return res.status(409).send({
//       //       error: "¡Sin Información!",
//       //     });
//       //   }
//       // });
//     }
//   },
  //Eliminar
    deleteUsuarioInsitucion: (req, res) => {
        const IdUsuario = req.body.IdUsuario;
        const IdInstitucion = req.body.IdInstitucion;
        const IdUser = req.body.IdUser;
    
        
        if (IdUsuario == null || /^[\s]*$/.test(IdUsuario)) {
          return res.status(409).send({
            error: "Ingrese Id Usuario",
          });
        }
    
        if (IdInstitucion == null || /^[\s]*$/.test(IdInstitucion)) {
          return res.status(409).send({
            error: "Ingrese Id Institucion",
          });
        } else {
        db.query(`CALL sp_EliminaUsuarioInstitucion('${IdUsuario}', '${IdInstitucion}','${IdUser}')`,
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

    // DETALLE POR ID
    getUsuarioInstituciones: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    const Rol = req.body.Rol;
    
    if (IdUsuario == null || /^[\s]*$/.test(IdUsuario)) {
          return res.status(409).send({
            error: "Ingrese Id Usuario",
          });
        }else {
    db.query(`CALL sp_DetalleUsuarioInstituciones('${IdUsuario}','${Rol}')`, (err, result) => {
        if (err) {
            return res.status(500).send({
              error: "Error",
            });
          }
    
          if (result.length) {
            const data = result[0];
            const error = result[0][0].error;
            if(error){
              return res.status(409).send({
                error: error,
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
// revisar para reutilizar
  tipoDeUsuarioXInstitucion: (req, res) => {
    
    const Institucion = req.query.Institucion;
    const TipoUsuario = req.query.TipoUsuario;
    const Rol = req.body.Rol;
    console.log(req.body);
    
    if (TipoUsuario == null || /^[\s]*$/.test(TipoUsuario)) {
    
      return res.status(409).send({
        error: "Ingrese el TipoUsuario",
      });
    }
    if (Institucion == null || /^[\s]*$/.test(Institucion)) {
      return res.status(409).send({
        error: "Ingrese una Institucion",
      })
    }else {
      db.query(`CALL sp_Institucion_capturador_verificador('${TipoUsuario}', '${Institucion}' , '${Rol}')`,
        (err, result) => {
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
        }
      );
      }

  },
    
    }