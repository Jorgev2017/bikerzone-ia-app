import type { Metadata } from 'next';
import CatalogoFiltros from '@/components/CatalogoFiltros';
import { getCategorias, getProductos } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Productos',
  description: 'Catálogo completo de accesorios para motociclistas.',
};

interface Props {
  searchParams: Promise<{ categoria?: string; q?: string }>;
}

export default async function ProductosPage({ searchParams }: Props) {
  const { categoria, q } = await searchParams;
  const [productos, categorias] = await Promise.all([
    getProductos(),
    getCategorias(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 border-l-8 border-race pl-4 font-display text-5xl font-extrabold uppercase italic">
        Productos
      </h1>
      <CatalogoFiltros
        productos={productos}
        categorias={categorias}
        categoriaInicial={categoria ?? ''}
        busquedaInicial={q ?? ''}
      />
    </div>
  );
}