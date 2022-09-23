

const db = require("../config/db.js");

module.exports = {
    //CREAR
    createPED: (req, res) => {
      const IdEje = req.body.IdEje;
      const IdTematicas = req.body.IdTematicas;
      const IdObjetivos = req.body.IdObjetivos;
      const IdEstrategias = req.body.IdEstrategias;
      const IdLineasDeAccion = req.body.IdLineasDeAccion;
      const IdObjetivosDS = req.body.IdObjetivosDS;
      const IdMetasODS = req.body.IdMetasODS;
      const IdEjesPND = req.body.IdEjesPND;
      const IdObjetivosPEENL = req.body.IdObjetivosPEENL;
      
        db.query(`CALL sp_AgregarPED('${IdEje}', '${IdTematicas}', '${IdObjetivos}', '${IdEstrategias}', '${IdLineasDeAccion}', '${IdObjetivosDS}', '${IdMetasODS}', '${IdEjesPND}', '${IdObjetivosPEENL}')`, (err, result) => {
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
      db.query(
        `CALL sp_EliminarPED('${IdPED}')`,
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
  