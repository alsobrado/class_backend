const db = require("../config/db.js");

module.exports = {
  //CREAR
  createProgramaInstitucion: (req, res) => {
    
    const CreadoPor = req.body.CreadoPor;
    const IdPrograma = req.body.IdPrograma;
    const IdEntidad = req.body.IdEntidad;

    if (IdEntidad == null || /^[\s]*$/.test(IdEntidad)) {
      
        return res.status(409).send({
          error: "Ingrese ID Institucion",
        });
      } 

    if (IdPrograma == null || /^[\s]*$/.test(IdPrograma)) {
      return res.status(409).send({
        error: "Ingrese ID Programa presupuestario",
      });
    } else {
      db.query(`CALL sp_VincularProgramaInstitucion('${CreadoPor}', '${IdPrograma}', '${IdEntidad}')`, (err, result) => {
        if (err) {
          
          return res.status(500).send({
            error: err.sqlMessage,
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
  getProgramaInstitucionDetail: (req, res) => {
    const IdProgramaInstitucion = req.body.IdProgramaInstitucion;
    db.query(`CALL sp_DetalleProgramaPorInstitucion('${IdProgramaInstitucion}')`, (err, result) => {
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

  //LISTADO COMPLETO
  getProgramasInstitucionesInfo: (req, res) => {
    const IdEntidad = req.query.IdEntidad;
    db.query(`CALL sp_ListadoProgramasInstituciones(?)`,[IdEntidad], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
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
