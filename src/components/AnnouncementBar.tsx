import Link from 'next/link';

export default function AnnouncementBar() {
  return (
    <div className="bg-navy text-white/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-sm">
        <p>Accesorios y equipamiento para motociclistas</p>
        <Link href="/contacto" className="hidden hover:text-white sm:inline">
          Contacto
        </Link>
      </div>
    </div>
  );
}