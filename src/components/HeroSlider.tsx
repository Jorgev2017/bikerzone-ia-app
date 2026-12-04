'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Producto } from '@/types';
import Price from './Price';
import ProductImage from './ProductImage';

type Enlace = { href: string; texto: string };

export type Slide = {
  id: string;
  etiqueta: string;
  titulo: string;
  texto: string;
  cta: Enlace;
  cta2?: Enlace;
  lado:
    | { tipo: 'producto'; producto: Producto }
    | { tipo: 'cifra'; valor: string; detalle: string }
    | { tipo: 'lista'; items: string[] };
};

function Lado({ lado }: { lado: Slide['lado'] }) {
  if (lado.tipo === 'producto') {
    const p = lado.producto;
    return (
      <Link
        href={`/productos/${p.slug}`}
        className="block overflow-hidden rounded-md bg-white text-ink shadow-2xl"
      >
        <div className="aspect-[4/3]">
          <ProductImage src={p.imagen_url} alt={p.nombre} className="h-full w-full" />
        </div>
        <div className="flex items-end justify-between gap-4 p-5">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase leading-tight">
              {p.nombre}
            </h3>
            <p className="text-sm text-muted">
              {[p.marcas?.nombre, p.categorias?.nombre].filter(Boolean).join(' · ')}
            </p>
          </div>
          <Price producto={p} size="lg" />
        </div>
      </Link>
    );
  }

  if (lado.tipo === 'cifra') {
    return (
      <div>
        <p className="font-display text-8xl font-extrabold leading-none md:text-9xl">
          {lado.valor}
        </p>
        <p className="mt-2 text-lg text-white/85">{lado.detalle}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {lado.items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-white/30 bg-white/10 px-5 py-3 font-display text-2xl font-bold uppercase"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (pausado || total < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActual((i) => (i + 1) % total), 7000);
    return () => window.clearInterval(id);
  }, [pausado, total]);

  if (total === 0) return null;

  const slide = slides[actual] ?? slides[0];
  const ir = (n: number) => setActual((n + total) % total);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="relative overflow-hidden bg-navy text-white"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 hidden h-[34rem] w-[34rem] rounded-full bg-brand md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-48 -top-48 hidden h-[44rem] w-[44rem] rounded-full border border-white/10 md:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-[34rem] max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
        <div
          key={slide.id}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${actual + 1} de ${total}`}
        >
          <p className="inline-block rounded-sm bg-white/10 px-3 py-1 text-sm font-semibold uppercase tracking-wide">
            {slide.etiqueta}
          </p>
          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.98] md:text-7xl">
            {slide.titulo}
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/80">{slide.texto}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={slide.cta.href} className="btn-brand">
              {slide.cta.texto}
            </Link>
            {slide.cta2 && (
              <Link href={slide.cta2.href} className="btn-outline">
                {slide.cta2.texto}
              </Link>
            )}
          </div>
        </div>

        <div className="relative z-10">
          <Lado key={slide.id} lado={slide.lado} />
        </div>
      </div>

      {total > 1 && (
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 pb-8">
          <div className="flex gap-2" role="group" aria-label="Elegir diapositiva">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Ir a la diapositiva ${i + 1}`}
                aria-current={i === actual}
                onClick={() => setActual(i)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  i === actual ? 'w-10 bg-white' : 'w-5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Diapositiva anterior"
              onClick={() => ir(actual - 1)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/40 text-xl transition-colors hover:bg-white/15"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Diapositiva siguiente"
              onClick={() => ir(actual + 1)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/40 text-xl transition-colors hover:bg-white/15"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}