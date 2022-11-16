const db = require("../config/db.js");

module.exports = {

//Crea Ficha Tecnica
  createFichaTecnica: (req, res) => {
    //console.log(req.body);
    //console.log(req.query);
    const IdMir = req.body.IdMir;
    const IdMa = req.body.IdMa;
    const FichaTecnica = req.body.FichaTecnica ;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Id = req.body.Id;
    
      db.query(`CALL sp_AgregarFichaTecnica('${FichaTecnica}', '${IdUsuarioCreador}', '${IdMir}', '${IdMa}', '${Id}' )`, (err, result) => {
        console.log(err);
        console.log(result)
        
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

//detalle ficha tecnica
  getFichaTecnicaDetail: (req, res) => {
    const idFT = req.body.IdFichaTecnica;


    if (idFT == null || /^[\s]*$/.test(idFT)) {
            return res.status(409).send({
                error: "Ingrese Id Ficha Tecnica",
      })
    } else {
    db.query(`CALL sp_DetalleFichaTecnica('${idFT}')`, (err, result) => {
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


//LISTADO COMPLETO
getListaFichaTecnica: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
      const IdInstitucion = req.query.IdInstitucion;
      console.log(req.body);

      db.query(`CALL sp_ListadoFichaTecnica('${IdUsuario}', '${IdInstitucion}')`, (err, result) => {
        
        console.log(err);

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
            
          console.log(result);
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      });
  }
}