import type { ImageMetadata } from "astro";
import data from "../data/productos.json";

export type Producto = (typeof data)[number];

const fotos = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/productos/*/*.{jpg,jpeg,png,webp}",
  { eager: true }
);

export const productos: Producto[] = data;

export function imagenesDe(p: Producto): ImageMetadata[] {
  return p.imagenes
    .map((nombre) => fotos[`../assets/productos/${p.id}/${nombre}`]?.default)
    .filter((f): f is ImageMetadata => Boolean(f));
}

export function formatoCOP(valor: number): string {
  return valor.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });
}