import { iVenta } from "./Cl_mVenta.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vPanaderia extends Cl_vGeneral {
  private btAgregarVenta: HTMLButtonElement;
  private divVentasRegistradas: HTMLDivElement;

  constructor() {
    super({ formName: "panaderia" });

    this.btAgregarVenta = this.crearHTMLButtonElement("btAgregarVenta", {
      onclick: () => this.agregarVenta(),
    });

    this.divVentasRegistradas = this.crearHTMLElement(
      "divVentasRegistradas",
      {
        type: tHTMLElement.CONTAINER,
        refresh: () => this.mostrarVentasRegistradas(),
      }
    ) as HTMLDivElement;
  }

  mostrarVentasRegistradas() {
    this.divVentasRegistradas.innerHTML = "";
    let ventas = this.controlador?.ventasRegistradas();

    if (!ventas) return;

    ventas.forEach((venta: iVenta) => {
      this.divVentasRegistradas.innerHTML += `
        <div class="venta-item">
          <p><strong>Producto:</strong> ${venta.producto}</p>
          <p><strong>Precio:</strong> $${venta.precio.toFixed(2)}</p>
          <p><strong>Hora:</strong> ${venta.hora}</p>
        </div>
      `;
    });
  }

  agregarVenta() {
    let producto = prompt("Ingrese el nombre del producto:");
    if (!producto) return;
    let precio = prompt("Ingrese el precio:");
    if (!precio) return;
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

        }
      
    });
  }
}
