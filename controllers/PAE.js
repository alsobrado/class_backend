
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createPAE: (req, res) => {
    const Id = req.body.Id;
    const Anio= req.body.Anio;
    const Numero = req.body.Numero;
    const Nombre = req.body.Nombre;
    const Ruta = req.body.Ruta;
    const CreadoPor = req.body.CreadoPor;
    const Rol = req.body.Rol;
    //console.log(`CALL sp_AgregarPAE('${Id}', '${Anio}', '${Numero}', '${Nombre}', '${Ruta}', '${CreadoPor}', '${Rol}' )`)
    db.query(`CALL sp_AgregarPAE('${Id}', '${Anio}', '${Numero}', '${Nombre}', '${Ruta}', '${CreadoPor}', '${Rol}' )`, (err, result) => {
    if (err) {
        return res.status(500).send({
        error: `CALL sp_AgregarPAE('${Id}', '${Anio}', '${Numero}', '${Nombre}', '${Ruta}', '${CreadoPor}', '${Rol}' )`,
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



  getAniosPae: (req, res) => {
    const Anio= req.body.Anio || req.query.Anio;
    console.log(`CALL sp_DetalleAnioPae('${Anio}')`)
    db.query(
      `CALL sp_DetalleAnioPae('${Anio}')`,
      (err, result) => {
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
      }
    );
  },

  getNumeroPae: (req, res) => {
    const Anio= req.body.Anio || req.query.Anio;
    const Numero= req.body.Anio || req.query.Numero;
    
    db.query(
      `CALL sp_DetalleNumeroPae('${Anio}', '${Numero}' )`,
      (err, result) => {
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
      }
    );
  },

  getListaPae: (req, res) => {
    const Anio= req.body.Anio || req.query.Anio;
    const Numero= req.body.Anio || req.query.Numero;
    
    db.query(
      `CALL sp_DetallePae()`,
      (err, result) => {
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
      }
    );
  },

};
