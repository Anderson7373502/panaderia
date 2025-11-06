export default class Cl_mPanaderia {
    constructor() {
        this.ventas = [];
    }
    agregarVenta({ venta, callback, }) {
        // Validar que la venta no tenga errores
        let error = venta.error();
        if (error) {
            callback(error);
            return;
        }
        // Validar que no se repita producto y hora exacta
        let existe = this.ventas.find((v) => v.producto === venta.producto && v.hora === venta.hora);
        if (existe) {
            callback("Ya existe una venta del mismo producto a la misma hora.");
            return;
        }
        this.ventas.push(venta);
        callback(false);
    }
    listar() {
        let lista = [];
        this.ventas.forEach((venta) => {
            lista.push(venta.toJSON());
        });
        return lista;
    }
}
