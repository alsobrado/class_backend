const db = require("../config/db.js");



module.exports = {
  //CREAR
  createProgramagraPresupuestario: (req, res) => {

    const { NombrePrograma, IdEntidad, CreadoPor, Rol, Conac, Consecutivo } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!NombrePrograma || (/^[\s]*$/.test(NombrePrograma))) {
      error += "NombrePrograma,";
      contError++;
    }
    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += "IdEntidad,";
      contError++;
    }
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += "CreadoPor,";
      contError++;
    }
    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += "Rol,";
      contError++;
    }
    if (!Conac || (/^[\s]*$/.test(Conac))) {
      error += "Conac,";
      contError++;
    }
    if (!Consecutivo || (/^[\s]*$/.test(Consecutivo))) {
      error += "Consecutivo,";
      contError++;
    }
    console.log(req.body);

    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }
    db.query(`CALL sp_AgregarProgramaPresupuestario(?, ?, ?, ?, ?, ?)`,[NombrePrograma, IdEntidad, CreadoPor, Rol ,Conac, Consecutivo  ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Entidad creada exitosamente.",
      });

    });

  },

  //LISTADO COMPLETO
  getProgramagrasPresupuestariosInfo: (req, res) => {
    db.query(`CALL sp_ListadoProgramaPresupuestario()`, (err, result) => {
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
  getProgramagraPresupuestarioDetail: (req, res) => {
    const { IdProgramaPresupuestario } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdProgramaPresupuestario || (/^[\s]*$/.test(IdProgramaPresupuestario))) {
      error += " IdProgramaPresupuestario,";
      contError++;
    }
    


    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }
    
    db.query(`CALL sp_DetalleProgramaPresupuestario(?)`,[IdProgramaPresupuestario,], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Detalles del programa encontrados.",
      });

    });
  },

  // DETALLE POR ID Institucion
  // getProgramaInstitucionDetail: (req, res) => {

  //   const IdEntidad = req.query.IdEntidad;
  //   db.query(`CALL sp_DetalleProgramaPorInstitucion('${IdEntidad}')`, (err, result) => {
  //     if (err) {
  //       return res.status(500).send({
  //         error: "Error",
  //       });
  //     }
  //     if (result.length) {
  //       const data = result[0];
  //       if (data[0].error) {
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
  modifyProgramaPresupuestario: (req, res) => {

    const { IdProgramaPresupuestario, NuevoProgramaPresupuestario, Modificador, Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdProgramaPresupuestario || (/^[\s]*$/.test(IdProgramaPresupuestario))) {
      error += " IdProgramaPresupuestario,";
      contError++;
    }
    if (!NuevoProgramaPresupuestario || (/^[\s]*$/.test(NuevoProgramaPresupuestario))) {
      error += " NuevoProgramaPresupuestario,";
      contError++;
    }
    if (!Modificador || (/^[\s]*$/.test(Modificador))) {
      error += " Modificador,";
      contError++;
    }
    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }



    db.query(`CALL sp_ModificaProgramaPresupuestario(?,?,?,?)`,[IdProgramaPresupuestario, NuevoProgramaPresupuestario, Modificador, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Entidad creada exitosamente.",
      });

    });
  

  },

  //BORRADO LOGICO
  deleteProgramaPresupuestario: (req, res) => {

    const { IdProgramaPresupuestario, ModificadoPor, Rol } = req.body;


    let contError = 0;
    let error = "Ingrese:";
    if (!IdProgramaPresupuestario || (/^[\s]*$/.test(IdProgramaPresupuestario))) {
      error += " IdProgramaPresupuestario,";
      contError++;
    }
    if (!ModificadoPor || (/^[\s]*$/.test(ModificadoPor))) {
      error += " Modificador,";
      contError++;
    }
    
    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }

    db.query(`CALL sp_BajaLogicaProgramaPresupuestario(?,?,?)`,[IdProgramaPresupuestario, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Entidad borrada exitosamente.",
      });

    });
  

  }
};
