import { TIENDA } from "../config";
import { formatoCOP } from "./formato";
import { calcularResumen } from "./envio";

export function enlaceWhatsApp(texto: string): string {
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export interface LineaPedido {
  nombre: string;
  opcion: string;
  cantidad: number;
  precio: number; // precio unitario
}

export interface DatosEnvio {
  nombre: string;
  celular: string;
  departamento: string;
  ciudad: string;
  direccion: string;
  notas: string;
}

const pendiente = (v: string) => v.trim() || "—";

export function construirMensajePedido(lineas: LineaPedido[], datos: DatosEnvio): string {
  const { unidades, subtotal, envio, total } = calcularResumen(lineas);

  const items = lineas.map((l) => {
    const opcion = l.opcion ? ` (${l.opcion})` : "";
    return `🧸 ${l.cantidad} x ${l.nombre}${opcion} — ${formatoCOP(l.precio * l.cantidad)}`;
  });

  const lugar = [datos.ciudad.trim(), datos.departamento.trim()].filter(Boolean).join(", ");

  return [
    `¡Hola ${TIENDA.nombre}! 👋`,
    "Quiero hacer este pedido:",
    "",
    ...items,
    "",
    `Subtotal: ${formatoCOP(subtotal)}`,
    `Envío (${unidades} ${unidades === 1 ? "muñeco" : "muñecos"}): ${formatoCOP(envio)}`,
    `*TOTAL A PAGAR: ${formatoCOP(total)} COP*`,
    "",
    "📦 *Datos de envío*",
    `Nombre: ${pendiente(datos.nombre)}`,
    `Celular: ${pendiente(datos.celular)}`,
    `Ciudad: ${pendiente(lugar)}`,
    `Dirección: ${pendiente(datos.direccion)}`,
    ...(datos.notas.trim() ? [`Notas: ${datos.notas.trim()}`] : []),
    "",
    "Quedo atento(a) a los datos para el pago. ¡Gracias! 🧶",
  ].join("\n");
}

export interface DatosPersonalizado {
  nombre: string;
  idea: string;
  tamano: string;
  colores: string;
  fecha: string; // yyyy-mm-dd o vacío
}

export function construirMensajePersonalizado(d: DatosPersonalizado): string {
  const fecha = d.fecha ? d.fecha.split("-").reverse().join("/") : "";
  return [
    `¡Hola ${TIENDA.nombre}! 👋`,
    "Quiero pedir un muñeco personalizado 🧶",
    "",
    `*Mi nombre:* ${pendiente(d.nombre)}`,
    `*Mi idea:* ${pendiente(d.idea)}`,
    `*Tamaño aproximado:* ${pendiente(d.tamano)}`,
    `*Colores:* ${pendiente(d.colores)}`,
    `*Fecha en que lo necesito:* ${fecha || "Sin fecha fija"}`,
    "",
    "Te envío por aquí fotos de referencia 📷",
  ].join("\n");
}
