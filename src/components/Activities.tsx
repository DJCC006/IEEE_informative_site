import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronDown, Hand, Sparkles } from 'lucide-react';
import roboticsImg from '../assets/robotics.webp';
import { activities, activitiesSection, type Activity } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { Stripes } from './Decorations';

export function Activities() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="actividades"
      aria-labelledby="actividades-title"
      className="relative bg-gradient-to-b from-card to-white px-4 py-14"
    >
      <div className="relative mx-auto max-w-xl">
        <SectionHeading id="actividades-title" {...activitiesSection} />

        {/* Imagen en "laptop", como en el panfleto */}
        <figure className="mx-auto mt-7 w-[92%]" aria-label={activitiesSection.imageAlt}>
          <div className="overflow-hidden rounded-t-xl border-[6px] border-b-[10px] border-slate-900 bg-slate-900 shadow-xl shadow-ieee-navy/20">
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
          <div className="relative -mx-[5%] h-2.5 rounded-b-lg bg-gradient-to-b from-slate-300 to-slate-200" aria-hidden="true">
            <span className="absolute top-0 left-1/2 h-1 w-14 -translate-x-1/2 rounded-b-md bg-slate-400/70" />
          </div>
        </figure>

        <p className="mt-8 mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
          <Hand className="size-4 text-ieee-electric" aria-hidden="true" />
          {activitiesSection.hint}
        </p>

        {/* Componente interactivo 2: tarjetas expandibles */}
        <ul className="space-y-3">
          {activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              open={openId === activity.id}
              onToggle={() => setOpenId((cur) => (cur === activity.id ? null : activity.id))}
            />
          ))}
        </ul>

        <Stripes className="mt-10 ml-auto" />
      </div>
    </section>
  );
}

interface ActivityCardProps {
  activity: Activity;
  open: boolean;
  onToggle: () => void;
}

function ActivityCard({ activity, open, onToggle }: ActivityCardProps) {
  const Icon = activity.icon;
  const panelId = `actividad-${activity.id}`;

  return (
    <li
      className={`rounded-2xl ring-1 transition-[background-color,box-shadow] duration-300 ${
        open ? 'bg-white shadow-lg shadow-ieee-navy/10 ring-ieee-blue/30' : 'bg-card ring-slate-200'
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-4 text-left transition-transform active:scale-[0.99]"
      >
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
            open ? 'bg-ieee-blue text-white' : 'bg-ieee-blue/10 text-ieee-blue'
          }`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base leading-tight font-extrabold text-ieee-navy">{activity.title}</span>
          <span className="mt-1 block text-[0.95rem] leading-snug text-slate-600">{activity.description}</span>
        </span>
        <m.span
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white text-ieee-blue ring-1 ring-slate-200"
        >
          <ChevronDown className="size-4" />
        </m.span>
      </button>

      <ul className="flex flex-wrap gap-1.5 px-4 pb-4" aria-label="Temas">
        {activity.badges.map((badge) => (
          <li
            key={badge}
            className="rounded-full bg-ieee-electric/10 px-2.5 py-1 text-xs font-semibold text-ieee-electric"
          >
            {badge}
          </li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={panelId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="mx-4 mb-4 rounded-xl border-l-4 border-accent bg-accent/15 p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-ieee-navy uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {activity.fact.label}
              </p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-800">{activity.fact.text}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}
