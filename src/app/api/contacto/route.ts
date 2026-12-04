import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'El cuerpo de la solicitud no es un JSON válido.' },
      { status: 400 }
    );
  }

  const datos = (body ?? {}) as Record<string, unknown>;
  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  const email = typeof datos.email === 'string' ? datos.email.trim() : '';
  const mensaje = typeof datos.mensaje === 'string' ? datos.mensaje.trim() : '';

  const errores: Record<string, string> = {};
  if (nombre.length < 2 || nombre.length > 100) {
    errores.nombre = 'Escribe tu nombre (entre 2 y 100 caracteres).';
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    errores.email = 'Escribe un correo electrónico válido.';
  }
  if (mensaje.length < 10 || mensaje.length > 1000) {
    errores.mensaje = 'El mensaje debe tener entre 10 y 1000 caracteres.';
  }

  if (Object.keys(errores).length > 0) {
    return NextResponse.json({ errores }, { status: 422 });
  }

  const { error } = await supabase
    .from('mensajes_contacto')
    .insert({ nombre, email, mensaje });

  if (error) {
    console.error('POST /api/contacto:', error.message);
    return NextResponse.json(
      { error: 'No se pudo guardar el mensaje. Inténtalo más tarde.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}