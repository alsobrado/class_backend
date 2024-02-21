const ExcelJS = require('exceljs');

async function crearArchivoExcel(req) {
    const datos = req.body.objeto;
    //console.log(datos);

    if (datos && datos.length > 0) {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Hoja 1');

        const columnas = Object.keys(datos[0]);

        

        
        // const columnasConfig = columnas.map((columna) => ({
        //     header: columna,
        //     key: columna,
        //     width: 40,
        //     style: {
        //         font: {  size: 11 },
        //         alignment: { vertical: 'middle',  },
               
        //     }
        // }));

        const columnasConfig = columnas.map((columna) => ({
            header: columna,
            key: columna,
            width: 40,
            style: {
                font: { size: 11 }, // Establecer bold en falso de forma predeterminada
                alignment: { vertical: 'middle', horizontal: 'left' },
            },
        }));
       
        worksheet.columns = columnasConfig;



        datos.forEach((dato) => {
            const fila = {};
            columnas.forEach((columna) => {
                fila[columna] = dato[columna] || '';
            });
            worksheet.addRow(fila);
        });

        // Obtener el buffer de datos
        const buffer = await workbook.xlsx.writeBuffer();
        return buffer;
    } else {
        throw new Error('No se proporcionaron datos para crear el archivo Excel.');
    }
}

module.exports = {
    crearArchivoExcel
};