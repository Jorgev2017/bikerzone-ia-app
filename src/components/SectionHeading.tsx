interface Props {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
}

export default function SectionHeading({ children, tone = 'light' }: Props) {
  return (
    <div>
      <h2
        className={`font-display text-4xl font-bold uppercase md:text-5xl ${
          tone === 'dark' ? 'text-white' : 'text-navy'
        }`}
      >
        {children}
      </h2>
      <span className="mt-3 block h-1 w-14 bg-brand" aria-hidden="true" />
    </div>
  );
}