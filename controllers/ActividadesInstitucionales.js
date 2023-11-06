const { now } = require("moment");
const db = require("../config/db.js");

module.exports = {

  createActividadInstitucional: (req, res) => {

    //const IdEntidad = req.body.IdEntidad;

    const { ActividadInstitucional, CreadoPor, IdMir, IdMa, IdFT,Id, Estado, Rol } = req.body;
    console.log(req.body);
    let contError = 0;
    let error = "Ingrese:";

    if (!CreadoPor || (/^[\s]*$/.test(CreadoPor))) {
      error += " CreadoPor,";
      contError++;
    }

    if (!IdMir || (/^[\s]*$/.test(IdMir))) {
      error += " IdMir,";
      contError++;
    }

    if (!IdMa || (/^[\s]*$/.test(IdMa))) {
      error += " IdMa,";
      contError++;
    }

    if (!IdFT || (/^[\s]*$/.test(IdMa))) {
      error += " IdMa,";
      contError++;
    }

    if (!Estado || (/^[\s]*$/.test(Estado))) {
      error += " Estado,";
      contError++;
    }

    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }



    db.query(`CALL spx_AgregarActividadInstitucional('${ActividadInstitucional}', '${CreadoPor}', '${IdMir}', '${IdMa}', '${IdFT}', '${Id}', '${Estado}', '${Rol}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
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
  getListaActividadInstitucional: (req, res) => {
    const IdUsuario = req.body.IdUsuario;
    const IdIEntidad = req.body.IdEntidad;
    const Rol = req.body.Rol


    db.query(`CALL spx_ListaActividadesInstitucionales('${IdUsuario}', '${IdIEntidad}' , '${Rol}')`, (err, result) => {

      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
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
  },

  getActividadInstitucionalDetail: (req, res) => {
    const IdAI = req.body.IdAI;
    db.query(`CALL spx_DetalleActividadInstitucional(?)`, [IdAI], (err, result) => {
      if (err) {

        return res.status(500).send({
          error: err.sqlMessage,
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

  deleteActividadInstitucional: (req, res) => {


    const { Id, ModificadoPor, Rol } = req.body;


    db.query(
      `CALL spx_BajaLoficaActividadInstitucional(?,?,?)`, [Id, ModificadoPor, Rol],
      (err, result) => {
        if (err) {
          return res.status(500).send({
            error: err.sqlMessage,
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



}