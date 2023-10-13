const db = require("../config/db.js");



module.exports = {

getTipoUsuario: (req, res) => {
    
    

    const { TipoUsuario, IdEntidad,  IdApp } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    console.log(req.query); 
    console.log(req.body);

    if (!TipoUsuario || (/^[\s]*$/.test(TipoUsuario))) {
      error += " TipoUsuario,";
      contError++;
    }

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }
    if (!IdApp || (/^[\s]*$/.test(IdApp))) {
      error += " IdApp,";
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
    db.query(`CALL sp_Entidad_capturador_verificador(?,?,?)`,[TipoUsuario, IdEntidad, IdApp], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err,
        });

      }
      
let data = []
if(result.length){
  data=result[0]
}
      return res.status(200).send({
       data
      });

    });
  },

  getEntidadesRelacionadas: (req, res) => {
    db.query(`CALL sp_ListadoEntidadesUsadas()`,[], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err,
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
}