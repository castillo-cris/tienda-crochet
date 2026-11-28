// Carrito guardado en el navegador del cliente (localStorage).
// Solo guardamos id, opción y cantidad: los precios siempre se leen del catálogo.

export interface ItemCarrito {
  id: string;
  opcion: string;
  cantidad: number;
}

const CLAVE = "nohe-carrito-v1";
const MAX_POR_ITEM = 20;

export function leerCarrito(): ItemCarrito[] {
  try {
    const crudo = localStorage.getItem(CLAVE);
    const datos = crudo ? JSON.parse(crudo) : [];
    if (!Array.isArray(datos)) return [];
    return datos
      .filter((i) => i && typeof i.id === "string" && Number.isInteger(i.cantidad) && i.cantidad > 0)
      .map((i) => ({
        id: i.id as string,
        opcion: typeof i.opcion === "string" ? i.opcion : "",
        cantidad: Math.min(i.cantidad as number, MAX_POR_ITEM),
      }));
  } catch {
    return [];
  }
}

function guardar(items: ItemCarrito[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(items));
  } catch {
    /* si el navegador bloquea el almacenamiento, el carrito no se guarda */
  }
  window.dispatchEvent(new CustomEvent("carrito:cambio"));
}

export function agregar(id: string, opcion: string, cantidad = 1) {
  const items = leerCarrito();
  const existente = items.find((i) => i.id === id && i.opcion === opcion);
  if (existente) existente.cantidad = Math.min(existente.cantidad + cantidad, MAX_POR_ITEM);
  else items.push({ id, opcion, cantidad: Math.min(cantidad, MAX_POR_ITEM) });
  guardar(items);
}

export function cambiarCantidad(id: string, opcion: string, delta: number) {
  const items = leerCarrito();
  const item = items.find((i) => i.id === id && i.opcion === opcion);
  if (!item) return;
  item.cantidad = Math.min(Math.max(item.cantidad + delta, 1), MAX_POR_ITEM);
  guardar(items);
}

export function quitar(id: string, opcion: string) {
  guardar(leerCarrito().filter((i) => !(i.id === id && i.opcion === opcion)));
}

export function vaciar() {
  guardar([]);
}

export function totalUnidades(items: ItemCarrito[] = leerCarrito()): number {
  return items.reduce((s, i) => s + i.cantidad, 0);
}

export function avisar(mensaje: string) {
  window.dispatchEvent(new CustomEvent("carrito:aviso", { detail: mensaje }));
}
