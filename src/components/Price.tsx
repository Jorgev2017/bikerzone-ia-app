import type { Producto } from '@/types';
import { formatPrecio } from '@/lib/format';

interface Props {
  producto: Pick<Producto, 'precio' | 'precio_oferta'>;
  size?: 'md' | 'lg';
}

export default function Price({ producto, size = 'md' }: Props) {
  const enOferta =
    producto.precio_oferta !== null && producto.precio_oferta < producto.precio;
  const precioFinal = enOferta ? (producto.precio_oferta as number) : producto.precio;

  return (
    <div className="flex items-baseline gap-2">
      <span
        className={`font-display font-bold ${
          enOferta ? 'text-brand' : 'text-navy'
        } ${size === 'lg' ? 'text-4xl' : 'text-2xl'}`}
      >
        {formatPrecio(precioFinal)}
      </span>
      {enOferta && (
        <span className="text-sm text-muted line-through">
          {formatPrecio(producto.precio)}
        </span>
      )}
    </div>
  );
}