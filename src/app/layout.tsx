import type { Metadata } from 'next';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getCategorias } from '@/lib/data';
import type { Categoria } from '@/types';

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-barlow',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
});

export const metadata: Metadata = {
  title: {
    default: 'BikerZone | Accesorios para motociclistas',
    template: '%s | BikerZone',
  },
  description:
    'Catálogo de accesorios y equipamiento para motociclistas de las mejores marcas.',
};

async function cargarCategorias(): Promise<Categoria[]> {
  try {
    return await getCategorias();
  } catch {
    return [];
  }
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const categorias = await cargarCategorias();

  return (
    <html lang="es" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="flex min-h-screen flex-col bg-track text-ink antialiased">
        <AnnouncementBar />
        <Header categorias={categorias} />
        <main className="flex-1">{children}</main>
        <Footer categorias={categorias} />
      </body>
    </html>
  );
}