import { m } from 'motion/react';
import { brand, cta } from '../data/content';
import { InstagramIcon } from './icons/InstagramIcon';

/** Barra fija inferior, al alcance del pulgar. */
export function StickyCTA({ onJoin }: { onJoin: () => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <m.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28, delay: 0.4 }}
        className="pointer-events-auto mx-auto flex max-w-xl items-center gap-2 rounded-2xl bg-ieee-navy/95 p-2 pl-4 shadow-2xl shadow-ieee-navy/40 ring-1 ring-white/10 backdrop-blur-md"
      >
        <p className="min-w-0 flex-1 text-[0.8rem] leading-tight font-bold text-white">{cta.question}</p>
        <button
          type="button"
          onClick={onJoin}
          aria-haspopup="dialog"
          className="h-12 shrink-0 rounded-xl bg-accent px-4 text-sm font-extrabold text-ieee-navy shadow-md shadow-black/20 transition active:scale-95"
        >
          {cta.action}
        </button>
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram @${brand.instagramHandle}`}
          className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition active:scale-95"
        >
          <InstagramIcon className="size-6" />
        </a>
      </m.div>
    </div>
  );
}
