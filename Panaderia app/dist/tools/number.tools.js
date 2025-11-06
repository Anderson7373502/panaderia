function validarPrecio(precio) {
    return !isNaN(precio) && precio > 0;
}
function formatearPrecio(precio) {
    return `$${precio.toFixed(2)}`;
}
function redondearPrecio(precio, decimales = 2) {
    return Math.round(precio * Math.pow(10, decimales)) / Math.pow(10, decimales);
}
function calcularTotal(ventas) {
    return ventas.reduce((total, venta) => total + venta.precio, 0);
}
export { validarPrecio, formatearPrecio, redondearPrecio, calcularTotal };
