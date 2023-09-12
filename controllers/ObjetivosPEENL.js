
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createObjetivoPEENL: (req, res) => {

    const { ObjetivoPEENL, CreadoPor, Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!ObjetivoPEENL || (/^[\s]*$/.test(ObjetivoPEENL))) {
      error += " ObjetivoPEENL,";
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


    db.query(`CALL sp_AgregarObjetivoPEENL(?,?,?)`,[ObjetivoPEENL, CreadoPor, Rol ], (err, result) => {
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
  getObjetivoPEENLInfo: (req, res) => {
    db.query(`CALL sp_ListadoObjetivoPEENL()`, (err, result) => {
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
  getObjetivoPEENLDetail: (req, res) => {


    const { ObjetivoPEENLId, Rol } = req.body;

    
    db.query(`CALL sp_DetalleObjetivoPEENL(?)`,[ObjetivoPEENLId], (err, result) => {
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
  modifyObjetivoPEENL: (req, res) => {
    
    
   

    const { IdObjetivoPEENL, NuevoObjetivoPEENL, ModificadoPor,  Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdObjetivoPEENL || (/^[\s]*$/.test(IdObjetivoPEENL))) {
      error += " IdObjetivoPEENL,";
      contError++;
    }

    if (!NuevoObjetivoPEENL || (/^[\s]*$/.test(NuevoObjetivoPEENL))) {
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


    

    db.query(`CALL sp_ModificaObjetivoPEENL(?,?,?,?)`,[IdObjetivoPEENL, NuevoObjetivoPEENL, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "ObjetivoPEENL modificado exitosamente.",
      });

    });
  },

  //BORRADO LOGICO
  deleteObjetivoPEENL: (req, res) => {
    
    const { IdObjetivoPEENL, ModificadoPor,  Rol } = req.body;
    let contError = 0;
    let error = "Ingrese:";
    if (!IdObjetivoPEENL || (/^[\s]*$/.test(IdObjetivoPEENL))) {
      error += " IdObjetivoPEENL,";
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

    db.query(`CALL sp_BajaLogicaObjetivoPEENL(?,?,?)`,[IdObjetivoPEENL, ModificadoPor, Rol ], (err, result) => {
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
