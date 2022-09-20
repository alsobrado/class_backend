const db = require("../config/db.js");

module.exports = {
  // DETALLE POR ID
  getDetallesUsuario: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    db.query(`CALL sp_DetalleUsuario('${IdUsuario}')`, (err, result) => {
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
  // Listado Usuarios
  getListadoUsuarios: (req, res) => {
    db.query(`CALL sp_ListadoUsuarios()`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }
      if (result.length) {
        const data = result[0];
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
  // Existe Usuario
  existeUsuario: (req, res) => {
    const NombreUsuario = req.body.NombreUsuario;
    const CorreoElectronico = req.body.CorreoElectronico;

    db.query(
      `CALL sp_ExisteUsuario('${NombreUsuario}','${CorreoElectronico}')`,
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
  // Agregar Usuario
  registrarUsuario: (req, res) => {
    const IdUsuarioCentral = req.body.IdUsuarioCentral;
    const IdInstitucion = req.body.IdInstitucion;
    const Cargo = req.body.Cargo;
    const Telefono = req.body.Telefono;
    const Celular = req.body.Celular;
    const CreadoPor = req.body.CreadoPor;
    const IdRol = req.body.IdRol;



    db.query(
      `CALL sp_AgregarUsuario('${IdUsuarioCentral}','${IdInstitucion}','${Cargo}','${Telefono}','${Celular}','${CreadoPor}', '${IdRol}')`,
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
};
