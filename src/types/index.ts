export interface Categoria {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string | null;
  imagen_url: string | null;
  orden: number;
}

export interface Marca {
  id: number;
  nombre: string;
  slug: string;
  sitio_web: string | null;
}

export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  slug: string;
  descripcion_corta: string | null;
  descripcion: string | null;
  precio: number;
  precio_oferta: number | null;
  stock: number;
  imagen_url: string | null;
  destacado: boolean;
  activo: boolean;
  categoria_id: number | null;
  marca_id: number | null;
  categorias?: Pick<Categoria, 'nombre' | 'slug'> | null;
  marcas?: Pick<Marca, 'nombre' | 'slug'> | null;
}