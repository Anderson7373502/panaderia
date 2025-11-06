import Cl_mVenta from "./Cl_mVenta.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    agregarVenta({ ventaData, callback, }) {
        this.modelo.agregarVenta({
            venta: new Cl_mVenta(ventaData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    ventasRegistradas() {
        return this.modelo.listar();
    }
}
