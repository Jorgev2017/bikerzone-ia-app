'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { Categoria } from '@/types';

const enlaces = [
  { href: '/', texto: 'Inicio' },
  { href: '/productos', texto: 'Productos' },
  { href: '/categorias', texto: 'Categorías' },
  { href: '/contacto', texto: 'Contacto' },
];

function Buscador({ className = '' }: { className?: string }) {
  return (
    <form action="/productos" method="get" role="search" className={`flex ${className}`}>
      <input
        type="search"
        name="q"
        aria-label="Buscar productos"
        placeholder="Buscar productos"
        className="w-full min-w-0 rounded-l-md border border-line bg-track px-3 py-2 text-sm text-ink placeholder:text-muted"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="cursor-pointer rounded-r-md bg-brand px-3 text-white transition-colors hover:bg-brand-dark"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
    </form>
  );
}

export default function Header({ categorias }: { categorias: Categoria[] }) {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  const activo = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const clase = (href: string) =>
    `border-b-2 py-1 font-display text-lg font-semibold uppercase tracking-wide transition-colors ${
      activo(href)
        ? 'border-brand text-navy'
        : 'border-transparent text-ink/70 hover:text-navy'
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2"
            aria-label="BikerZone, inicio"
          >
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded bg-brand font-display text-xl font-extrabold text-white"
            >
              BZ
            </span>
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-navy">
              BikerZone
            </span>
          </Link>

          <nav className="hidden gap-7 lg:flex" aria-label="Principal">
            {enlaces.map((e) => (
              <Link key={e.href} href={e.href} className={clase(e.href)}>
                {e.texto}
              </Link>
            ))}
          </nav>

          <Buscador className="hidden w-56 md:flex" />

          <button
            type="button"
            className="p-2 text-2xl text-navy lg:hidden"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            onClick={() => setAbierto(!abierto)}
          >
            {abierto ? '✕' : '☰'}
          </button>
        </div>

        {abierto && (
          <div className="flex flex-col gap-5 border-t border-line bg-white px-4 py-5 lg:hidden">
            <Buscador className="md:hidden" />
            <nav className="flex flex-col gap-4" aria-label="Móvil">
              {enlaces.map((e) => (
                <Link
                  key={e.href}
                  href={e.href}
                  className={`${clase(e.href)} self-start`}
                  onClick={() => setAbierto(false)}
                >
                  {e.texto}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <nav aria-label="Categorías" className="bg-navy text-white">
        <ul className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          <li>
            <Link
              href="/productos"
              className="block whitespace-nowrap px-4 py-3 font-display text-base font-semibold uppercase tracking-wide hover:bg-white/10"
            >
              Todos los productos
            </Link>
          </li>
          {categorias.map((c) => (
            <li key={c.id}>
              <Link
                href={`/productos?categoria=${c.slug}`}
                className="block whitespace-nowrap px-4 py-3 font-display text-base font-semibold uppercase tracking-wide text-white/80 hover:bg-white/10 hover:text-white"
              >
                {c.nombre}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}