// Formato de precios en pesos colombianos, ej: 65000 -> "$65.000"
export function formatoCOP(valor: number): string {
  const miles = Math.round(valor)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `$${miles}`;
}

// Quita tildes y pasa a minúsculas (para el buscador)
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}
