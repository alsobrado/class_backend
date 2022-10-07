const db = require("../config/db.js");

module.exports = {

  // LISTADO COLUMNAS
  getMIRId: (req, res) => {
    const Col = req.query.Col;
    const Descripcion = req.query.Descripcion;
    // const Col = req.body.Col;
    // const Descripcion = req.body.Descripcion;
    db.query(`CALL sp_IdPorColumna('${Col}','${Descripcion}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }
      if (result.length) {
        const data = result[0];
        console.log(data);
        if (data.error || null || data[0] == undefined) {
          return res.status(409).send({
            result: 'Sin coincidencias',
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

  
};
