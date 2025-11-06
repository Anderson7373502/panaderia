import { iVenta } from "./Cl_mVenta.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vPanaderia extends Cl_vGeneral {
  private btAgregarVenta: HTMLButtonElement;
  private tbodyVentas: HTMLTableSectionElement;

  constructor() {
    super({ formName: "panaderia" });

    this.btAgregarVenta = this.crearHTMLButtonElement("btAgregarVenta", {
      onclick: () => this.agregarVenta(),
    });

    // Apuntar al tbody de la tabla
    this.tbodyVentas = this.crearHTMLElement("divVentasRegistradas", {
      type: tHTMLElement.CONTAINER,
      refresh: () => this.mostrarVentasRegistradas(),
    }) as HTMLTableSectionElement;
  }

  mostrarVentasRegistradas() {
    this.tbodyVentas.innerHTML = "";
    let ventas = this.controlador?.ventasRegistradas();
    if (!ventas) return;

    ventas.forEach((venta: iVenta) => {
      this.tbodyVentas.innerHTML += `
        <tr>
          <td>${venta.producto}</td>
          <td>$${venta.precio.toFixed(2)}</td>
          <td>${venta.hora}</td>
        </tr>
      `;
    });
  }

  agregarVenta() {
    let producto = prompt("Ingrese el nombre del producto:");
    if (!producto) return;

    let precioStr = prompt("Ingrese el precio:");
    if (!precioStr) return;
    let precio = parseFloat(precioStr);
    if (isNaN(precio)) return;

    let hora = prompt("Ingrese la hora:");
    if (!hora) return;

    this.controlador!.agregarVenta({
      ventaData: {
        producto: producto,
        precio: precio,
        hora: hora,
      },
      callback: (error: string | false) => {
        if (error) alert(error);
        this.refresh();
      },
    });
  }
}

