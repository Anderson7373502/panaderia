function formatearFecha(fechaObj: Date): string {
  const anio = fechaObj.getFullYear();
  const mes = String(fechaObj.getMonth() + 1).padStart(2, "0");
  const dia = String(fechaObj.getDate()).padStart(2, "0");
  const hora = String(fechaObj.getHours()).padStart(2, "0");
  const minutos = String(fechaObj.getMinutes()).padStart(2, "0");
  return `${anio}-${mes}-${dia}T${hora}:${minutos}`;
}

function ahora(): Date {
  return new Date();
}

function obtenerHoraActual(): string {
  const fecha = new Date();
  const hora = String(fecha.getHours()).padStart(2, "0");
  const minutos = String(fecha.getMinutes()).padStart(2, "0");
  return `${hora}:${minutos}`;
}

function validarFormatoHora(hora: string): boolean {
  const formatoHora = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return formatoHora.test(hora);
}

export { formatearFecha, ahora, obtenerHoraActual, validarFormatoHora };
