import Cl_mVenta, { iVenta } from "./Cl_mVenta.js";
import Cl_mPanaderia from "./Cl_mPanaderia.js";
import Cl_vPanaderia from "./Cl_vPanaderia.js";

export default class Cl_controlador {
  public modelo: Cl_mPanaderia;
  public vista: Cl_vPanaderia;

  constructor(modelo: Cl_mPanaderia, vista: Cl_vPanaderia) {
    this.modelo = modelo;
    this.vista = vista;
  }

  agregarVenta({
    ventaData,
    callback,
  }: {
    ventaData: iVenta;
    callback: Function;
  }): void {
    this.modelo.agregarVenta({
      venta: new Cl_mVenta(ventaData),
      callback: (error: string | false) => {
        callback(error);
      },
    });
  }

  ventasRegistradas(): iVenta[] {
    return this.modelo.listar();
  }
}
