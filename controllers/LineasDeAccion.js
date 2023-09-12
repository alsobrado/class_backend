
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createLineaDeAccion: (req, res) => {
   

    const { LineaDeAccion, CreadoPor,  Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!LineaDeAccion || (/^[\s]*$/.test(LineaDeAccion))) {
      error += " LineaDeAccion,";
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


    

    db.query(`CALL sp_AgregarLineaDeAccion(?,?,?)`,[LineaDeAccion, CreadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Linea de Accion creada exitosamente.",
      });

    });
  },

  //LISTADO COMPLETO
  getLineaDeAccionInfo: (req, res) => {
    db.query(`CALL sp_ListadoLineaDeAccion()`, (err, result) => {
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
  getLineaDeAccionDetail: (req, res) => {
    const IdLineaDeAccion = req.body.IdLineaDeAccion;
    db.query(`CALL sp_DetalleLineaDeAccion('${IdLineaDeAccion}')`, (err, result) => {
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
  modifyLineaDeAccion: (req, res) => {


    const { IdLineaDeAccion,NuevoLineaDeAccion, ModificadoPor,  Rol } = req.body;

    console.log(req.body);
    let contError = 0;
    let error = "Ingrese:";
    if (!IdLineaDeAccion || (/^[\s]*$/.test(IdLineaDeAccion))) {
      error += " IdLineaDeAccion,";
      contError++;
    }

    if (!NuevoLineaDeAccion || (/^[\s]*$/.test(NuevoLineaDeAccion))) {
      error += " NuevoLineaDeAccion,";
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

    db.query(`CALL  sp_ModificaLineaDeAccion(?,?,?,?)`,[IdLineaDeAccion, NuevoLineaDeAccion, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Linea de Accion eliminado exitosamente.",
      });

    });
   
    
    
  },

  //BORRADO LOGICO
  deleteLineaDeAccion: (req, res) => {
    
    

    const { IdLineaDeAccion, ModificadoPor,  Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdLineaDeAccion || (/^[\s]*$/.test(IdLineaDeAccion))) {
      error += " IdLineaDeAccion,";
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
 
     db.query(`CALL sp_BajaLogicaLineaDeAccion(?,?,?)`,[IdLineaDeAccion, ModificadoPor, Rol ], (err, result) => {
       if (err) {
         return res.status(500).send({
           error: err.sqlMessage,
         });
 
       }
 
       return res.status(201).send({
         message: "Linea de Accion eliminado exitosamente.",
       });
 
     });

    
  },
};
