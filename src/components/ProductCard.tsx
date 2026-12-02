import Link from 'next/link';
import type { Producto } from '@/types';
import ProductImage from './ProductImage';
import Price from './Price';

export default function ProductCard({ producto }: { producto: Producto }) {
  const enOferta =
    producto.precio_oferta !== null && producto.precio_oferta < producto.precio;

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="cut-br flex flex-col border-t-4 border-race bg-white transition-colors hover:border-carbon"
    >
      <div className="relative aspect-[4/3] bg-[#d8d9dd]">
        <ProductImage
          src={producto.imagen_url}
          alt={producto.nombre}
          className="h-full w-full"
        />
        {enOferta && (
          <span className="absolute left-0 top-3 bg-volt px-3 py-1 font-display text-base font-extrabold uppercase italic text-carbon">
            Oferta
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        {producto.categorias && (
          <span className="text-sm text-muted">{producto.categorias.nombre}</span>
        )}
        <h3 className="font-display text-xl font-bold uppercase italic leading-tight">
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