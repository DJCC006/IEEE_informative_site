import { useState } from 'react';
import { m, useMotionValueEvent, useScroll } from 'motion/react';
import logoUnitec from '../assets/logo-unitec.png';
import logoIeee from '../assets/logo-ieee.png';
import { brand } from '../data/content';
import { InstagramIcon } from './icons/InstagramIcon';

/**
 * Header flotante tipo "píldora de cristal":
 *  - logos UNITEC IEEE Student Branch | IEEE
 *  - acceso directo a Instagram con el handle visible
 *  - barra amarilla de progreso de lectura en el borde inferior
 *  - gana sombra y opacidad al hacer scroll
 */
export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8));

  return (
    <header className="sticky top-0 z-40 px-3 pt-[max(0.5rem,env(safe-area-inset-top))]">
      <div
        className={`relative mx-auto flex h-14 max-w-xl items-center justify-between gap-2 overflow-clip rounded-2xl pr-1.5 pl-3.5 ring-1 backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${
          scrolled ? 'bg-white/85 shadow-soft ring-ieee-navy/10' : 'bg-white/60 ring-ieee-navy/5'
        }`}
      >
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label={`${brand.name}, ir al inicio`}>
          <img src={logoUnitec} alt="UNITEC IEEE Student Branch" width={256} height={80} className="h-7 w-auto" />
          <span className="h-6 w-px shrink-0 bg-ieee-navy/25" aria-hidden="true" />
          <img src={logoIeee} alt="IEEE" width={260} height={80} className="h-5 w-auto" />
        </a>

        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Síguenos en Instagram @${brand.instagramHandle}`}
          className="group flex h-11 shrink-0 items-center gap-2 rounded-xl bg-ieee-navy pr-3 pl-1.5 text-white transition active:scale-95"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-[#f59e0b] text-ieee-navy">
            <InstagramIcon className="size-[1.05rem]" />
          </span>
          <span className="flex flex-col text-left leading-none">
            <span className="text-[0.6rem] font-semibold tracking-wide text-white/60 uppercase">Síguenos</span>
            <span className="mt-0.5 text-[0.78rem] font-bold">@{brand.instagramHandle}</span>
          </span>
        </a>

        {/* Progreso de lectura */}
        <m.span
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent"
        />
      </div>
    </header>
  );
}
