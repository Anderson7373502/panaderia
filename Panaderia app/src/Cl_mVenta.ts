import { validarFormatoHora } from "./tools/date.tools.js";
import { validarSoloLetrasYEspacios, capitalizarTexto } from "./tools/string.tools.js";
import { validarPrecio } from "./tools/number.tools.js";

export interface iVenta {
  producto: string;
  precio: number;
  hora: string;
}

export default class Cl_mVenta {
  private _producto: string = "";
  private _precio: number = 0;
  private _hora: string = "";

  constructor({
    producto,
    precio,
    hora,
  }: {
    producto: string;
    precio: number;
    hora: string;
  }) {
    this.producto = producto;
    this.precio = precio;
    this.hora = hora;
  }

  set producto(producto: string) {
    this._producto = capitalizarTexto(producto.trim());
  }

  get producto(): string {
    return this._producto;
  }

  set precio(precio: number) {
    this._precio = precio;
  }

  get precio(): number {
    return this._precio;
  }

  set hora(hora: string) {
    this._hora = hora.trim();
  }

  get hora(): string {
    return this._hora;
  }

  error(): string | false {
    // Validar producto (solo letras y espacios)
    if (this._producto.length === 0) {
      return "El nombre del producto no puede estar vacío.";
    }

    if (!validarSoloLetrasYEspacios(this._producto)) {
      return "El nombre del producto solo puede contener letras y espacios.";
    }

    // Validar precio (positivo y mayor que cero)
    if (!validarPrecio(this._precio)) {
      return "El precio debe ser un valor numérico positivo mayor que cero.";
    }

    // Validar formato de hora (HH:MM)
    if (!validarFormatoHora(this._hora)) {
      return "La hora debe estar en formato HH:MM (24 horas).";
    }

    return false;
  }

  toJSON(): iVenta {
    return {
      producto: this._producto,
      precio: this._precio,
      hora: this._hora,
    };
  }
}
