import { NextResponse } from 'next/server';
import { getProductos } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') ?? undefined;
  const categoria = searchParams.get('categoria') ?? undefined;

  try {
    const productos = await getProductos({ q, categoria });
    return NextResponse.json({ total: productos.length, productos });
  } catch (error) {
    console.error('GET /api/productos:', error);
    return NextResponse.json(
      { error: 'No se pudieron obtener los productos.' },
      { status: 500 }
    );
  }
}