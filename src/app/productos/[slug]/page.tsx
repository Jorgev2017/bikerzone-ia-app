import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Price from '@/components/Price';
import ProductCard from '@/components/ProductCard';
import ProductImage from '@/components/ProductImage';
import { getProductoBySlug, getProductosRelacionados } from '@/lib/data';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const producto = await getProductoBySlug(slug);
  if (!producto) return { title: 'Producto no encontrado' };
  return {
    title: producto.nombre,
    description: producto.descripcion_corta ?? undefined,
  };
}

export default async function ProductoPage({ params }: Props) {
  const { slug } = await params;
  const producto = await getProductoBySlug(slug);
  if (!producto) notFound();

  const relacionados = producto.categoria_id
    ? await getProductosRelacionados(producto.categoria_id, producto.id)
    : [];

  const disponibilidad =
    producto.stock === 0
      ? { texto: 'Agotado', clase: 'bg-race text-white' }
      : producto.stock <= 5
        ? { texto: `Últimas ${producto.stock} unidades`, clase: 'bg-volt text-carbon' }
        : { texto: 'Disponible', clase: 'bg-carbon text-white' };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/productos"
        className="font-display text-lg font-bold uppercase italic text-race hover:text-race-dark"
      >
        Volver al catálogo
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="cut-br border-t-4 border-race bg-white">
          <div className="aspect-square bg-[#d8d9dd]">
            <ProductImage
              src={producto.imagen_url}
              alt={producto.nombre}
              className="h-full w-full"
            />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-x-4 text-sm text-muted">
            {producto.categorias && (
              <Link
                href={`/productos?categoria=${producto.categorias.slug}`}
                className="hover:text-race hover:underline"
              >
                {producto.categorias.nombre}
              </Link>
            )}
            {producto.marcas && <span>Marca: {producto.marcas.nombre}</span>}
          </div>

          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase italic leading-none">
            {producto.nombre}
          </h1>

          <div className="mt-5">
            <Price producto={producto} size="lg" />
          </div>

          <span
            className={`mt-4 inline-block px-3 py-1 font-display text-base font-bold uppercase italic ${disponibilidad.clase}`}
          >
            {disponibilidad.texto}
          </span>

          {producto.descripcion_corta && (
            <p className="mt-6 text-lg">{producto.descripcion_corta}</p>
          )}
          {producto.descripcion && (
            <p className="mt-4 whitespace-pre-line text-muted">
              {producto.descripcion}
            </p>
          )}

          <p className="mt-6 text-sm text-muted">SKU: {producto.sku}</p>

          <Link href="/contacto" className="btn-race mt-8">
            Consultar por este producto
          </Link>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 border-l-8 border-race pl-4 font-display text-3xl font-extrabold uppercase italic">
            Productos relacionados
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relacionados.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}