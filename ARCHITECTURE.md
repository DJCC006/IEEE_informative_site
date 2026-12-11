# ARCHITECTURE — Panfleto digital UNITEC IEEE Student Branch

Web app *mobile-first* que digitaliza el tríptico informativo de **UNITEC IEEE Student Branch** (@Balam.ieee).
Se abre desde un código QR en el stand universitario, así que el objetivo es: carga rápida, navegación con una
sola mano y todo el contenido del panfleto en una narrativa vertical interactiva.

## Cómo ejecutar

```bash
npm install
npm run dev        # servidor local (también expuesto en la IP de la red para probar desde el celular)
npm run build      # typecheck (tsc) + build de producción en dist/
npm run preview    # sirve dist/ localmente
```

## Estructura de carpetas

```
panfleto_digital/
├── references/
│   └── ref_original.png        # Panfleto original (fuente de verdad visual y de textos)
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                 # Imágenes recortadas del panfleto (webp/png optimizados)
│   │   ├── group.webp          # Foto grupal (¿Quiénes Somos?)
│   │   ├── robotics.webp       # Brazos robóticos (Actividades)
│   │   ├── lab.webp            # Taller práctico (Beneficios)
│   │   ├── logo-unitec.png     # Logo UNITEC IEEE Student Branch (fondo transparente)
│   │   └── logo-ieee.png       # Logo IEEE (fondo transparente)
│   ├── data/
│   │   └── content.ts          # TODO el texto de la app (contenido separado de la UI)
│   ├── lib/
│   │   └── registration.ts     # Envío y validación del pre-registro
│   ├── components/
│   │   ├── Header.tsx          # Header sticky: logos + botón rápido a Instagram
│   │   ├── Hero.tsx            # ¿Quiénes Somos? + MissionVisionTabs (interactivo 1)
│   │   ├── Activities.tsx      # Actividades y Proyectos + ActivityCard (interactivo 2)
│   │   ├── Benefits.tsx        # Beneficios + acordeón + ChapterPicker (interactivo 3)
│   │   ├── Footer.tsx          # Cierre con CTA, navegación y logos
│   │   ├── StickyCTA.tsx       # Barra fija inferior (¿Listo para innovar? / ¡Únete hoy mismo! / Instagram)
│   │   ├── JoinModal.tsx       # Bottom sheet de pre-registro (Nombre, Carrera, Cuenta/Teléfono)
│   │   ├── SectionHeading.tsx  # Encabezado reutilizable de sección
│   │   ├── Decorations.tsx     # Watermark ("HONDURAS"/"INGENIERÍA"), Swoosh amarillo, Stripes
│   │   └── icons/
│   │       └── InstagramIcon.tsx  # SVG propio (lucide-react v1 ya no incluye íconos de marcas)
│   ├── App.tsx                 # Composición de secciones + estado del modal
│   ├── main.tsx                # Punto de entrada React
│   └── index.css               # Tailwind v4 + tokens de color (@theme) + estilos base
├── .claude/launch.json         # Config del servidor de desarrollo para el preview de Claude
├── .env.example                # VITE_REGISTRATION_ENDPOINT (opcional)
├── index.html                  # HTML base (lang="es", viewport-fit=cover, theme-color)
├── vite.config.ts
├── tsconfig.json
├── ARCHITECTURE.md             # Este archivo
└── HANDOFF.md                  # Bitácora, estado y próximos pasos
```

## Flujo de datos

```
src/data/content.ts  ──(import)──►  componentes de sección  ──►  App.tsx
                                                         ▲
                     App.tsx: estado `joinOpen` ─────────┘ (Footer / StickyCTA abren JoinModal)
JoinModal ──► lib/registration.ts ──► POST a VITE_REGISTRATION_ENDPOINT  |  localStorage (fallback)
```

- **Contenido vs UI:** `content.ts` exporta objetos tipados (`about`, `activities`, `benefits`, `chapters`,
  `cta`, `preRegistration`, `brand`). Cada ítem distingue el **texto original del panfleto**
  (`description`/`text`) del **contenido complementario digital** (`fact`, `detail`, `focus`, `badges`).
  Para corregir textos solo se edita este archivo.
- **Estado:** local en cada componente (`useState`). No hay router ni store global: es una sola página.
  El único estado compartido es `joinOpen` en `App.tsx`.
- **Pre-registro:** `submitPreRegistration()` hace POST JSON si existe `VITE_REGISTRATION_ENDPOINT`;
  si no, guarda en `localStorage` (`ieee-unitec:preregistros`). `validatePreRegistration()` valida nombre,
  carrera y un número de 8–12 dígitos.

## Componentes interactivos

| # | Componente | Patrón | Accesibilidad |
|---|------------|--------|---------------|
| 1 | `MissionVisionTabs` (Hero) | Pill switch con indicador animado (`x: 0% / 100%`). Ambos paneles comparten la misma celda de grid para que la altura no salte. | `role=tablist/tab/tabpanel`, flechas ← →, `aria-selected` |
| 2 | `ActivityCard` (Activities) | Tarjetas expandibles (una abierta a la vez) con ícono, badges y "dato atractivo". Animación de `height: auto`. | `aria-expanded`, `aria-controls` |
| 3 | `BenefitItem` + `ChapterPicker` (Benefits) | Acordeón; el ítem de capítulos tiene chips tocables (WIE, Computer Society, EMBS, PES) que muestran una tarjeta con su enfoque. | `aria-expanded`, `role=region`, `aria-pressed`, `aria-live` |
| — | `JoinModal` | Bottom sheet con spring, bloqueo de scroll, foco atrapado, Escape para cerrar, reset tras envío exitoso (para el siguiente visitante del stand). | `role=dialog`, `aria-modal`, `aria-invalid`, `aria-describedby` |

## Decisiones técnicas

- **React 19 + Vite 8 + TypeScript:** build instantáneo, HMR y salida estática (se puede hostear en
  GitHub Pages / Netlify / Vercel sin servidor).
- **Tailwind CSS v4 (`@tailwindcss/vite`):** sin `tailwind.config.js`; los colores de marca viven en
  `@theme` dentro de `index.css` (`ieee-navy`, `ieee-blue`, `ieee-electric`, `accent`, `card`).
- **Motion (`motion/react`) con `LazyMotion` + `domAnimation` + `m`:** carga solo las features de animación
  que se usan (sin layout/drag). `strict` impide importar `motion.*` por accidente.
  `MotionConfig reducedMotion="user"` respeta *prefers-reduced-motion*.
- **lucide-react:** íconos tree-shakeables. El ícono de Instagram es un SVG propio porque lucide v1 eliminó los de marcas.
- **Sin fuentes web:** pila `Open Sans → Segoe UI → system-ui` para no bloquear el render en datos móviles.
- **Mobile-first:** contenedor `max-w-xl`, objetivos táctiles ≥ 44 px, inputs de 16 px (evita el zoom de iOS),
  `env(safe-area-inset-bottom)` en la barra fija y el modal, `100dvh`, `touch-action: manipulation`.
- **Decoraciones con `overflow-clip`** (no `overflow-hidden`) en secciones con marcas de agua: `hidden`
  permite scroll programático horizontal (al enfocar/scrollIntoView) y desplazaba el contenido.
- **Imágenes:** recortadas de `references/ref_original.png` con sharp, en WebP (~17–26 KB c/u), con
  `width/height` (sin CLS), `loading="lazy"` excepto la foto del hero (`fetchPriority="high"`).

## Rendimiento (build actual)

- JS: ~354 KB min / **~116 KB gzip** (React DOM ≈ 60 %, Motion ≈ 30 %).
- CSS: ~34 KB / 7 KB gzip. Imágenes: ~107 KB en total.
- Dependencias de runtime: `react`, `react-dom`, `motion`, `lucide-react` (nada más).
