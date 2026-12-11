interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function SectionHeading({ id, eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <header className="relative">
      <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-ieee-electric uppercase">
        <span className="h-1 w-6 rounded-full bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-[2rem] leading-[1.05] font-extrabold tracking-tight text-ieee-blue">
        {title}
      </h2>
      <p className="mt-2 text-lg leading-snug font-bold text-slate-900">{subtitle}</p>
    </header>
  );
}
