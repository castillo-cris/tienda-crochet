import type { ImageMetadata } from "astro";
import data from "../data/productos.json";

export interface Producto {
  id: string; // igual al nombre de la carpeta de fotos
  nombre: string;
  precio: number; // en pesos colombianos, sin puntos
  categoria: string; // en minúsculas, ej: "animales"
  tamano: string;
  descripcion: string;
  disponibilidad: "disponible" | "encargo";
  diasElaboracion?: string; // ej: "5 a 8 días"
  opciones?: string[]; // ej: ["Beige", "Rosado"]
  opcionesTitulo?: string; // ej: "Color" (por defecto "Color")
  destacado?: boolean; // true = aparece en el inicio
}

export const productos = data as Producto[];

const fotos = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/productos/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}",
  { eager: true }
);

const avisados = new Set<string>();

// Devuelve todas las fotos de la carpeta del producto, ordenadas por nombre.
// La primera (1.jpeg) es la foto principal.
export function imagenesDe(p: Producto): ImageMetadata[] {
  const prefijo = `../assets/productos/${p.id}/`;
  const encontradas = Object.entries(fotos)
    .filter(([ruta]) => ruta.startsWith(prefijo))
    .sort(([a], [b]) => a.localeCompare(b, "es", { numeric: true }))
    .map(([, modulo]) => modulo.default);

  if (encontradas.length === 0 && !avisados.has(p.id)) {
    avisados.add(p.id);
    console.warn(`⚠ Producto "${p.id}": no hay fotos en src/assets/productos/${p.id}/`);
  }
  return encontradas;
}
