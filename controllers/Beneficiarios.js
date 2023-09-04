
const db = require("../config/db.js");



module.exports = {
  //CREAR
  createBeneficiario: (req, res) => {
    const Beneficiario = req.body.Beneficiario;
    const IdUsuarioCreador = req.body.CreadoPor;
    const Rol= req.body.Rol;

    if (Beneficiario == null || /^[\s]*$/.test(Beneficiario)) {
      return res.status(409).send({
        error: "Ingrese Beneficiario",
      });
    } else if (Rol == null || /^[\s]*$/.test(Rol)) {
      return res.status(409).send({
        error: "Ingrese Rol",
      });
    } else {
      db.query(`CALL sp_AgregarBeneficiario('${Beneficiario}', '${IdUsuarioCreador}', '${Rol}')`, (err, result) => {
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
  getBeneficiarioInfo: (req, res) => {
    db.query(`CALL sp_ListadoBeneficiario()`, (err, result) => {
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
  getBeneficiarioDetail: (req, res) => {
    const BeneficiarioId = req.body.IdBeneficiario;
    db.query(`CALL sp_DetalleBeneficiario('${BeneficiarioId}')`, (err, result) => {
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
  modifyBeneficiario: (req, res) => {
    const BeneficiarioId = req.body.IdBeneficiario;
    const NuevoBeneficiario = req.body.NuevoBeneficiario;
    const IdUsuarioModificador = req.body.ModificadoPor;
    const Rol = req.body.Rol;

    if (BeneficiarioId == null || /^[\s]*$/.test(BeneficiarioId)) {
      return res.status(409).send({
        error: "Ingrese Id",
      });
    }
    
    if (NuevoBeneficiario == null || /^[\s]*$/.test(NuevoBeneficiario)) {
      return res.status(409).send({
        error: "Ingrese Nuevo Beneficiario",
      });
    } else {
      db.query(
        `CALL sp_ModificaBeneficiario('${BeneficiarioId}','${NuevoBeneficiario}','${IdUsuarioModificador}','${Rol}')`,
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
  deleteBeneficiario: (req, res) => {
    
    const IdBeneficiario = req.body.IdBeneficiario;
    const IdUsuarioModificador = req.body.IdUser;
    const Rol= req.body.Rol;

    db.query(
      `CALL sp_BajaLogicaBeneficiario('${IdBeneficiario}', '${IdUsuarioModificador}', '${Rol}')`,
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
