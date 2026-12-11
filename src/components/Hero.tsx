import { useRef, useState, type KeyboardEvent } from 'react';
import { m } from 'motion/react';
import groupPhoto from '../assets/group.webp';
import { about, brand } from '../data/content';
import { Swoosh, Watermark } from './Decorations';

export function Hero() {
  return (
    <section
      id="quienes-somos"
      aria-labelledby="quienes-somos-title"
      className="relative overflow-clip px-4 pt-6 pb-14"
    >
      <Swoosh className="-top-16 -left-20 w-56 opacity-90" />
      <Watermark text={about.watermark} className="-right-3 top-72" />

      <div className="relative mx-auto max-w-xl">
        {/* Foto grupal con marco amarillo desplazado, como en el panfleto */}
        <m.figure
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative mt-2 mb-9"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-3 -rotate-2 rounded-[1.75rem] bg-accent"
          />
          <img
            src={groupPhoto}
            alt={about.photoAlt}
            width={566}
            height={282}
            fetchPriority="high"
            className="relative aspect-[566/282] w-full rounded-[1.75rem] border-4 border-white object-cover shadow-xl shadow-ieee-navy/15"
          />
        </m.figure>

        <p className="mb-2 text-xs font-bold tracking-[0.14em] text-ieee-electric uppercase">{brand.name}</p>
        <h1
          id="quienes-somos-title"
          className="text-[clamp(2rem,9.4vw,2.6rem)] leading-[1.02] font-extrabold tracking-tight text-ieee-blue"
        >
          {about.title}
        </h1>
        <p className="mt-3 text-lg leading-snug font-bold text-slate-900">{about.subtitle}</p>

        <MissionVisionTabs />
      </div>
    </section>
  );
}

/** Componente interactivo 1: pill switch Misión / Visión. */
function MissionVisionTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = about.tabs;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="mt-7">
      <div
        role="tablist"
        aria-label="Misión y Visión"
        onKeyDown={onKeyDown}
        className="relative grid grid-cols-2 rounded-full bg-card p-1 ring-1 ring-slate-200"
      >
        <m.span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ieee-blue shadow-md shadow-ieee-blue/30"
          initial={false}
          animate={{ x: active === 0 ? '0%' : '100%' }}
          transition={{ type: 'spring', stiffness: 500, damping: 38 }}
        />
        {tabs.map((tab, i) => {
          const selected = i === active;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative z-10 flex h-11 items-center justify-center gap-1.5 rounded-full text-sm font-bold transition-colors duration-200 ${
                selected ? 'text-white' : 'text-ieee-navy/70'
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Ambos paneles comparten la misma celda del grid: la altura no "salta" al cambiar. */}
      <div className="mt-4 grid">
        {tabs.map((tab, i) => {
          const selected = i === active;
          return (
            <m.div
              key={tab.id}
              id={`panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              aria-hidden={!selected}
              initial={false}
              animate={{ opacity: selected ? 1 : 0, y: selected ? 0 : 8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`col-start-1 row-start-1 rounded-2xl border-l-4 border-accent bg-card p-5 ring-1 ring-slate-200 ${
                selected ? '' : 'pointer-events-none invisible'
              }`}
            >
              <h3 className="text-base font-extrabold text-ieee-blue">{tab.label}</h3>
              <p className="mt-1.5 text-[1.05rem] leading-relaxed text-slate-700">{tab.text}</p>
            </m.div>
          );
        })}
      </div>
    </div>
  );
}
