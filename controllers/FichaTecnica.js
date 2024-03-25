const db = require("../config/db.js");

module.exports = {

//Crea Ficha Tecnica
  createFichaTecnica: (req, res) => {
  
    //const IdEntidad = req.body.IdEntidad;

    const {FichaTecnica,  CreadoPor, IdMir, IdMa, Id, Estado, Rol, IdEntidad } = req.body;
  
    let contError = 0;
    let error = "Ingrese:";
    
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
      contError++;
    }

    if (!IdMa || (/^[\s]*$/.test(IdMa))) {
      error += " IdMa,";
      contError++;
    }

    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }

    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }



      db.query(`CALL sp_AgregarFichaTecnica('${FichaTecnica}', '${CreadoPor}', '${IdMir}', '${IdMa}', '${Id}', '${Estado}', '${Rol}', '${IdEntidad}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
          });
        }
        if (result.length) {
          const data = result[0][0];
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


  createGenericFT: (req, res) => {
  
    //const IdEntidad = req.body.IdEntidad;

    const {FichaTecnica,  CreadoPor, IdMir, IdMa, Id, Estado, Rol, IdEntidad } = req.body;
  
    let contError = 0;
    let error = "Ingrese:";
    
    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
      contError++;
    }

    if (!IdMa || (/^[\s]*$/.test(IdMa))) {
      error += " IdMa,";
      contError++;
    }

    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }

    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    if (!IdEntidad || (/^[\s]*$/.test(IdEntidad))) {
      error += " IdEntidad,";
      contError++;
    }

    const nombreProcedimiento = `spx_AgregarFT_${Rol}`;

      db.query(`CALL ${nombreProcedimiento}('${FichaTecnica}', '${CreadoPor}', '${IdMir}', '${IdMa}', '${Id}', '${Estado}', '${Rol}', '${IdEntidad}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
          });
        }
        if (result.length) {
          const data = result[0][0];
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

//detalle ficha tecnica
  getFichaTecnicaDetail: (req, res) => {
    const idFichaTecnica = req.body.IdFichaTecnica;
    db.query(`CALL sp_DetalleFichaTecnica('${idFichaTecnica}')`, (err, result) => {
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
getListaFichaTecnica: (req, res) => {
      const IdUsuario = req.query.IdUsuario;
      const IdEntidad = req.query.IdEntidad;
      const Rol = req.query.Rol;
      const Estado = req.query.Estado

      db.query(`CALL sp_ListadoFichaTecnica('${IdUsuario}', '${IdEntidad}' , '${Rol}', '${Estado}')`, (err, result) => {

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
  }
}