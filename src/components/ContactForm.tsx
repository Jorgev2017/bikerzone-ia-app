'use client';

import { useState } from 'react';

type Estado = 'idle' | 'enviando' | 'ok' | 'error';
type Campo = 'nombre' | 'email' | 'mensaje';
type Errores = Partial<Record<Campo, string>>;

const VACIO = { nombre: '', email: '', mensaje: '' };

export default function ContactForm() {
  const [valores, setValores] = useState(VACIO);
  const [estado, setEstado] = useState<Estado>('idle');
  const [errores, setErrores] = useState<Errores>({});
  const [errorGeneral, setErrorGeneral] = useState('');

  const cambiar =
    (campo: Campo) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValores((v) => ({ ...v, [campo]: e.target.value }));

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEstado('enviando');
    setErrores({});
    setErrorGeneral('');

    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valores),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setValores(VACIO);
        setEstado('ok');
        return;
      }
      if (res.status === 422 && data.errores) {
        setErrores(data.errores);
        setEstado('idle');
        return;
      }
      setErrorGeneral(data.error ?? 'No se pudo enviar el mensaje.');
      setEstado('error');
    } catch {
      setErrorGeneral('No hay conexión con el servidor. Inténtalo de nuevo.');
      setEstado('error');
    }
  }

  if (estado === 'ok') {
    return (
      <div className="border-l-8 border-brand bg-white p-8" role="status">
        <p className="font-display text-3xl font-extrabold uppercase">
          Mensaje enviado
        </p>
        <p className="mt-2 text-muted">
          Recibimos tu consulta. Gracias por escribirnos.
        </p>
        <button
          type="button"
          onClick={() => setEstado('idle')}
          className="btn-brand mt-6 cursor-pointer"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const input = (campo: Campo) =>
    `w-full border-2 bg-white px-4 py-3 placeholder:text-muted ${
      errores[campo] ? 'border-brand' : 'border-navy'
    }`;

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="flex flex-col gap-5 border-l-8 border-brand bg-white p-6 md:p-8"
    >
      <div>
        <label htmlFor="nombre" className="mb-1 block text-sm font-medium">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          maxLength={100}
          value={valores.nombre}
          onChange={cambiar('nombre')}
          aria-invalid={!!errores.nombre}
          aria-describedby={errores.nombre ? 'error-nombre' : undefined}
          className={input('nombre')}
        />
        {errores.nombre && (
          <p id="error-nombre" className="mt-1 text-sm font-medium text-brand-dark">
            {errores.nombre}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={valores.email}
          onChange={cambiar('email')}
          aria-invalid={!!errores.email}
          aria-describedby={errores.email ? 'error-email' : undefined}
          className={input('email')}
        />
        {errores.email && (
          <p id="error-email" className="mt-1 text-sm font-medium text-brand-dark">
            {errores.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-1 block text-sm font-medium">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={6}
          maxLength={1000}
          value={valores.mensaje}
          onChange={cambiar('mensaje')}
          aria-invalid={!!errores.mensaje}
          aria-describedby={errores.mensaje ? 'error-mensaje' : undefined}
          className={input('mensaje')}
        />
        <div className="mt-1 flex justify-between gap-4 text-sm">
          {errores.mensaje ? (
            <p id="error-mensaje" className="font-medium text-brand-dark">
              {errores.mensaje}
            </p>
          ) : (
            <span />
          )}
          <span className="text-muted">{valores.mensaje.length}/1000</span>
        </div>
      </div>

      {errorGeneral && (
        <p role="alert" className="border-l-4 border-brand bg-brand/10 p-3 text-sm font-medium">
          {errorGeneral}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={estado === 'enviando'}
          className="btn-brand cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          {estado === 'enviando' ? 'Enviando...' : 'Enviar mensaje'}
        </button>
      </div>
    </form>
  );
}