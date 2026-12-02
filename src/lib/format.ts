const formatter = new Intl.NumberFormat('es-SV', {
  style: 'currency',
  currency: 'USD',
});

export function formatPrecio(valor: number): string {
  return formatter.format(valor);
}