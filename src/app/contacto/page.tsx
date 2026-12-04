import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Escríbenos para consultar por productos, disponibilidad o pedidos.',
};

export default function ContactoPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-5">
      <div className="md:col-span-2">
        <h1 className="border-l-8 border-race pl-4 font-display text-5xl font-extrabold uppercase italic">
          Contacto
        </h1>
        <p className="mt-5 text-muted">
          Cuéntanos qué producto buscas o qué necesitas para tu moto. Déjanos tu
          consulta y tu correo electrónico.
        </p>
      </div>
      <div className="md:col-span-3">
        <ContactForm />
      </div>
    </div>
  );
}