
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createObjetivo: (req, res) => {
    

    const { Objetivo, CreadoPor, Rol } = req.body;
    console.log("info:", req.body);
    let contError = 0;
    let error = "Ingrese:";
    if (!Objetivo || (/^[\s]*$/.test(Objetivo))) {
      error += " Objetivo,";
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

    db.query(`CALL sp_AgregarObjetivo(?,?,?)`,[Objetivo, CreadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Objetivo creada exitosamente.",
      });

    });
  
  

    
  },

  //LISTADO COMPLETO
  getObjetivoInfo: (req, res) => {
    db.query(`CALL sp_ListadoObjetivos()`, (err, result) => {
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
  getObjetivoDetail: (req, res) => {
    const ObjetivoId = req.body.IdObjetivo;
    db.query(`CALL sp_DetalleObjetivo('${ObjetivoId}')`, (err, result) => {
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
  modifyObjetivo: (req, res) => {



    const { IdObjetivo,NuevoObjetivo, ModificadoPor,  Rol } = req.body;
    let contError = 0;
    let error = "Ingrese:";
    if (!IdObjetivo || (/^[\s]*$/.test(IdObjetivo))) {
      error += " IdObjetivo,";
      contError++;
    }

    if (!NuevoObjetivo || (/^[\s]*$/.test(NuevoObjetivo))) {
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

    db.query(`CALL sp_ModificaObjetivo(?,?,?,?)`,[IdObjetivo,NuevoObjetivo, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Objetivo modificado exitosamente.",
      });

    });




  
  },

  //BORRADO LOGICO
  deleteObjetivo: (req, res) => {
    
    const IdObjetivo = req.body.IdObjetivo;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaObjetivo('${IdObjetivo}', '${IdUsuarioModificador}', '${Rol}')`,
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
