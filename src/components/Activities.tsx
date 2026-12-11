import { useRef, useState, type ReactNode } from 'react';
import { m } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import roboticsImg from '../assets/robotics.webp';
import { activities, activitiesSection, type Activity } from '../data/content';
import { SectionHeading } from './SectionHeading';

export function Activities() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const total = activities.length;

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + 12; // ancho de tarjeta + gap-3
    setIndex(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  };

  const goTo = (i: number) => {
    const el = scrollerRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: 'smooth' });
  };

  return (
    <section
      id="actividades"
      aria-labelledby="actividades-title"
      className="relative overflow-clip bg-[#f2f7fb] px-4 pt-16 pb-14"
    >
      <span aria-hidden="true" className="bg-dots absolute inset-x-0 top-0 h-72 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto max-w-xl">
        <SectionHeading id="actividades-title" {...activitiesSection} />

        {/* Imagen en "laptop", como en el panfleto */}
        <m.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative mx-auto mt-8 w-[90%]"
        >
          <div className="overflow-clip rounded-t-2xl border-[6px] border-b-[12px] border-[#0b1220] bg-[#0b1220] shadow-lift">
            <img
              src={roboticsImg}
              alt={activitiesSection.imageAlt}
              width={456}
              height={282}
              loading="lazy"
              decoding="async"
              className="aspect-[456/282] w-full object-cover"
            />
          </div>
          <div className="relative -mx-[6%] h-3 rounded-b-xl bg-gradient-to-b from-slate-200 to-slate-300 shadow-soft" aria-hidden="true">
            <span className="absolute top-0 left-1/2 h-1 w-16 -translate-x-1/2 rounded-b-md bg-slate-400/60" />
          </div>
          <span className="absolute -top-3 -right-2 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-ieee-navy shadow-soft">
            {total} pilares
          </span>
        </m.figure>

        {/* Encabezado del carrusel: contador + flechas */}
        <div className="mt-10 mb-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-500" aria-live="polite">
            <span className="text-lg font-extrabold text-ieee-navy tabular-nums">{String(index + 1).padStart(2, '0')}</span>
            <span className="mx-1 text-slate-300">/</span>
            <span className="tabular-nums">{String(total).padStart(2, '0')}</span>
            <span className="ml-2 text-xs">{activitiesSection.hint}</span>
          </p>
          <div className="flex gap-2">
            <CarouselButton label="Actividad anterior" disabled={index === 0} onClick={() => goTo(index - 1)}>
              <ArrowLeft className="size-[1.1rem]" />
            </CarouselButton>
            <CarouselButton label="Actividad siguiente" disabled={index === total - 1} onClick={() => goTo(index + 1)}>
              <ArrowRight className="size-[1.1rem]" />
            </CarouselButton>
          </div>
        </div>
      </div>

      {/* Componente interactivo 2: carrusel táctil (scroll-snap nativo, sin librerías) */}
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Actividades y proyectos"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-6 sm:mx-auto sm:max-w-xl sm:px-0"
      >
        {activities.map((activity, i) => (
          <ActivityCard key={activity.id} activity={activity} position={i + 1} total={total} />
        ))}
        {/* Espaciador para que la última tarjeta pueda alinearse al inicio */}
        <span aria-hidden="true" className="w-[6%] shrink-0" />
      </div>

      {/* Indicadores */}
      <div className="flex justify-center gap-1.5">
        {activities.map((a, i) => (
          <button
            key={a.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Ir a ${a.title}`}
            aria-current={i === index}
            className="grid h-6 place-items-center px-0.5"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-ieee-blue' : 'w-1.5 bg-ieee-blue/25'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

function CarouselButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full bg-white text-ieee-navy shadow-soft ring-1 ring-ieee-navy/10 transition active:scale-95 disabled:opacity-40"
    >
      {children}
    </button>
  );
}

interface ActivityCardProps {
  activity: Activity;
  position: number;
  total: number;
}

/** Tarjeta con dos caras: frente (contenido del panfleto) y "Dato curioso" (amarilla). */
function ActivityCard({ activity, position, total }: ActivityCardProps) {
  const [showFact, setShowFact] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const flip = (next: boolean) => {
    setShowFact(next);
    // Mueve el foco a la cara visible (accesibilidad de teclado / lector de pantalla)
    requestAnimationFrame(() => (next ? closeRef : openRef).current?.focus({ preventScroll: true }));
  };
  const Icon = activity.icon;
  const factId = `dato-${activity.id}`;

  return (
    <article
      aria-roledescription="diapositiva"
      aria-label={`${position} de ${total}: ${activity.title}`}
      className="relative grid w-[84%] shrink-0 snap-start grid-rows-[1fr] overflow-clip rounded-[1.75rem] bg-gradient-to-br from-ieee-navy via-[#00497f] to-ieee-electric text-white shadow-lift sm:w-[22rem]"
    >
      {/* Capa de profundidad: puntos, halo amarillo e ícono gigante translúcido */}
      <span aria-hidden="true" className="bg-dots-light absolute inset-0" />
      <span aria-hidden="true" className="absolute -top-16 -right-16 size-44 rounded-full bg-accent/25 blur-3xl" />
      <Icon aria-hidden="true" className="absolute -right-8 -bottom-8 size-44 text-white/[0.06]" strokeWidth={1.25} />

      {/* Frente */}
      <m.div
        initial={false}
        animate={{ opacity: showFact ? 0 : 1, scale: showFact ? 0.96 : 1 }}
        transition={{ duration: 0.25 }}
        aria-hidden={showFact}
        className={`relative col-start-1 row-start-1 flex min-h-[23rem] flex-col p-5 ${showFact ? 'invisible' : ''}`}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold text-accent tabular-nums">{String(position).padStart(2, '0')}</span>
          <span className="h-px flex-1 bg-white/20" aria-hidden="true" />
          <span className="grid size-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
            <Icon className="size-6" aria-hidden="true" />
          </span>
        </div>

        <h3 className="mt-6 text-[1.35rem] leading-tight font-extrabold [text-wrap:balance]">{activity.title}</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-white/80">{activity.description}</p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Temas">
          {activity.badges.map((badge) => (
            <li key={badge} className="rounded-full bg-white/10 px-2.5 py-1 text-[0.72rem] font-semibold text-white/90 ring-1 ring-white/15">
              {badge}
            </li>
          ))}
        </ul>

        <button
          type="button"
          ref={openRef}
          onClick={() => flip(true)}
          aria-expanded={showFact}
          aria-controls={factId}
          className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-white/10 text-sm font-bold text-accent ring-1 ring-accent/40 transition active:scale-[0.98]"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          {activity.fact.label}
        </button>
      </m.div>

      {/* Reverso: dato atractivo */}
      <m.div
        id={factId}
        initial={false}
        animate={{ opacity: showFact ? 1 : 0, scale: showFact ? 1 : 1.04 }}
        transition={{ duration: 0.25 }}
        aria-hidden={!showFact}
        className={`relative col-start-1 row-start-1 flex flex-col bg-accent p-5 text-ieee-navy ${showFact ? '' : 'invisible'}`}
      >
        <span aria-hidden="true" className="bg-dots absolute inset-0 opacity-60" />
        <div className="relative flex items-center gap-2">
          <Sparkles className="size-5" aria-hidden="true" />
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase">{activity.fact.label}</p>
        </div>
        <p className="relative mt-4 text-[1.1rem] leading-relaxed font-semibold">{activity.fact.text}</p>
        <button
          type="button"
          ref={closeRef}
          onClick={() => flip(false)}
          className="relative mt-auto flex h-11 items-center justify-center gap-2 rounded-xl bg-ieee-navy text-sm font-bold text-white transition active:scale-[0.98]"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Volver
        </button>
      </m.div>
    </article>
  );
}
