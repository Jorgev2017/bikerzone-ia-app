export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12" role="status" aria-live="polite">
      <span className="sr-only">Cargando contenido</span>
      <div className="mb-8 h-12 w-64 animate-pulse bg-line motion-reduce:animate-none" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-72 animate-pulse bg-white motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}