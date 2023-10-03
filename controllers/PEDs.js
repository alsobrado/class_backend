const db = require("../config/db.js");

module.exports = {
  //CREAR
  createPED: (req, res) => {

    //const { IdEje, IdEjesPND, IdEstrategias, IdLineasDeAccion, IdMetasODS, IdObjetivos, IdObjetivosDS, IdObjetivosPEENL, IdTematicas } = req.body;

    const IdEje = req.body.IdEje;
    const IdEjesPND = req.body.IdEjePND;
    const IdEstrategias = req.body.IdEstrategias;
    const IdLineasDeAccion = req.body.IdLineasDeAccion;
    const IdMetasODS = req.body.IdMetasODS;
    const IdObjetivos = req.body.IdObjetivos;
    const IdObjetivosDS = req.body.IdObjetivosDS;
    const IdObjetivosPEENL = req.body.IdObjetivosPEENL;
    const IdTematicas = req.body.IdTematicas;
    
    let total =
      1 *
      IdEjesPND.length *
      1 *
      IdLineasDeAccion.length *
      IdMetasODS.length *
      1 *
      IdObjetivosDS.length *
      IdObjetivosPEENL.length *
      1;
    let counter = 0;
    let firstPromise = function postData() {
      
      return new Promise((resolve, reject) => {
        IdObjetivosPEENL.forEach((objetivoPEENL) => {
          IdEjesPND.forEach((ejePND) => {
            IdMetasODS.forEach((metaODS) => {
              IdObjetivosDS.forEach((ObjetivoDS) => {
                IdLineasDeAccion.forEach((LineaAccion) => {
                  console.log("IdEje: ",IdEje);
                  console.log("ejePND.Id: ",ejePND.Id);
                  console.log("IdEstrategias: ",IdEstrategias);
                  console.log("LineaAccion.Id: ",LineaAccion.Id);
                  console.log("metaODS.Id: ",metaODS.Id);
                  console.log("IdObjetivos: ",IdObjetivos);
                  console.log(" ObjetivoDS.Id: ", ObjetivoDS.Id);
                  console.log("objetivoPEENL.Id: ",objetivoPEENL.Id);
                  console.log("IdTematicas: ",IdTematicas);
                  db.query(
                    `CALL sp_AgregarPED(?,?,?,?,?,?,?,?,?)`, [IdEje, ejePND.Id, IdEstrategias, LineaAccion.Id, metaODS.Id, IdObjetivos, ObjetivoDS.Id, objetivoPEENL.Id, IdTematicas],

                    (err, result) => {
                      console.log("r: ",result);
                      console.log("e: ", err);
                      if (result[0][0].error == undefined) {
                        counter = counter + 1;
                        if (counter == total) {
                          resolve(counter)
                        }
                      } else {
                        reject("error")
                      }
                    }
                  );
                });
              });
            });
          });
        });

      })
    }


    firstPromise().then(r => {
      if (r == total) {
        return res.status(200).send({
          result: "Registros añadidos con éxito.",
        });
      }

    }).catch(e => {
      return res.status(409).send({
        error: "Hubo un problema con el registro de los datos.",
      });
    })


  },

  // DETALLE POR ID
  getPEDDetail: (req, res) => {
    const PEDId = req.body.PEDId;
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

  // LISTADO COLUMNAS
  getPEDColumns: (req, res) => {
    const Col = req.query.Col;
    const Id = req.query.Id;
    // const Col = req.body.Col;
    // const Id = req.body.Id;

    db.query(`CALL sp_ListadoColumnasPED('${Col}','${Id}')`, (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });
      }
      if (result.length) {
        const data = result[0];
        if (data[0].error) {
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
    const Rol = req.body.Rol;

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
        `CALL sp_ModificaPED('${pedId}','${NuevoPED}','${IdUsuarioModificador}','${Rol}')`,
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
   

    const { IdPED, ModificadoPor, Rol } = req.body;

    let contError = 0;
    let error = "Ingrese:";
    if (!IdPED || (/^[\s]*$/.test(IdPED))) {
      error += " IdPED,";
      contError++;
    }
    if (!ModificadoPor || (/^[\s]*$/.test(ModificadoPor))) {
      error += " Modificador,";
      contError++;
    }
    
    if (!Rol || (/^[\s]*$/.test(Rol))) {
      error += " Rol,";
      contError++;
    }

    // Elimina la última coma si existe
    error = error.endsWith(',') ? error.slice(0, -1) : error;
    //Remplaza la ultima coma por un " y "
    error = error.replace(/,([^,]*)$/, ' y$1');
    if (contError != 0) {

      return res.status(400).send({
        error: error,
      });
    }

    db.query(`CALL sp_EliminarPED(?,?,?)`,[IdPED, ModificadoPor, Rol ], (err, result) => {
      if (err) {
        return res.status(500).send({
          error: err.sqlMessage,
        });

      }

      return res.status(201).send({
        message: "Entidad borrada exitosamente.",
      });

    });
  }
};
