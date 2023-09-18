
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createObjetivoDS: (req, res) => {
    const { ObjetivoDS, CreadoPor, Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!ObjetivoDS || (/^[\s]*$/.test(ObjetivoDS))) {
      error += " ObjetivoDS,";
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

    db.query(`CALL sp_AgregarObjetivoDS(?,?,?)`,[ObjetivoDS, CreadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "ObjetivoDS creada exitosamente.",
      });

    });
  

    

    
  },

  //LISTADO COMPLETO
  getObjetivoDSInfo: (req, res) => {
    db.query(`CALL sp_ListadoObjetivoDS()`, (err, result) => {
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
  getObjetivoDSDetail: (req, res) => {
    const IdObjetivoDS = req.body.IdObjetivoDS;
    db.query(`CALL sp_DetalleObjetivoDS('${IdObjetivoDS}')`, (err, result) => {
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
  modifyObjetivoDS: (req, res) => {
    
    

    const { IdObjetivoDS, NuevoObjetivoDS, ModificadoPor,  Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdObjetivoDS || (/^[\s]*$/.test(IdObjetivoDS))) {
      error += " IdObjetivoDS,";
      contError++;
    }

    if (!NuevoObjetivoDS || (/^[\s]*$/.test(NuevoObjetivoDS))) {
      error += " NuevoObjetivoPEENL,";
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

    db.query(`CALL sp_ModificaObjetivoDS(?,?,?,?)`,[IdObjetivoDS, NuevoObjetivoDS, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "ObjetivoDS modificado exitosamente.",
      });

    });

    
  },

  //BORRADO LOGICO
  deleteObjetivoDS: (req, res) => {


    const { IdObjetivoDS, ModificadoPor,  Rol } = req.body;
    let contError = 0;
    let error = "Ingrese:";
    if (!IdObjetivoDS || (/^[\s]*$/.test(IdObjetivoDS))) {
      error += " IdObjetivoDS,";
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

    db.query(`CALL sp_BajaLogicaObjetivoDS(?,?,?)`,[IdObjetivoDS, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "ObjetivoPEENL eliminado exitosamente.",
      });

    });
    
   

   
  },
};
