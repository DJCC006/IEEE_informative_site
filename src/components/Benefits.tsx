import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Hand } from 'lucide-react';
import labImg from '../assets/lab.webp';
import { benefits, benefitsSection, type Benefit, type Chapter } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { Swoosh, Watermark } from './Decorations';

/** Aparición escalonada al entrar en pantalla. */
const reveal = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
});

export function Benefits() {
  const simple = benefits.filter((b) => !b.chapters);
  const chaptersBenefit = benefits.find((b) => b.chapters);

  return (
    <section id="beneficios" aria-labelledby="beneficios-title" className="relative overflow-clip px-4 pt-16 pb-20">
      <Watermark text={benefitsSection.watermark} className="-right-3 top-6" />
      <Swoosh className="-right-24 top-[26rem] w-56 rotate-12 opacity-80" />

      <div className="relative mx-auto max-w-xl">
        <SectionHeading id="beneficios-title" {...benefitsSection} />

        <m.figure {...reveal(0)} className="relative mt-8 mb-10 w-[88%]">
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
            className="relative aspect-[516/440] w-full rounded-[1.75rem] border-4 border-white object-cover shadow-lift"
          />
        </m.figure>

        {/* Componente interactivo 3: mosaico (bento) de beneficios */}
        <div className="grid grid-cols-2 gap-3">
          {simple.map((benefit, i) => (
            <BenefitTile key={benefit.id} benefit={benefit} index={i} />
          ))}
          {chaptersBenefit && <ChaptersTile benefit={chaptersBenefit} />}
        </div>
      </div>
    </section>
  );
}

function BenefitTile({ benefit, index }: { benefit: Benefit; index: number }) {
  const Icon = benefit.icon;
  return (
    <m.article
      {...reveal(index + 1)}
      className="relative flex flex-col overflow-clip rounded-3xl bg-white p-4 shadow-soft ring-1 ring-ieee-navy/[0.07]"
    >
      <Icon aria-hidden="true" className="absolute -right-5 -bottom-5 size-24 text-ieee-blue/[0.06]" strokeWidth={1.25} />
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-ieee-electric to-ieee-navy text-white shadow-[0_8px_16px_-6px_rgb(0_85_150/0.6)]">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {benefit.kicker && (
          <span className="rounded-full bg-accent/25 px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-ieee-navy uppercase">
            {benefit.kicker}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-[1.02rem] leading-tight font-extrabold text-ieee-navy [text-wrap:balance]">{benefit.title}</h3>
      <p className="relative mt-2 text-[0.88rem] leading-relaxed text-slate-600">{benefit.description}</p>
    </m.article>
  );
}

/** Mosaico ancho con los capítulos como botones (WIE, Computer Society, EMBS, PES). */
function ChaptersTile({ benefit }: { benefit: Benefit }) {
  const chapters = benefit.chapters as Chapter[];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = chapters.find((c) => c.id === selectedId) ?? null;
  const Icon = benefit.icon;

  return (
    <m.article
      {...reveal(3)}
      className="relative col-span-2 overflow-clip rounded-3xl bg-gradient-to-br from-ieee-navy via-[#00497f] to-ieee-electric p-5 text-white shadow-lift"
    >
      <span aria-hidden="true" className="bg-dots-light absolute inset-0" />
      <span aria-hidden="true" className="absolute -top-20 -left-16 size-48 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          {benefit.kicker && (
            <p className="text-[0.65rem] font-bold tracking-[0.14em] text-accent uppercase">{benefit.kicker}</p>
          )}
          <h3 className="mt-1 text-[1.2rem] leading-tight font-extrabold [text-wrap:balance]">{benefit.title}</h3>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>

      {/* Texto original del panfleto para lectores de pantalla; visualmente se muestra como chips */}
      <p className="sr-only">{benefit.description}</p>

      <div
        role="group"
        aria-label="Capítulos técnicos y grupos de afinidad"
        className="relative mt-5 flex flex-wrap items-center gap-2"
      >
        {chapters.map((chapter) => {
          const isActive = chapter.id === selectedId;
          return (
            <button
              key={chapter.id}
              type="button"
              aria-pressed={isActive}
              aria-controls="capitulo-detalle"
              onClick={() => setSelectedId(isActive ? null : chapter.id)}
              className={`h-10 rounded-xl px-3.5 text-[0.85rem] font-bold transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-accent text-ieee-navy shadow-[0_6px_16px_-4px_rgb(250_204_21/0.6)]'
                  : 'bg-white/10 text-white ring-1 ring-white/20'
              }`}
            >
              {chapter.id === 'wie' ? (
                <>
                  WIE <span className="font-medium opacity-75">(Women in Engineering)</span>
                </>
              ) : (
                chapter.short
              )}
            </button>
          );
        })}
        {benefit.chaptersMore && <span className="px-1 text-sm font-semibold text-white/60">{benefit.chaptersMore}</span>}
      </div>

      <div id="capitulo-detalle" aria-live="polite" className="relative mt-4">
        <AnimatePresence mode="wait" initial={false}>
          {selected ? (
            <m.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-white p-4 text-slate-700 shadow-soft"
            >
              <p className="text-[0.95rem] leading-tight font-extrabold text-ieee-navy">
                {selected.name}
              </p>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed">{selected.focus}</p>
            </m.div>
          ) : (
            <m.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-sm font-semibold text-white/70"
            >
              <Hand className="size-4 text-accent" aria-hidden="true" />
              {benefitsSection.chaptersHint}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </m.article>
  );
}
