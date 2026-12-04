import Link from 'next/link';
import type { Producto } from '@/types';
import { descuento } from '@/lib/oferta';
import ProductImage from './ProductImage';
import Price from './Price';

export default function ProductCard({ producto }: { producto: Producto }) {
  const pct = descuento(producto);
  const origen = [producto.marcas?.nombre, producto.categorias?.nombre]
    .filter(Boolean)
    .join(' · ');

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="flex flex-col overflow-hidden rounded-md border border-line bg-white transition hover:border-navy hover:shadow-lg"
    >
      <div className="relative aspect-[4/3]">
        <ProductImage
          src={producto.imagen_url}
          alt={producto.nombre}
          className="h-full w-full"
        />
        {pct > 0 && (
          <span className="absolute left-3 top-3 rounded-sm bg-brand px-2.5 py-1 font-display text-lg font-bold text-white">
            -{pct}%
          </span>
        )}
        {producto.stock === 0 && (
          <span className="absolute right-3 top-3 rounded-sm bg-navy px-2.5 py-1 font-display text-sm font-semibold uppercase text-white">
            Agotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        {origen && <span className="text-sm text-muted">{origen}</span>}
        <h3 className="font-display text-xl font-bold uppercase leading-tight text-ink">
          {producto.nombre}
        </h3>
        {producto.descripcion_corta && (
          <p className="line-clamp-2 text-sm text-muted">
            {producto.descripcion_corta}
          </p>
        )}
        <div className="mt-auto pt-3">
          <Price producto={producto} />
        </div>
      </div>
    </Link>
  );
}