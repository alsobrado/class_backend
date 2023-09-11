
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createDimensionDelIndicador: (req, res) => {
    const DimensionDelIndicador = req.body.DimensionDelIndicador;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (DimensionDelIndicador == null || /^[\s]*$/.test(DimensionDelIndicador)) {
      return res.status(409).send({
        error: "Ingrese Dimension Del Indicador",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarDimensionDelIndicador('${DimensionDelIndicador}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getDimensionDelIndicadorInfo: (req, res) => {
    db.query(`CALL sp_ListadoDimensionDelIndicador()`, (err, result) => {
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
  getDimensionDelIndicadorDetail: (req, res) => {
    const IdDimensionDelIndicador = req.body.IdDimensionDelIndicador;
    db.query(`CALL sp_DetalleDimensionDelIndicador('${IdDimensionDelIndicador}')`, (err, result) => {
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
  modifyDimensionDelIndicador: (req, res) => {
    const IdDimensionDelIndicador = req.body.IdDimensionDelIndicador;
    const NuevoDimensionDelIndicador = req.body.NuevoDimensionDelIndicador;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (IdDimensionDelIndicador == null || /^[\s]*$/.test(IdDimensionDelIndicador)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoDimensionDelIndicador == null || /^[\s]*$/.test(NuevoDimensionDelIndicador)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Dimension Del Indicador",
      });
    } else {
      db.query(
        `CALL sp_ModificaDimensionDelIndicador('${IdDimensionDelIndicador}','${NuevoDimensionDelIndicador}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteDimensionDelIndicador: (req, res) => {
    
    const IdDimensionDelIndicador = req.body.IdDimensionDelIndicador;
    const IdUsuarioModificador = req.body.IdUsuarioModificador;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaDimensionDelIndicador('${IdDimensionDelIndicador}', '${IdUsuarioModificador}', '${Rol}')`,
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
