'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Categoria, Producto } from '@/types';
import ProductCard from './ProductCard';

interface Tab {
  id: string;
  nombre: string;
  enlace: string;
  enlaceTexto: string;
  items: Producto[];
}

interface Props {
  categorias: Categoria[];
  productos: Producto[];
}

export default function CategoryTabs({ categorias, productos }: Props) {
  const tabs: Tab[] = [
    {
      id: 'destacados',
      nombre: 'Destacados',
      enlace: '/productos',
      enlaceTexto: 'Ver catálogo completo',
      items: productos.filter((p) => p.destacado),
    },
    ...categorias.map((c) => ({
      id: `cat-${c.id}`,
      nombre: c.nombre,
      enlace: `/productos?categoria=${c.slug}`,
      enlaceTexto: `Ver todo en ${c.nombre}`,
      items: productos.filter((p) => p.categoria_id === c.id),
    })),
  ].filter((t) => t.items.length > 0);

  const [activa, setActiva] = useState(tabs[0]?.id);

  if (tabs.length === 0) {
    return <p className="mt-8 text-muted">Pronto tendremos productos disponibles.</p>;
  }

  const actual = tabs.find((t) => t.id === activa) ?? tabs[0];

  function alTeclear(e: React.KeyboardEvent, indice: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const paso = e.key === 'ArrowRight' ? 1 : -1;
    const siguiente = tabs[(indice + paso + tabs.length) % tabs.length];
    setActiva(siguiente.id);
    document.getElementById(`tab-${siguiente.id}`)?.focus();
  }

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Categorías de productos"
        className="no-scrollbar flex gap-2 overflow-x-auto pb-2"
      >
        {tabs.map((t, i) => {
          const seleccionada = t.id === actual.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={seleccionada}
              aria-controls="panel-categoria"
              tabIndex={seleccionada ? 0 : -1}
              onClick={() => setActiva(t.id)}
              onKeyDown={(e) => alTeclear(e, i)}
              className={`shrink-0 cursor-pointer rounded-md border px-5 py-2.5 font-display text-lg font-semibold uppercase tracking-wide transition-colors ${
                seleccionada
                  ? 'border-navy bg-navy text-white'
                  : 'border-line bg-white text-navy hover:border-navy'
              }`}
            >
              {t.nombre}
            </button>
          );
        })}
      </div>

      <div
        id="panel-categoria"
        role="tabpanel"
        aria-labelledby={`tab-${actual.id}`}
        className="mt-6"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {actual.items.slice(0, 4).map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
        <Link
          href={actual.enlace}
          className="mt-6 inline-block font-display text-lg font-semibold uppercase tracking-wide text-brand hover:text-brand-dark"
        >
          {actual.enlaceTexto} →
        </Link>
      </div>
    </div>
  );
}