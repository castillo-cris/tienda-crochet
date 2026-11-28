import { ENVIO } from "../config";

// unidades = total de muñecos del pedido (sumando cantidades)
// 1 muñeco = primerMunecoCOP, y cada muñeco adicional suma adicionalCOP
export function calcularEnvio(unidades: number): number {
  if (unidades <= 0) return 0;
  return ENVIO.primerMunecoCOP + ENVIO.adicionalCOP * (unidades - 1);
}

export interface LineaValor {
  precio: number;
  cantidad: number;
}

export function calcularResumen(lineas: LineaValor[]) {
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  const subtotal = lineas.reduce((s, l) => s + l.precio * l.cantidad, 0);
  const envio = calcularEnvio(unidades);
  return { unidades, subtotal, envio, total: subtotal + envio };
}
