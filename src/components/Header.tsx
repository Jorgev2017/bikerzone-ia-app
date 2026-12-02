'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const enlaces = [
  { href: '/', texto: 'Inicio' },
  { href: '/productos', texto: 'Productos' },
  { href: '/categorias', texto: 'Categorías' },
  { href: '/contacto', texto: 'Contacto' },
];

export default function Header() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  const activo = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const clase = (href: string) =>
    `border-b-4 pb-0.5 font-display text-lg font-bold uppercase italic tracking-wide transition-colors ${
      activo(href)
        ? 'border-race text-white'
        : 'border-transparent text-white/70 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b-4 border-race bg-carbon text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center font-display text-3xl font-extrabold uppercase italic leading-none"
          aria-label="BikerZone, inicio"
        >
          <span>Biker</span>
          <span className="ml-1 inline-block -skew-x-12 bg-race px-2 py-0.5">
            <span className="inline-block skew-x-12">Zone</span>
          </span>
        </Link>

        <nav className="hidden gap-8 md:flex" aria-label="Principal">
          {enlaces.map((e) => (
            <Link key={e.href} href={e.href} className={clase(e.href)}>
              {e.texto}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="p-2 text-2xl text-white/80 hover:text-white md:hidden"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? '✕' : '☰'}
        </button>
      </div>

      {abierto && (
        <nav
          className="flex flex-col gap-4 border-t border-white/10 px-4 py-5 md:hidden"
          aria-label="Móvil"
        >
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
      )}
    </header>
  );
}