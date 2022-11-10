const db = require("../config/db.js");

module.exports = {

//LISTADO COMPLETO
getListaFichaTecnica: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
      const IdInstitucion = req.query.IdInstitucion;
      console.log(req.query);
      db.query(`sp_ListadoFichaTecnica('${IdUsuario}', '${IdInstitucion}')`, (err, result) => {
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