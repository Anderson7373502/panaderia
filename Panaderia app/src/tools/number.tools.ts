function validarPrecio(precio: number): boolean {
  return !isNaN(precio) && precio > 0;
}

function formatearPrecio(precio: number): string {
  return `$${precio.toFixed(2)}`;
}

function redondearPrecio(precio: number, decimales: number = 2): number {
  return Math.round(precio * Math.pow(10, decimales)) / Math.pow(10, decimales);
}

function calcularTotal(ventas: { precio: number }[]): number {
  return ventas.reduce((total, venta) => total + venta.precio, 0);
}

export { validarPrecio, formatearPrecio, redondearPrecio, calcularTotal };
