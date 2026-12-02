import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-carbon text-white/70">
      <div className="checkered" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} BikerZone. Proyecto académico de KODIGO
          Academy.
        </p>
        <nav className="flex gap-6" aria-label="Pie de página">
          <Link href="/productos" className="hover:text-white">
            Productos
          </Link>
          <Link href="/categorias" className="hover:text-white">
            Categorías
          </Link>
          <Link href="/contacto" className="hover:text-white">
            Contacto
          </Link>
        </nav>
      </div>
    </footer>
  );
}