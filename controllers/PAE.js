const { now } = require("moment");
const db = require("../config/db.js");

module.exports = {
  
//LISTADO COMPLETO
getListaPAE: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
      
     const Rol =req.query.Rol
     
      db.query(`CALL sp_ListadoPAE()`, (err, result) => {

        if (err) {
          return res.status(500).send({
            error: err,
          });
        }
  
        if (result.length ) {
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