async function copyToClipboard(text: string): Promise<void> {
  // Comprobar si la API moderna está disponible
  try {
    await navigator.clipboard.writeText(text);
    alert("¡Texto copiado al portapapeles!");
  } catch (err) {
    alert(`Error al copiar texto con API moderna: ${err}`);
  }
}

function validarSoloLetrasYEspacios(texto: string): boolean {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  return regex.test(texto);
}

function capitalizarTexto(texto: string): string {
  return texto
    .split(" ")
    .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
    .join(" ");
}

export { copyToClipboard, validarSoloLetrasYEspacios, capitalizarTexto };
