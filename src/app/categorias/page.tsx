import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategorias, getMarcas } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Categorías',
  description: 'Explora los accesorios por categoría y marca.',
};

export const revalidate = 60;

export default async function CategoriasPage() {
  const [categorias, marcas] = await Promise.all([getCategorias(), getMarcas()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 border-l-8 border-race pl-4 font-display text-5xl font-extrabold uppercase italic">
        Categorías
      </h1>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categorias.map((c) => (
          <li key={c.id}>
            <Link
              href={`/productos?categoria=${c.slug}`}
              className="cut-br group flex h-full min-h-40 flex-col gap-2 border-l-8 border-race bg-white p-6 text-ink transition-colors hover:bg-carbon hover:text-white"
            >
              <span className="font-display text-3xl font-extrabold uppercase italic leading-none">
                {c.nombre}
              </span>
              {c.descripcion && (
                <span className="text-sm text-muted group-hover:text-white/70">
                  {c.descripcion}
                </span>
              )}
              <span className="mt-auto pt-3 font-display text-lg font-bold uppercase italic text-race">
                Ver productos
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {marcas.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 border-l-8 border-race pl-4 font-display text-3xl font-extrabold uppercase italic">
            Marcas
          </h2>
          <ul className="flex flex-wrap gap-3">
            {marcas.map((m) => (
              <li key={m.id}>
                {m.sitio_web ? (
                  <a
                    href={m.sitio_web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-carbon px-5 py-3 font-display text-lg font-bold uppercase italic text-white transition-colors hover:bg-race"
                  >
                    {m.nombre}
                  </a>
                ) : (
                  <span className="inline-block bg-carbon px-5 py-3 font-display text-lg font-bold uppercase italic text-white">
                    {m.nombre}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}