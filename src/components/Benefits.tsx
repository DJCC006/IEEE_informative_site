import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronDown, Hand } from 'lucide-react';
import labImg from '../assets/lab.webp';
import { benefits, benefitsSection, type Benefit, type Chapter } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { Swoosh, Watermark } from './Decorations';

export function Benefits() {
  const [openId, setOpenId] = useState<string | null>(benefits[0].id);

  return (
    <section id="beneficios" aria-labelledby="beneficios-title" className="relative overflow-clip px-4 py-14">
      <Watermark text={benefitsSection.watermark} className="-right-3 top-6" />
      <Swoosh className="-right-24 bottom-24 w-56 rotate-12 opacity-80" />

      <div className="relative mx-auto max-w-xl">
        <SectionHeading id="beneficios-title" {...benefitsSection} />

        <figure className="relative mt-7 mb-9 w-[88%]">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[1.75rem] bg-accent"
          />
          <img
            src={labImg}
            alt={benefitsSection.imageAlt}
            width={516}
            height={440}
            loading="lazy"
            decoding="async"
            className="relative aspect-[516/440] w-full rounded-[1.75rem] border-4 border-white object-cover shadow-xl shadow-ieee-navy/15"
          />
        </figure>

        {/* Componente interactivo 3: acordeón de beneficios */}
        <div className="space-y-3">
          {benefits.map((benefit) => (
            <BenefitItem
              key={benefit.id}
              benefit={benefit}
              open={openId === benefit.id}
              onToggle={() => setOpenId((cur) => (cur === benefit.id ? null : benefit.id))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface BenefitItemProps {
  benefit: Benefit;
  open: boolean;
  onToggle: () => void;
}

function BenefitItem({ benefit, open, onToggle }: BenefitItemProps) {
  const Icon = benefit.icon;
  const panelId = `beneficio-${benefit.id}`;
  const buttonId = `${panelId}-btn`;

  return (
    <div
      className={`rounded-2xl ring-1 transition-[background-color,box-shadow] duration-300 ${
        open ? 'bg-white shadow-lg shadow-ieee-navy/10 ring-ieee-blue/30' : 'bg-card ring-slate-200'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center gap-3 p-4 text-left"
        >
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
              open ? 'bg-accent text-ieee-navy' : 'bg-ieee-blue/10 text-ieee-blue'
            }`}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span className="flex-1 text-base leading-tight font-extrabold text-ieee-navy">{benefit.title}</span>
          <m.span
            aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-ieee-blue ring-1 ring-slate-200"
          >
            <ChevronDown className="size-4" />
          </m.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5">
              {benefit.chapters ? (
                <ChapterPicker chapters={benefit.chapters} more={benefit.chaptersMore} />
              ) : (
                <>
                  <p className="text-[1.02rem] leading-relaxed text-slate-700">{benefit.description}</p>
                  {benefit.detail && (
                    <p className="mt-3 rounded-xl bg-card p-3 text-[0.95rem] leading-relaxed text-slate-600 ring-1 ring-slate-200">
                      {benefit.detail}
                    </p>
                  )}
                </>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Tags tocables de capítulos (WIE, Computer Society, EMBS, PES) con tarjeta de enfoque. */
function ChapterPicker({ chapters, more }: { chapters: Chapter[]; more?: string }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = chapters.find((c) => c.id === selectedId) ?? null;

  return (
    <div>
      {/* Texto original del panfleto, con cada capítulo como botón */}
      <p className="sr-only">WIE (Women in Engineering), Computer Society, EMBS, PES, {more}</p>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Capítulos técnicos y grupos de afinidad">
        {chapters.map((chapter) => {
          const isActive = chapter.id === selectedId;
          return (
            <button
              key={chapter.id}
              type="button"
              aria-pressed={isActive}
              aria-controls="capitulo-detalle"
              onClick={() => setSelectedId(isActive ? null : chapter.id)}
              className={`h-10 rounded-full px-4 text-sm font-bold ring-1 transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-ieee-blue text-white shadow-md shadow-ieee-blue/30 ring-ieee-blue'
                  : 'bg-white text-ieee-blue ring-ieee-blue/30'
              }`}
            >
              {chapter.id === 'wie' ? (
                <>
                  WIE <span className="font-medium opacity-80">(Women in Engineering)</span>
                </>
              ) : (
                chapter.short
              )}
            </button>
          );
        })}
        {more && <span className="px-1 text-sm font-semibold text-slate-500">{more}</span>}
      </div>

      <div id="capitulo-detalle" aria-live="polite" className="mt-3">
        <AnimatePresence mode="wait" initial={false}>
          {selected ? (
            <m.div
              key={selected.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl bg-ieee-navy p-4 text-white shadow-lg"
            >
              <p className="text-xs font-bold tracking-wide text-accent uppercase">{selected.short}</p>
              <p className="text-base leading-tight font-extrabold">{selected.name}</p>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/85">{selected.focus}</p>
            </m.div>
          ) : (
            <m.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-sm font-semibold text-slate-500"
            >
              <Hand className="size-4 text-ieee-electric" aria-hidden="true" />
              {benefitsSection.chaptersHint}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
