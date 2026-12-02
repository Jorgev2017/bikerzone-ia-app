import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import ProductImage from '@/components/ProductImage';
import Price from '@/components/Price';
import { getCategorias, getProductosDestacados } from '@/lib/data';

export const revalidate = 60;

export default async function HomePage() {
  const [destacados, categorias] = await Promise.all([
    getProductosDestacados(5),
    getCategorias(),
  ]);
  const [principal, ...resto] = destacados;

  return (
    <>
      <section className="hero-slant relative overflow-hidden bg-carbon pb-24 text-white">
        <div className="hero-stripes pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-14 md:grid-cols-2 md:pt-20">
          <div>
            <h1 className="font-display text-6xl font-extrabold uppercase italic leading-[0.95] md:text-8xl">
              Equipa tu moto.
              <br />
              Domina la ruta.
            </h1>
            <p className="mt-6 max-w-md text-lg text-white/75">
              Accesorios por categoría y marca, con precios y stock al día.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/productos" className="btn-race">
                Ver productos
              </Link>
              <Link href="/contacto" className="btn-light">
                Escribirnos
              </Link>
            </div>
          </div>

          {principal && (
            <Link
              href={`/productos/${principal.slug}`}
              className="cut-br block bg-graphite text-white shadow-2xl"
            >
              <div className="aspect-[4/3] bg-[#d8d9dd]">
                <ProductImage
                  src={principal.imagen_url}
                  alt={principal.nombre}
                  className="h-full w-full"
                />
              </div>
              <div className="flex items-end justify-between gap-4 p-5">
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase italic leading-tight">
                    {principal.nombre}
                  </h2>
                  {principal.categorias && (
                    <p className="text-sm text-white/60">
                      {principal.categorias.nombre}
                    </p>
                  )}
                </div>
                <Price producto={principal} size="lg" tone="dark" />
              </div>
            </Link>
          )}
        </div>
      </section>

      {resto.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="border-l-8 border-race pl-4 font-display text-4xl font-extrabold uppercase italic">
              Productos destacados
            </h2>
            <Link
              href="/productos"
              className="font-display text-lg font-bold uppercase italic text-race hover:text-race-dark"
            >
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {resto.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-carbon text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="mb-8 border-l-8 border-race pl-4 font-display text-4xl font-extrabold uppercase italic">
            Categorías
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/productos?categoria=${c.slug}`}
                  className="cut-br group flex h-full flex-col gap-1 border-l-8 border-race bg-graphite p-5 transition-colors hover:bg-race"
                >
                  <span className="font-display text-2xl font-extrabold uppercase italic">
                    {c.nombre}
                  </span>
                  {c.descripcion && (
                    <span className="line-clamp-2 text-sm text-white/60 group-hover:text-white/90">
                      {c.descripcion}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}