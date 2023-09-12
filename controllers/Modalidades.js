
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createModalidad: (req, res) => {

    const { Modalidad, CreadoPor, Rol } = req.body;
    console.log("info:", req.body);
    let contError = 0;
    let error = "Ingrese:";
    if (!Modalidad || (/^[\s]*$/.test(Modalidad))) {
      error += " Modalidad,";
      contError++;
    }
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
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

    db.query(`CALL sp_AgregarModalidad(?,?,?)`,[Modalidad, CreadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Modalidad creada exitosamente.",
      });

    });


  

    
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
    const IdModalidad = req.body.IdModalidad;
    db.query(`CALL sp_DetalleModalidad('${IdModalidad}')`, (err, result) => {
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
    

    const { IdModalidad,NuevoModalidad, ModificadoPor,  Rol } = req.body;

    console.log(req.body);
    let contError = 0;
    let error = "Ingrese:";
    if (!IdModalidad || (/^[\s]*$/.test(IdModalidad))) {
      error += " IdModalidad,";
      contError++;
    }

    if (!NuevoModalidad || (/^[\s]*$/.test(NuevoModalidad))) {
      error += " NuevoObjetivo,";
      contError++;
    }

    if (!ModificadoPor || (/^[\s]*$/.test(ModificadoPor))) {
      error += " ModificadoPor,";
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

    db.query(`CALL  sp_ModificaModalidad(?,?,?,?)`,[IdModalidad, NuevoModalidad, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Modalidad eliminado exitosamente.",
      });

    });

  },

  //BORRADO LOGICO
  deleteModalidad: (req, res) => {
    
  

    const { IdModalidad, ModificadoPor,  Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdModalidad || (/^[\s]*$/.test(IdModalidad))) {
      error += " IdModalidad,";
      contError++;
    }

    if (!ModificadoPor || (/^[\s]*$/.test(ModificadoPor))) {
      error += " ModificadoPor,";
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

    db.query(`CALL sp_BajaLogicaModalidad(?,?,?)`,[IdModalidad, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Modalidad eliminado exitosamente.",
      });

    });

    
  },
};
