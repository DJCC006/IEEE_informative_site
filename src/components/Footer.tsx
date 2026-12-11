import logoUnitec from '../assets/logo-unitec.png';
import logoIeee from '../assets/logo-ieee.png';
import { brand, cta, navLinks } from '../data/content';
import { InstagramIcon } from './icons/InstagramIcon';

export function Footer({ onJoin }: { onJoin: () => void }) {
  return (
    <footer className="bg-ieee-blue px-4 pt-12 pb-32 text-white">
      <div className="mx-auto max-w-xl">
        <p className="text-[1.75rem] leading-tight font-extrabold">
          {cta.question} <span className="text-accent">{cta.action}</span>
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onJoin}
            aria-haspopup="dialog"
            className="h-12 rounded-xl bg-accent text-base font-extrabold text-ieee-navy transition active:scale-[0.98]"
          >
            Pre-regístrate ahora
          </button>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white/10 text-base font-bold ring-1 ring-white/25 transition active:scale-[0.98]"
          >
            <InstagramIcon className="size-5" />
            {brand.instagramHandle}
          </a>
        </div>

        <nav aria-label="Secciones" className="mt-10">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="underline-offset-4 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
          <img src={logoUnitec} alt="UNITEC IEEE Student Branch" width={256} height={80} loading="lazy" className="h-8 w-auto" />
          <span className="h-6 w-0.5 rounded-full bg-ieee-navy" aria-hidden="true" />
          <img src={logoIeee} alt="IEEE" width={260} height={80} loading="lazy" className="h-6 w-auto" />
        </div>

        <p className="mt-6 text-xs text-white/60">
          © {new Date().getFullYear()} {brand.name} · UNITEC Honduras
        </p>
      </div>
    </footer>
  );
}
