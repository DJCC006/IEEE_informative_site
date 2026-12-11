import logoUnitec from '../assets/logo-unitec.png';
import logoIeee from '../assets/logo-ieee.png';
import { brand } from '../data/content';
import { InstagramIcon } from './icons/InstagramIcon';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-14 max-w-xl items-center justify-between gap-3 px-4">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label={`${brand.name}, ir al inicio`}>
          <img src={logoUnitec} alt="UNITEC IEEE Student Branch" width={256} height={80} className="h-8 w-auto" />
          <span className="h-6 w-0.5 shrink-0 rounded-full bg-ieee-navy" aria-hidden="true" />
          <img src={logoIeee} alt="IEEE" width={260} height={80} className="h-6 w-auto" />
        </a>
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Síguenos en Instagram @${brand.instagramHandle}`}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ieee-blue px-3.5 text-xs font-bold text-white shadow-sm transition active:scale-95"
        >
          <InstagramIcon className="size-4" />
          <span>Síguenos</span>
        </a>
      </div>
    </header>
  );
}
