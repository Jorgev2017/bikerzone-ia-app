import Link from 'next/link';
import type { Categoria } from '@/types';

export default function Footer({ categorias }: { categorias: Categoria[] }) {
  return (
    <footer className="bg-navy text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded bg-brand font-display text-xl font-extrabold text-white"
            >
              BZ
            </span>
            <span className="font-display text-2xl font-extrabold uppercase text-white">
              BikerZone
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm">
            Accesorios y equipamiento para motociclistas, por categoría y marca.
          </p>
        </div>

        <nav aria-label="Explorar">
          <h2 className="font-display text-lg font-bold uppercase text-white">
            Explorar
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/productos" className="hover:text-white">
                Productos
              </Link>
            </li>
            <li>
              <Link href="/categorias" className="hover:text-white">
                Categorías y marcas
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-white">
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Categorías del pie">
          <h2 className="font-display text-lg font-bold uppercase text-white">
            Categorías
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {categorias.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/productos?categoria=${c.slug}`}
                  className="hover:text-white"
                >
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-bold uppercase text-white">
            Proyecto
          </h2>
          <p className="mt-3 text-sm">
            Proyecto académico de KODIGO Academy, curso Full Stack Junior 36,
            desarrollado con Next.js y Supabase.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm">
          © {new Date().getFullYear()} BikerZone
        </p>
      </div>
    </footer>
  );
}