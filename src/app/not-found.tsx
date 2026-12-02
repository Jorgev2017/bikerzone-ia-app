import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-display text-8xl font-extrabold italic text-race">404</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold uppercase italic">
        Página no encontrada
      </h1>
      <p className="mt-4 text-muted">
        El enlace no existe o el producto ya no está disponible.
      </p>
      <Link href="/productos" className="btn-race mt-8">
        Ver productos
      </Link>
    </div>
  );
}