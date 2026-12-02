'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Categoria, Producto } from '@/types';
import ProductCard from './ProductCard';

type Orden = 'nombre' | 'precio-asc' | 'precio-desc';

interface Props {
  productos: Producto[];
  categorias: Categoria[];
  categoriaInicial: string;
  busquedaInicial: string;
}

const enOferta = (p: Producto) =>
  p.precio_oferta !== null && p.precio_oferta < p.precio;
const precioFinal = (p: Producto) =>
  enOferta(p) ? (p.precio_oferta as number) : p.precio;

export default function CatalogoFiltros({
  productos,
  categorias,
  categoriaInicial,
  busquedaInicial,
}: Props) {
  const [busqueda, setBusqueda] = useState(busquedaInicial);
  const [categoria, setCategoria] = useState(categoriaInicial);
  const [orden, setOrden] = useState<Orden>('nombre');
  const [soloOfertas, setSoloOfertas] = useState(false);

  // Mantiene la URL sincronizada con los filtros (se puede compartir el enlace)
  useEffect(() => {
    const params = new URLSearchParams();
    if (busqueda.trim()) params.set('q', busqueda.trim());
    if (categoria) params.set('categoria', categoria);
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `/productos?${qs}` : '/productos');
  }, [busqueda, categoria]);

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();

    const filtrados = productos.filter((p) => {
      if (categoria && p.categorias?.slug !== categoria) return false;
      if (soloOfertas && !enOferta(p)) return false;
      if (!termino) return true;
      return (
        p.nombre.toLowerCase().includes(termino) ||
        (p.descripcion_corta ?? '').toLowerCase().includes(termino) ||
        (p.marcas?.nombre ?? '').toLowerCase().includes(termino)
      );
    });

    return [...filtrados].sort((a, b) => {
      if (orden === 'precio-asc') return precioFinal(a) - precioFinal(b);
      if (orden === 'precio-desc') return precioFinal(b) - precioFinal(a);
      return a.nombre.localeCompare(b.nombre, 'es');
    });
  }, [productos, busqueda, categoria, orden, soloOfertas]);

  const hayFiltros = busqueda !== '' || categoria !== '' || soloOfertas;

  const limpiar = () => {
    setBusqueda('');
    setCategoria('');
    setSoloOfertas(false);
    setOrden('nombre');
  };

  const chip = (activo: boolean) =>
    `border-2 px-4 py-1.5 font-display text-base font-bold uppercase italic transition-colors ${
      activo
        ? 'border-race bg-race text-white'
        : 'border-carbon bg-white hover:border-race hover:text-race'
    }`;

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 border-l-8 border-race bg-white p-5">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1">
            <label htmlFor="busqueda" className="mb-1 block text-sm font-medium">
              Buscar
            </label>
            <input
              id="busqueda"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Nombre, descripción o marca"
              className="w-full border-2 border-carbon bg-white px-4 py-3 placeholder:text-muted"
            />
          </div>
          <div className="md:w-56">
            <label htmlFor="orden" className="mb-1 block text-sm font-medium">
              Ordenar por
            </label>
            <select
              id="orden"
              value={orden}
              onChange={(e) => setOrden(e.target.value as Orden)}
              className="w-full border-2 border-carbon bg-white px-4 py-3"
            >
              <option value="nombre">Nombre (A-Z)</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={categoria === ''}
            onClick={() => setCategoria('')}
            className={chip(categoria === '')}
          >
            Todas
          </button>
          {categorias.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={categoria === c.slug}
              onClick={() => setCategoria(c.slug)}
              className={chip(categoria === c.slug)}
            >
              {c.nombre}
            </button>
          ))}
        </div>

        <label className="flex w-fit cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={soloOfertas}
            onChange={(e) => setSoloOfertas(e.target.checked)}
            className="h-4 w-4 accent-race"
          />
          Mostrar solo ofertas
        </label>
      </div>

      <p className="mb-4 text-sm text-muted" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'producto' : 'productos'}
      </p>

      {visibles.length === 0 ? (
        <div className="border-2 border-dashed border-line bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold uppercase italic">
            Sin resultados
          </p>
          <p className="mt-1 text-muted">
            Prueba con otra búsqueda o quita algún filtro.
          </p>
          {hayFiltros && (
            <button type="button" onClick={limpiar} className="btn-race mt-5">
              Limpiar filtros
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibles.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      )}
    </>
  );
}