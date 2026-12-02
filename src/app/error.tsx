'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-5xl font-extrabold uppercase italic">
        No se pudo cargar la página
      </h1>
      <p className="mt-4 text-muted">
        Hubo un problema al obtener los datos. Revisa tu conexión e inténtalo de
        nuevo.
      </p>
      <button type="button" onClick={reset} className="btn-race mt-8">
        Reintentar
      </button>
    </div>
  );
}