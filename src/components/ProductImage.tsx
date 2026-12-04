interface Props {
  src: string | null;
  alt: string;
  className?: string;
}

export default function ProductImage({ src, alt, className = '' }: Props) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#e9eef7] to-[#d3dcee] ${className}`}
      >
        <span
          aria-hidden="true"
          className="select-none font-display text-5xl font-extrabold text-navy/30"
        >
          BZ
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
  );
}