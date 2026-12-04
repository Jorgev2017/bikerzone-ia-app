import Link from 'next/link';
import CategoryTabs from '@/components/CategoryTabs';
import HeroSlider, { type Slide } from '@/components/HeroSlider';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import { getCategorias, getMarcas, getProductos } from '@/lib/data';
import { descuento } from '@/lib/oferta';

export const revalidate = 60;

export default async function HomePage() {
  const [productos, categorias, marcas] = await Promise.all([
    getProductos(),
    getCategorias(),
    getMarcas(),
  ]);

  const principal = productos.find((p) => p.destacado) ?? productos[0];
  const ofertas = productos
    .filter((p) => descuento(p) > 0)
    .sort((a, b) => descuento(b) - descuento(a));
  const maxPct = ofertas.length > 0 ? descuento(ofertas[0]) : 0;

  const slides: Slide[] = [
    {
      id: 'inicio',
      etiqueta: 'Catálogo BikerZone',
      titulo: 'Equipa tu moto. Domina la ruta.',
      texto: 'Accesorios por categoría y marca, con precios y stock al día.',
      cta: { href: '/productos', texto: 'Ver productos' },
      cta2: { href: '/contacto', texto: 'Escribirnos' },
      lado: principal
        ? { tipo: 'producto', producto: principal }
        : { tipo: 'cifra', valor: String(productos.length), detalle: 'productos en el catálogo' },
    },
  ];

  if (ofertas.length > 0) {
    slides.push({
      id: 'ofertas',
      etiqueta: 'Ofertas',
      titulo: 'Precios rebajados en productos seleccionados',
      texto: `${ofertas.length} ${
        ofertas.length === 1 ? 'producto con descuento' : 'productos con descuento'
      } en este momento.`,
      cta: { href: '/productos', texto: 'Ver catálogo' },
      lado: { tipo: 'cifra', valor: `-${maxPct}%`, detalle: 'descuento máximo actual' },
    });
  }

  if (marcas.length > 0) {
    slides.push({
      id: 'marcas',
      etiqueta: 'Marcas',
      titulo: 'Marcas para cada estilo de rodada',
      texto: `${marcas.length} ${
        marcas.length === 1 ? 'marca disponible' : 'marcas disponibles'
      } en el catálogo.`,
      cta: { href: '/categorias', texto: 'Ver categorías y marcas' },
      lado: { tipo: 'lista', items: marcas.map((m) => m.nombre) },
    });
  }

  const stats = [
    {
      valor: productos.length,
      etiqueta: 'Productos en catálogo',
      icono: (
        <>
          <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
          <path d="m3 8 9 5 9-5M12 13v8" />
        </>
      ),
    },
    {
      valor: categorias.length,
      etiqueta: 'Categorías',
      icono: (
        <>
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </>
      ),
    },
    {
      valor: marcas.length,
      etiqueta: 'Marcas',
      icono: (
        <>
          <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </>
      ),
    },
  ];

  return (
    <>
      <HeroSlider slides={slides} />

      <section className="border-b border-line bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.etiqueta} className="flex items-center gap-4 px-6 py-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-track text-navy">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {s.icono}
                </svg>
              </span>
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-muted">{s.etiqueta}</dt>
                <dd className="font-display text-4xl font-extrabold leading-none text-navy">
                  {s.valor}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-track py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading>Compra por categoría</SectionHeading>
          <CategoryTabs categorias={categorias} productos={productos} />
        </div>
      </section>

      {ofertas.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading>Ofertas</SectionHeading>
              <Link
                href="/productos"
                className="font-display text-lg font-semibold uppercase tracking-wide text-brand hover:text-brand-dark"
              >
                Ver catálogo
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ofertas.slice(0, 4).map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {marcas.length > 0 && (
        <section className="bg-navy py-14 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading tone="dark">Marcas</SectionHeading>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {marcas.map((m) => {
                const clase =
                  'block rounded-md border border-white/20 px-6 py-8 text-center font-display text-3xl font-bold uppercase text-white transition-colors';
                return (
                  <li key={m.id}>
                    {m.sitio_web ? (
                      <a
                        href={m.sitio_web}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${clase} hover:bg-white/10`}
                      >
                        {m.nombre}
                        <span className="sr-only"> (se abre en una pestaña nueva)</span>
                      </a>
                    ) : (
                      <span className={clase}>{m.nombre}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-brand text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
          <h2 className="max-w-xl font-display text-4xl font-extrabold uppercase leading-none md:text-5xl">
            ¿Necesitas ayuda para elegir?
          </h2>
          <Link href="/contacto" className="btn-light">
            Escríbenos
          </Link>
        </div>
      </section>
    </>
  );
}