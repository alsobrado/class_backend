const db = require("../config/db.js");

module.exports = {

    //LISTADO COMPLETO
  getListaTrazabilidad: (req, res) => {
    const Id = req.query.Id;
    
   
    db.query(
      `CALL spx_ListaTrazabilidad('${Id}')`,
      (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
          });
        }

        if (result.length) {
            const data = result[0];
            //console.log("data: ",data);
            return res.status(200).send({
              data,
            });
        } else {
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      }
    );
  },
}