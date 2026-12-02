import { supabase } from './supabase';
import type { Categoria, Marca, Producto } from '@/types';

const SELECT_PRODUCTO = '*, categorias(nombre, slug), marcas(nombre, slug)';

export async function getProductosDestacados(limite = 4): Promise<Producto[]> {
  const { data, error } = await supabase
    .from('productos')
    .select(SELECT_PRODUCTO)
    .eq('activo', true)
    .eq('destacado', true)
    .order('created_at', { ascending: false })
    .limit(limite);

  if (error) throw new Error(`Error al cargar destacados: ${error.message}`);
  return (data ?? []) as unknown as Producto[];
}

export async function getProductos(
  filtros: { q?: string; categoria?: string } = {}
): Promise<Producto[]> {
  const { q, categoria } = filtros;

  let query = supabase
    .from('productos')
    .select(SELECT_PRODUCTO)
    .eq('activo', true)
    .order('nombre');

  if (categoria) {
    const { data: cat } = await supabase
      .from('categorias')
      .select('id')
      .eq('slug', categoria)
      .maybeSingle();
    if (!cat) return [];
    query = query.eq('categoria_id', cat.id);
  }

  if (q) {
    const termino = q.replace(/[%,()]/g, ' ').trim();
    if (termino) {
      query = query.or(
        `nombre.ilike.%${termino}%,descripcion_corta.ilike.%${termino}%`
      );
    }
  }

  const { data, error } = await query;
  if (error) throw new Error(`Error al cargar productos: ${error.message}`);
  return (data ?? []) as unknown as Producto[];
}

export async function getProductoBySlug(slug: string): Promise<Producto | null> {
  const { data, error } = await supabase
    .from('productos')
    .select(SELECT_PRODUCTO)
    .eq('slug', slug)
    .eq('activo', true)
    .maybeSingle();

  if (error) throw new Error(`Error al cargar el producto: ${error.message}`);
  return (data as unknown as Producto) ?? null;
}

export async function getProductosRelacionados(
  categoriaId: number,
  excluirId: number,
  limite = 4
): Promise<Producto[]> {
  const { data, error } = await supabase
    .from('productos')
    .select(SELECT_PRODUCTO)
    .eq('activo', true)
    .eq('categoria_id', categoriaId)
    .neq('id', excluirId)
    .limit(limite);

  if (error) throw new Error(`Error al cargar relacionados: ${error.message}`);
  return (data ?? []) as unknown as Producto[];
}

export async function getCategorias(): Promise<Categoria[]> {
  const { data, error } = await supabase
    .from('categorias')
    .select('*')
    .order('orden');

  if (error) throw new Error(`Error al cargar categorías: ${error.message}`);
  return (data ?? []) as Categoria[];
}

export async function getMarcas(): Promise<Marca[]> {
  const { data, error } = await supabase
    .from('marcas')
    .select('*')
    .order('nombre');

  if (error) throw new Error(`Error al cargar marcas: ${error.message}`);
  return (data ?? []) as Marca[];
}