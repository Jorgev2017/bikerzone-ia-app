interface Props {
  src: string | null;
  alt: string;
  className?: string;
}

export default function ProductImage({ src, alt, className = '' }: Props) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#d8d9dd] text-sm text-muted ${className}`}
      >
        Sin imagen
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
  );
}