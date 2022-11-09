const db = require("../config/db.js");



module.exports = {
  //CREAR
  //Pendiente agregar validacion
  createMetaAnual: (req, res) => {
    const IdMir = req.body.IdMir;
    const Estado = req.body.Estado;
    const MetaAnual = req.body.MetaAnual ;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Id = req.body.Id;
    
    //const FechaModificacion = req.body.FechaModificacion;
    
    console.log(res);
    if (MetaAnual == null || /^[\s]*$/.test(MetaAnual)) {
      return res.status(409).send({
        error: "Ingrese Meta Anual valida",
      });

    } else {
      db.query(`CALL sp_AgregarMetaAnual('${MetaAnual}', '${IdUsuarioCreador}', '${IdMir}', '${Estado}', '${Id}' )`, (err, result) => {
        console.log(err);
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
  getListaMetaAnual: (req, res) => {
    const IdUsuario = req.query.IdUsuario;
      const IdInstitucion = req.query.IdInstitucion;
      console.log(req.query);
      db.query(`CALL sp_ListadoMetaAnual('${IdUsuario}', '${IdInstitucion}')`, (err, result) => {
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
          console.log(result);
          return res.status(409).send({
            error: "¡Sin Información!",
          });
        }
      });
  },
  
  getMetaAnualDetail: (req, res) => {
    const idMA = req.body.IdMetaAnual;


    if (idMA == null || /^[\s]*$/.test(idMA)) {
            return res.status(409).send({
                error: "Ingrese  Id MIR",
      })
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
    
    db.query(
      `CALL sp_BajaLogicaMetaAnual('${Id}', '${IdUsuarioModificador}')`,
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

}

 