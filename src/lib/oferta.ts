import type { Producto } from '@/types';

export function descuento(
  p: Pick<Producto, 'precio' | 'precio_oferta'>
): number {
  if (p.precio_oferta === null || p.precio_oferta >= p.precio) return 0;
  return Math.round((1 - p.precio_oferta / p.precio) * 100);
}