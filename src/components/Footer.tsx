import type { Ref } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import logoUnitec from '../assets/logo-unitec.png';
import logoIeee from '../assets/logo-ieee.png';
import { brand, cta, footer, navLinks } from '../data/content';
import { InstagramIcon } from './icons/InstagramIcon';
import { Stripes, Swoosh } from './Decorations';

interface FooterProps {
  onJoin: () => void;
  ref?: Ref<HTMLElement>;
}

export function Footer({ onJoin, ref }: FooterProps) {
  return (
    <footer ref={ref} className="relative overflow-clip bg-ieee-blue text-white">
      {/* Curva superior: transición suave desde la sección blanca */}
      <svg aria-hidden="true" viewBox="0 0 400 40" preserveAspectRatio="none" className="block h-8 w-full fill-white">
        <path d="M0 0h400v8C300 40 100 40 0 8Z" />
      </svg>
      <span aria-hidden="true" className="bg-dots-light absolute inset-0" />
      <Swoosh className="-right-32 top-44 w-56 opacity-80" />

      <div className="relative mx-auto max-w-xl px-5 pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <p className="text-xs font-bold tracking-[0.14em] text-accent uppercase">{footer.eyebrow}</p>
        <h2 className="mt-3 max-w-[16ch] text-[2.1rem] leading-[1.05] font-extrabold tracking-tight [text-wrap:balance]">
          {cta.question} <span className="text-accent">{cta.action}</span>
        </h2>

        <button
          type="button"
          onClick={onJoin}
          aria-haspopup="dialog"
          className="mt-7 flex h-14 w-full items-center justify-between rounded-2xl bg-accent pr-2 pl-5 text-base font-extrabold text-ieee-navy shadow-[0_10px_30px_-8px_rgb(250_204_21/0.55)] transition active:scale-[0.98]"
        >
          {footer.joinLabel}
          <span className="grid size-10 place-items-center rounded-xl bg-ieee-navy text-accent">
            <ArrowRight className="size-5" aria-hidden="true" />
          </span>
        </button>

        {/* Tarjeta de perfil de Instagram */}
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center gap-3.5 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm transition active:scale-[0.98]"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent via-[#f59e0b] to-[#ec4899] p-[2px]">
            <span className="grid size-full place-items-center rounded-full bg-ieee-navy">
              <InstagramIcon className="size-5" />
            </span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-bold">@{brand.instagramHandle}</span>
            <span className="block text-[0.8rem] leading-snug text-white/70">{footer.instagramPitch}</span>
          </span>
          <span className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-ieee-navy">Seguir</span>
        </a>

        <nav aria-label="Secciones" className="mt-10 border-t border-white/15 pt-6">
          <ul className="grid grid-cols-3 gap-2 text-center text-[0.8rem] font-semibold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex h-11 items-center justify-center rounded-xl bg-white/5 px-1 text-white/85 ring-1 ring-white/10">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex items-end justify-between gap-4">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 shadow-soft">
            <img src={logoUnitec} alt="UNITEC IEEE Student Branch" width={256} height={80} loading="lazy" className="h-7 w-auto" />
            <span className="h-5 w-px bg-ieee-navy/25" aria-hidden="true" />
            <img src={logoIeee} alt="IEEE" width={260} height={80} loading="lazy" className="h-5 w-auto" />
          </div>
          <a
            href="#top"
            aria-label="Volver arriba"
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {brand.name}
            <br />
            UNITEC Honduras
          </p>
          <Stripes className="opacity-80" />
        </div>
      </div>
    </footer>
  );
}
