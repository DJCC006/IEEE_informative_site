import { AnimatePresence, m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { brand, cta } from '../data/content';
import { InstagramIcon } from './icons/InstagramIcon';

interface StickyCTAProps {
  onJoin: () => void;
  /** Se oculta cuando el footer (que tiene su propio CTA) está en pantalla. */
  hidden: boolean;
}

/** Dock inferior al alcance del pulgar. */
export function StickyCTA({ onJoin, hidden }: StickyCTAProps) {
  return (
    <AnimatePresence>
      {!hidden && (
        <m.div
          key="dock"
          initial={{ y: 140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 140, opacity: 0, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pt-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          {/* Degradado que separa el dock del contenido que pasa por debajo */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-white via-white/80 to-transparent"
          />
          <div className="pointer-events-auto relative mx-auto flex max-w-xl items-center gap-2 overflow-clip rounded-[1.35rem] bg-gradient-to-r from-ieee-navy to-ieee-blue p-1.5 shadow-lift ring-1 ring-white/10">
            <span aria-hidden="true" className="bg-dots-light absolute inset-0" />
            {/* Brillo superior sutil */}
            <span aria-hidden="true" className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            <p className="relative min-w-0 flex-1 pl-3 text-[0.8rem] leading-[1.15] font-bold text-white">
              {cta.question}
            </p>

            <button
              type="button"
              onClick={onJoin}
              aria-haspopup="dialog"
              className="relative flex h-12 shrink-0 items-center gap-1.5 overflow-clip rounded-2xl bg-accent pr-3 pl-4 text-[0.9rem] font-extrabold text-ieee-navy shadow-[0_6px_18px_-4px_rgb(250_204_21/0.6)] transition active:scale-95"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden"
              />
              <span className="relative">{cta.action}</span>
              <ArrowRight className="relative size-4" aria-hidden="true" />
            </button>

            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram @${brand.instagramHandle}`}
              className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15 transition active:scale-95"
            >
              <InstagramIcon className="size-[1.35rem]" />
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
