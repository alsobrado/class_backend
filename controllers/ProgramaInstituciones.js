const db = require("../config/db.js");

module.exports = {
  //CREAR
  createProgramaInstitucion: (req, res) => {
    
    const IdUsuarioCreador = req.body.CreadoPor;
    const IdPrograma = req.body.IdPrograma;
    const IdInstitucion = req.body.IdInstitucion;

    if (IdInstitucion == null || /^[\s]*$/.test(IdInstitucion)) {
        return res.status(409).send({
          error: "Ingrese ID Institucion",
        });
      } 

    if (IdPrograma == null || /^[\s]*$/.test(IdPrograma)) {
      return res.status(409).send({
        error: "Ingrese ID Programa presupuestario",
      });
    } else {
      db.query(`CALL sp_VincularProgramaInstitucion('${IdUsuarioCreador}', '${IdPrograma}', '${IdInstitucion}')`, (err, result) => {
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
  getProgramasInstitucionesInfo: (req, res) => {
    db.query(`CALL sp_ListadoProgramasInstituciones()`, (err, result) => {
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



  //BORRADO LOGICO
  deleteProgramaInstitucion: (req, res) => {
    const IdUser = req.body.IdUser;
    const IdProgramaInstitucion = req.body.IdProgramaInstitucion;
    const Rol = req.body.Rol;
    
    if (IdProgramaInstitucion == null || /^[\s]*$/.test(IdProgramaInstitucion)) {
        return res.status(409).send({
          error: "Ingrese ID Programa Institucion",
        });
      } 
    db.query(
      `CALL sp_EliminaProgramaInstitucion('${IdUser}', '${IdProgramaInstitucion}', '${Rol}')`,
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
