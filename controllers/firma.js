const db = require("../config/db.js");


module.exports = {
  //detalle ficha tecnica
  getRFC: (req, res) => {
    const IdUsuario = req.body.IdUsuario;
    db.query(`CALL DocCentral.sp_ObtenRfc('${IdUsuario}')`, (err, result) => {
      console.log(err);
      console.log(result);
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
};
