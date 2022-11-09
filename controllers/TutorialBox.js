const { now } = require("moment");
const db = require("../config/db.js");

module.exports = {
  consultaTutorialBox: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
    db.query(`CALL sp_ConsultaTutorialBox('${IdUsuario}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: "Error",
        });
      }

      return res.status(200).send({
        data: result[0][0],
      });
    });
  },

  creaTutorialBox: (req, res) => {
    const IdUsuario = req.body.IdUsuario;
    const Inicio = req.body.Inicio;
    const MIR = req.body.MIR;
    const MIRTab = req.body.MIRTabs;
    const MetaAnual = req.body.MetaAnual;
    const MetaAnualTab = req.body.MetaAnualTabs;
    const FichaTecnica = req.body.FichaTecnica;
    const ActividadInst = req.body.ActividadesInst;
    const Notificacion = req.body.Notificaciones;
    const Configuracion = req.body.Configuracion;
    const Usuarios = req.body.Usuarios;

    db.query(
      `CALL sp_AgregaTutorialBox('${IdUsuario}', '${Inicio}', '${MIR}', '${MIRTab}',
        '${MetaAnual}', '${MetaAnualTab}','${FichaTecnica}', '${ActividadInst}','${Notificacion}',
         '${Configuracion}', '${Usuarios}')`,
      (err, result) => {
        if (err) {
          return res.status(500).send({
            error: "Error",
          });
        }

        return res.status(200).send({
            data: result[0][0],
        });
      }
    );
  },
};
