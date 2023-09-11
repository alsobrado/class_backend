const db = require("../config/db.js");

module.exports = {

//Crea Ficha Tecnica
  createFichaTecnica: (req, res) => {
    const FichaTecnica = req.body.FichaTecnica;
    const IdUsuarioCreador = req.body.CreadoPor;
    const IdMir = req.body.IdMir;
    const IdMa = req.body.IdMa;
    const Id = req.body.Id;
    const Estado = req.body.Estado;
    const Rol= req.body.Rol;

      db.query(`CALL sp_AgregarFichaTecnica('${FichaTecnica}', '${IdUsuarioCreador}', '${IdMir}', '${IdMa}', '${Id}', '${Estado}', '${Rol}')`, (err, result) => {
        if (err) {
          return res.status(500).send({
            error: "Error",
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
      const IdUsuario = req.body.IdUsuario;
      const IdEntidad = req.body.IdEntidad;
      const Rol = req.body.Rol;

      db.query(`CALL sp_ListadoFichaTecnica('${IdUsuario}', '${IdEntidad}') , '${Rol}')`, (err, result) => {

        if (err) {
          return res.status(500).send({
            error: `CALL sp_ListadoFichaTecnica('${IdUsuario}', '${IdEntidad}' , '${Rol}')`,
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