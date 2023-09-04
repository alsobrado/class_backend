
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createMetaODS: (req, res) => {
    const MetaODS = req.body.MetaODS;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;
    if (MetaODS == null || /^[\s]*$/.test(MetaODS)) {
      return res.status(409).send({
        error: "Ingrese Meta ODS",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarMetaODS('${MetaODS}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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

  //LISTADO COMPLETO
  getMetaODSInfo: (req, res) => {
    db.query(`CALL sp_ListadoMetaODS()`, (err, result) => {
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
    });
  },

  // DETALLE POR ID
  getMetaODSDetail: (req, res) => {
    const MetaODSId = req.body.IdMetaODS;
    db.query(`CALL sp_DetalleMetaODS('${MetaODSId}')`, (err, result) => {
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

  //MODIFICA POR ID
  modifyMetaODS: (req, res) => {
    const MetaODSId = req.body.IdMetaODS;
    const NuevoMetaODS = req.body.NuevoMetaODS;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (MetaODSId == null || /^[\s]*$/.test(MetaODSId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoMetaODS == null || /^[\s]*$/.test(NuevoMetaODS)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Meta ODS",
      });
    } else {
      db.query(
        `CALL sp_ModificaMetaODS('${MetaODSId}','${NuevoMetaODS}','${IdUsuarioModificador}' ,'${Rol}')`,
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
    }
  },

  //BORRADO LOGICO
  deleteMetaODS: (req, res) => {
    
    const IdMetaODS = req.body.IdMetaODS;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaMetaODS('${IdMetaODS}', '${IdUsuarioModificador}', '${Rol}')`,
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
