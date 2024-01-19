const db = require("../config/db.js");
module.exports = {

    getInfoTablaConfiguracion: (req, res) => {

        const tabla = req.body.tabla;

        console.log(tabla);
        db.query(`CALL spx_fulltable_configuration('${tabla}')`, (err, result) => {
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

}