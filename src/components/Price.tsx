import type { Producto } from '@/types';
import { formatPrecio } from '@/lib/format';

interface Props {
  producto: Pick<Producto, 'precio' | 'precio_oferta'>;
  size?: 'md' | 'lg';
  tone?: 'light' | 'dark';
}

export default function Price({ producto, size = 'md', tone = 'light' }: Props) {
  const enOferta =
    producto.precio_oferta !== null && producto.precio_oferta < producto.precio;
  const precioFinal = enOferta ? (producto.precio_oferta as number) : producto.precio;

  const colorPrecio = tone === 'dark' ? 'text-volt' : 'text-ink';
  const colorTachado = tone === 'dark' ? 'text-white/50' : 'text-muted';

  return (
    <div className="flex items-baseline gap-2">
      <span
        className={`font-display font-extrabold italic ${colorPrecio} ${
          size === 'lg' ? 'text-4xl' : 'text-3xl'
        }`}
      >
        {formatPrecio(precioFinal)}
      </span>
      {enOferta && (
        <span className={`text-sm line-through ${colorTachado}`}>
          {formatPrecio(producto.precio)}
        </span>
      )}
    </div>
  );
}