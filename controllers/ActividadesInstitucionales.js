const { now } = require("moment");
const db = require("../config/db.js");

module.exports = {


    getListaActividadInstitucional: (req, res) => {
        const IdUsuario = req.query.IdUsuario;
        const IdIEntidad = req.query.IdEntidad;
         const Rol =req.query.Rol
         
          db.query(`CALL spx_ListadoActividadInstitucional('${IdUsuario}', '${IdIEntidad}' , '${Rol}')`, (err, result) => {
            
            if (err) {
              return res.status(500).send({
                error: err,
              });
            }
            
            if (result.length ) {
              const data = result[0];
              console.log(data);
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