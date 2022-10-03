

const db = require("../config/db.js");

module.exports = {
    //CREAR
    createPED: (req, res) => {
      const IdEje = req.body.IdEje;
      const IdEjesPND = req.body.IdEjePND;
      const IdEstrategias = req.body.IdEstrategias;
      const IdLineasDeAccion = req.body.IdLineasDeAccion;
      const IdMetasODS = req.body.IdMetasODS;
      const IdObjetivos = req.body.IdObjetivos;
      const IdObjetivosDS = req.body.IdObjetivosDS;
      const IdObjetivosPEENL = req.body.IdObjetivosPEENL;
      const IdTematicas = req.body.IdTematicas;
      
        db.query(`CALL sp_AgregarPED('${IdEje}', '${IdEjesPND}', '${IdEstrategias}', '${IdLineasDeAccion}', '${IdMetasODS}', '${IdObjetivos}', '${IdObjetivosDS}', '${IdObjetivosPEENL}', '${IdTematicas}')`, (err, result) => {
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
  
    // DETALLE POR ID
    getPEDDetail: (req, res) => {
      const PEDId = req.body.Id;
      db.query(`CALL sp_DetallePED('${PEDId}')`, (err, result) => {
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
    getPEDInfo: (req, res) => {
      db.query(`CALL sp_ListadoPED()`, (err, result) => {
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
  
    //MODIFICA POR ID
    modifyPED: (req, res) => {
      const pedId = req.body.IdPED;
      const NuevoPED = req.body.NuevoPED;
      const IdUsuarioModificador = req.body.ModificadoPor;
  
      if (pedId == null || /^[\s]*$/.test(pedId)) {
        return res.status(409).send({
          error: "Ingrese Id",
        });
      }
      
      if (NuevoPED == null || /^[\s]*$/.test(NuevoPED)) {
        return res.status(409).send({
          error: "Ingrese Nuevo PED",
        });
      } else {
        db.query(
          `CALL sp_ModificaPED('${pedId}','${NuevoPED}','${IdUsuarioModificador}')`,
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
    deletePED: (req, res) => {
      const IdPED = req.body.Id;
      const IdUsuarioModificador = req.body.ModificadoPor;
      db.query(
        `CALL sp_EliminarPED('${IdPED}','${IdUsuarioModificador}')`,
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
  