const db = require("../config/db.js");

module.exports = {
  //CREAR
  //Pendiente agregar validacion
  createMetaAnual: (req, res) => {
    const IdMir = req.body.IdMir;
    const Estado = req.body.Estado;
    const MetaAnual = req.body.MetaAnual;
    const CreadoPor = req.body.CreadoPor;
    const Id = req.body.Id;
    const Rol= req.body.Rol;
    const IdEntidad = req.body.IdEntidad;
    db.query(
      `CALL sp_AgregarMetaAnual('${MetaAnual}', '${CreadoPor}', '${IdMir}', '${Estado}', '${Id}', '${Rol}', '${IdEntidad}')`,
      (err, result) => {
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
      }
    );
  },

  //LISTADO COMPLETO
  getListaMetaAnual: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    const IdEntidad = req.query.IdEntidad;
    const Rol = req.query.Rol;
    db.query(
      `CALL sp_ListadoMetaAnual('${IdUsuario}', '${IdEntidad}' , '${Rol}')`,
      (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err,
          });
        }

        if (result.length) {
          console.log(result[0]);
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

  getMetaAnualDetail: (req, res) => {
    const idMA = req.body.IdMetaAnual;

    if (idMA == null || /^[\s]*$/.test(idMA)) {
      return res.status(409).send({
        error: "Ingrese  Id MA",
      });
    } else {
      db.query(`CALL sp_DetalleMetaAnual('${idMA}')`, (err, result) => {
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

  //BORRADO LOGICO
  deleteMetaAnual: (req, res) => {
    const Id = req.body.IdMA;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaMetaAnual('${Id}', '${IdUsuarioModificador}', '${Rol}')`,
      (err, result) => {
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
            result: data,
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
