/**
 * Se requiere de una pequeña aplicación que controle el registro de ventas 
 * en una panadería, permitiendo registrar los datos de cada venta:
 * nombre del producto, precio y hora de la venta.
 * 
 * Se sabe que:
 * - El nombre del producto no puede estar vacío y debe contener solo letras y espacios.
 * - El precio debe ser un valor numérico positivo mayor que cero.
 * - La hora debe registrarse en formato HH:MM (24 horas).
 * 
 * La APP debe permitir agregar y listar las ventas registradas.
 * - No se deben registrar dos ventas con el mismo producto y hora exacta.
 * - Los tres datos son obligatorios para cada registro.
 * 
 * Ejemplo:
 *  - Producto: Pan dulce
 *  - Precio: 2.50
 *  - Hora: 08:35
 */
import Cl_controlador from "./Cl_controlador.js";
import Cl_mPanaderia from "./Cl_mPanaderia.js";
import Cl_vPanaderia from "./Cl_vPanaderia.js";

export default class Cl_index {
  public modelo: Cl_mPanaderia;
  public vista: Cl_vPanaderia;

  constructor() {
    this.modelo = new Cl_mPanaderia();
    this.vista = new Cl_vPanaderia();
    let controlador = new Cl_controlador(this.modelo, this.vista);
    this.vista.controlador = controlador;
    this.vista.refresh();
  }
}

// Inicializar la aplicación
new Cl_index();
