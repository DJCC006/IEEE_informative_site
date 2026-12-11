/**
 * Contenido del tríptico "UNITEC IEEE Student Branch" (@Balam.ieee).
 *
 * Fuente única de verdad para TODO el texto de la app. Los componentes UI
 * solo leen de aquí: para corregir un texto no hace falta tocar componentes.
 *
 * Convenciones:
 *  - `description` / `text` = texto ORIGINAL del panfleto (solo se corrigieron tildes).
 *  - `fact`, `detail`, `focus`, `badges` = contenido COMPLEMENTARIO creado para la
 *    versión digital (no aparece en el panfleto). Ver HANDOFF.md → Decisiones.
 */
import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Cpu,
  Eye,
  Globe2,
  HeartHandshake,
  Mic,
  Target,
  Trophy,
  Users,
} from 'lucide-react';

export const brand = {
  name: 'UNITEC IEEE Student Branch',
  shortName: 'IEEE UNITEC',
  instagramHandle: 'Balam.ieee',
  instagramUrl: 'https://www.instagram.com/balam.ieee/',
} as const;

/* ------------------------------------------------------------------ */
/* ¿Quiénes Somos?                                                    */
/* ------------------------------------------------------------------ */

export interface IdentityTab {
  id: 'mision' | 'vision';
  label: string;
  icon: LucideIcon;
  text: string;
}

export const about = {
  title: '¿Quiénes Somos?',
  subtitle: 'La comunidad de ingeniería y tecnología más grande del mundo, en UNITEC Honduras',
  photoAlt:
    'Miembros de la rama estudiantil IEEE UNITEC posando juntos en el IX Congreso de Ingeniería CIMEQH 2026',
  watermark: 'HONDURAS',
  tabs: [
    {
      id: 'mision',
      label: 'Nuestra Misión',
      icon: Target,
      text: 'Fomentar la innovación tecnológica y la excelencia académica para el beneficio de la humanidad',
    },
    {
      id: 'vision',
      label: 'Nuestra Visión',
      icon: Eye,
      text: 'Ser la plataforma líder para el desarrollo técnico, científico y profesional de los futuros ingenieros de Honduras.',
    },
  ] satisfies IdentityTab[],
};

/* ------------------------------------------------------------------ */
/* Actividades y Proyectos                                            */
/* ------------------------------------------------------------------ */

export interface Activity {
  id: string;
  icon: LucideIcon;
  title: string;
  /** Texto original del panfleto (después de los dos puntos). */
  description: string;
  badges: string[];
  /** Dato atractivo que aparece al expandir la tarjeta. */
  fact: { label: string; text: string };
}

export const activitiesSection = {
  eyebrow: 'Lo que hacemos',
  title: 'Actividades y Proyectos',
  subtitle: 'Aprende, experimenta y crea con nosotros.',
  imageAlt: 'Brazos robóticos industriales trabajando en una línea de ensamblaje de circuitos',
  hint: 'Toca una tarjeta para descubrir más',
};

export const activities: Activity[] = [
  {
    id: 'talleres',
    icon: Cpu,
    title: 'Talleres y Bootcamp Técnicos',
    description: 'Robótica, IA, Desarrollo Web, IoT, Impresión 3D y Hardware.',
    badges: ['Robótica', 'IA', 'Desarrollo Web', 'IoT', 'Impresión 3D', 'Hardware'],
    fact: {
      label: 'Aprende haciendo',
      text: 'Nada de solo teoría: en cada taller pones las manos en el hardware y el código, y sales con un proyecto que puedes mostrar en tu portafolio o CV.',
    },
  },
  {
    id: 'competencias',
    icon: Trophy,
    title: 'Competencias Globales',
    description: 'Participación en IEEEXtreme 24H Programming, Hackathons y concursos de robótica.',
    badges: ['IEEEXtreme 24H', 'Hackathons', 'Robótica'],
    fact: {
      label: '¿Sabías que…?',
      text: 'IEEEXtreme es un maratón de programación de 24 horas seguidas en el que miles de estudiantes de todo el mundo compiten en equipos de hasta 3 personas. ¡Tu equipo puede representar a Honduras!',
    },
  },
  {
    id: 'visitas',
    icon: Mic,
    title: 'Visitas Técnicas y Charlas',
    description: 'Conexiones con la industria tecnológica y expertos nacionales e internacionales.',
    badges: ['Industria', 'Expertos nacionales', 'Expertos internacionales'],
    fact: {
      label: 'Más allá del aula',
      text: 'Conoce por dentro cómo trabajan las empresas de tecnología y conversa con profesionales que pueden convertirse en tus mentores, o en tu próximo empleador.',
    },
  },
  {
    id: 'impacto',
    icon: HeartHandshake,
    title: 'Proyectos de Impacto Social',
    description: 'Desarrollo de soluciones tecnológicas para comunidades de Honduras.',
    badges: ['Comunidades', 'Honduras', 'Tecnología con propósito'],
    fact: {
      label: 'Ingeniería con propósito',
      text: 'Lleva lo que aprendes en clase a problemas reales: diseña, construye y entrega soluciones que mejoran la vida de comunidades hondureñas.',
    },
  },
];

/* ------------------------------------------------------------------ */
/* Beneficios de Ser Miembro                                          */
/* ------------------------------------------------------------------ */

export interface Chapter {
  id: string;
  short: string;
  name: string;
  focus: string;
}

export interface Benefit {
  id: string;
  icon: LucideIcon;
  title: string;
  /** Texto original del panfleto (después de los dos puntos). */
  description: string;
  detail?: string;
  /** Solo para "Capítulos Técnicos y Grupos de Afinidad". */
  chapters?: Chapter[];
  /** Cierre del listado original ("etc."). */
  chaptersMore?: string;
}

export const benefitsSection = {
  eyebrow: 'Por qué unirte',
  title: 'Beneficios de Ser Miembro',
  subtitle: 'Lleva tu carrera al siguiente nivel',
  imageAlt: 'Estudiantes de ingeniería cableando un tablero eléctrico durante un taller práctico',
  watermark: 'INGENIERÍA',
  chaptersHint: 'Toca un capítulo para conocer su enfoque',
};

export const chapters: Chapter[] = [
  {
    id: 'wie',
    short: 'WIE',
    name: 'Women in Engineering',
    focus:
      'Grupo de afinidad que impulsa la participación y el liderazgo de mujeres en la ingeniería y la ciencia, e inspira a más niñas y jóvenes a elegir carreras STEM.',
  },
  {
    id: 'cs',
    short: 'Computer Society',
    name: 'IEEE Computer Society',
    focus:
      'Capítulo técnico de computación: desarrollo de software, inteligencia artificial, ciencia de datos, ciberseguridad y arquitectura de computadoras.',
  },
  {
    id: 'embs',
    short: 'EMBS',
    name: 'Engineering in Medicine and Biology Society',
    focus:
      'Ingeniería aplicada a la salud: ingeniería biomédica, dispositivos médicos, bioinstrumentación y procesamiento de señales biológicas.',
  },
  {
    id: 'pes',
    short: 'PES',
    name: 'Power & Energy Society',
    focus:
      'Sistemas eléctricos de potencia y energía: generación, energías renovables, redes inteligentes y eficiencia energética.',
  },
];

export const benefits: Benefit[] = [
  {
    id: 'xplore',
    icon: BookOpen,
    title: 'Acceso a IEEE Xplore®',
    description: 'Base de datos de investigación y papers científicos de nivel mundial.',
    detail:
      'Consulta artículos de revistas, actas de conferencias y estándares técnicos para tus clases, tu tesis o tu próximo proyecto.',
  },
  {
    id: 'networking',
    icon: Globe2,
    title: 'Networking Global',
    description: 'Conexión con miles de profesionales, investigadores y ramas a nivel internacional.',
    detail:
      'Comparte con otras ramas estudiantiles, asiste a congresos y construye una red de contactos que te acompañará durante toda tu carrera.',
  },
  {
    id: 'capitulos',
    icon: Users,
    title: 'Capítulos Técnicos y Grupos de Afinidad',
    description: 'WIE (Women in Engineering), Computer Society, EMBS, PES, etc.',
    chapters,
    chaptersMore: 'etc.',
  },
];

/* ------------------------------------------------------------------ */
/* CTA y pre-registro                                                 */
/* ------------------------------------------------------------------ */

export const cta = {
  question: '¿Listo para innovar?',
  action: '¡Únete hoy mismo!',
};

export const preRegistration = {
  title: 'Pre-registro',
  description:
    'Déjanos tus datos y te contactaremos con los siguientes pasos para formar parte de la rama.',
  fields: {
    nombre: { label: 'Nombre completo', placeholder: 'Ej. Ana Martínez' },
    carrera: { label: 'Carrera', placeholder: 'Ej. Ingeniería en Sistemas' },
    contacto: {
      label: 'Número de cuenta o teléfono',
      placeholder: 'Ej. 12345678',
      hint: 'Tu número de cuenta UNITEC o tu número de celular.',
    },
  },
  /** Sugerencias del campo Carrera (el campo acepta texto libre). */
  careerSuggestions: [
    'Ingeniería en Sistemas Computacionales',
    'Ingeniería en Mecatrónica',
    'Ingeniería en Telecomunicaciones y Electrónica',
    'Ingeniería Industrial y de Sistemas',
    'Ingeniería en Energía',
    'Ingeniería Biomédica',
    'Ingeniería Civil',
  ],
  submit: 'Enviar pre-registro',
  sending: 'Enviando…',
  successTitle: '¡Te damos la bienvenida!',
  successText: 'Recibimos tus datos. Muy pronto te contactaremos. Mientras tanto, síguenos en Instagram.',
  errorText: 'No pudimos enviar tu registro. Revisa tu conexión e inténtalo de nuevo.',
};

export const navLinks = [
  { href: '#quienes-somos', label: '¿Quiénes Somos?' },
  { href: '#actividades', label: 'Actividades' },
  { href: '#beneficios', label: 'Beneficios' },
];
