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
│   │   ├── Header.tsx          # Header flotante (píldora de cristal): logos, Instagram, barra de progreso
│   │   ├── Hero.tsx            # ¿Quiénes Somos? + MissionVisionTabs (interactivo 1)
│   │   ├── Activities.tsx      # Actividades y Proyectos: carrusel táctil + ActivityCard de 2 caras (interactivo 2)
│   │   ├── Benefits.tsx        # Beneficios: mosaico bento + ChaptersTile con chips (interactivo 3)
│   │   ├── Footer.tsx          # Cierre: curva, CTA, tarjeta de perfil de Instagram, navegación, logos
│   │   ├── StickyCTA.tsx       # Dock fijo inferior (se oculta cuando el footer está visible)
│   │   ├── JoinModal.tsx       # Bottom sheet de pre-registro (Nombre, Carrera, Cuenta/Teléfono)
│   │   ├── SectionHeading.tsx  # Encabezado reutilizable de sección
│   │   ├── Decorations.tsx     # Watermark ("HONDURAS"/"INGENIERÍA"), Swoosh amarillo, Stripes
│   │   └── icons/
│   │       └── InstagramIcon.tsx  # SVG propio (lucide-react v1 ya no incluye íconos de marcas)
│   ├── App.tsx                 # Composición de secciones + estado del modal
│   ├── main.tsx                # Punto de entrada React
│   └── index.css               # Tailwind v4 + tokens de color (@theme) + estilos base
├── .claude/launch.json         # Servidores dev (5173) y preview (4173) para el panel de Claude
├── .env.example                # VITE_REGISTRATION_ENDPOINT (opcional)
├── .gitattributes              # Fuerza finales de línea LF (Vercel compila en Linux) y marca imágenes como binarias
├── .nvmrc                      # Node 24 (igual que engines.node)
├── .vercelignore               # Excluye references/, .claude/ y *.md al desplegar con la CLI de Vercel
├── vercel.json                 # Build de Vercel: npm ci → npm run build → dist/, caché y cabeceras de seguridad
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
App.tsx: useInView(footer) ──► StickyCTA.hidden
JoinModal ──► lib/registration.ts ──► POST a VITE_REGISTRATION_ENDPOINT  |  localStorage (fallback)
```

- **Contenido vs UI:** `content.ts` exporta objetos tipados (`about`, `activities`, `benefits`, `chapters`,
  `cta`, `preRegistration`, `brand`). Cada ítem distingue el **texto original del panfleto**
  (`description`/`text`) del **contenido complementario digital** (`fact`, `kicker`, `focus`, `badges`).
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
| 2 | `Activities` + `ActivityCard` | Carrusel horizontal con `scroll-snap` nativo (sin librería), contador 01/04, flechas y puntos. Cada tarjeta tiene frente (texto del panfleto + badges) y reverso amarillo con el "dato curioso" (crossfade en la misma celda de grid). | `aria-roledescription` carrusel/diapositiva, `aria-expanded`, el foco pasa a la cara visible |
| 3 | `BenefitTile` + `ChaptersTile` (Benefits) | Mosaico bento 2 columnas: Xplore y Networking como mosaicos blancos; Capítulos como mosaico azul ancho con chips tocables (WIE, Computer Society, EMBS, PES) que muestran el enfoque. Aparición escalonada con `whileInView`. | `aria-pressed`, `aria-live`, texto original en `sr-only` |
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
- **Tipografía:** Open Sans (la del panfleto) autoalojada con `@fontsource-variable/open-sans` (solo eje de peso). El navegador descarga únicamente el subconjunto latino (~48 KB) gracias a `unicode-range`; `font-display: swap`.
- **Mobile-first:** contenedor `max-w-xl`, objetivos táctiles ≥ 44 px, inputs de 16 px (evita el zoom de iOS),
  `env(safe-area-inset-bottom)` en la barra fija y el modal, `100dvh`, `touch-action: manipulation`.
- **`overflow-clip` en lugar de `overflow-hidden`** en secciones y tarjetas decorativas: `hidden` sigue siendo un
  contenedor desplazable por código (al enfocar o con scrollIntoView) y desplazaba el contenido. Usarlo siempre.
- **Sistema visual v2:** sombras `shadow-soft` / `shadow-lift` (tonalidad azul marino), patrones `bg-dots` /
  `bg-dots-light`, animación `animate-shine` (botón del dock, se desactiva con reduced-motion) y utilidad
  `no-scrollbar`, todo definido en `index.css`. Superficies: blanco + azul marino→azul eléctrico, acento amarillo.
- **Imágenes:** recortadas de `references/ref_original.png` con sharp, en WebP (~17–26 KB c/u), con
  `width/height` (sin CLS), `loading="lazy"` excepto la foto del hero (`fetchPriority="high"`).

## Despliegue (Vercel)

- **Build:** `npm ci` → `npm run build` (`tsc --noEmit` + `vite build`) → sitio estático en `dist/`. No hay funciones serverless.
- **Node:** `engines.node = "24.x"` en `package.json` (Vite 8 exige ≥ 22.12). Vercel usa ese valor para elegir la versión.
- **Binarios nativos:** rolldown, Tailwind oxide, lightningcss y TypeScript 7 traen binarios por plataforma; el
  `package-lock.json` incluye las variantes `linux-x64` que usa Vercel. Si se regenera el lockfile, verificar que sigan.
- **Caché:** `/assets/*` tiene nombres con hash → `immutable` por 1 año. `index.html` usa la caché por defecto de Vercel (se revalida en cada deploy).
- **Cabeceras:** `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'` y `Permissions-Policy`.
  No se definió una CSP completa a propósito: bloquearía la barra de comentarios de Vercel en los previews y el endpoint de pre-registro.
- **Variables de entorno:** `VITE_REGISTRATION_ENDPOINT` se incrusta **en tiempo de build**; si se cambia en Vercel hay que volver a desplegar.
- **Rutas:** es una sola página con anclas (`#actividades`…); no hace falta configurar rewrites de SPA.

## Rendimiento (build actual)

- JS: ~372 KB min / **~122 KB gzip** (React DOM ≈ 60 %, Motion ≈ 30 %).
- CSS: ~51 KB / 10 KB gzip. Imágenes: ~107 KB. Fuente: ~48 KB (subconjunto latino).
- Dependencias de runtime: `react`, `react-dom`, `motion`, `lucide-react`, `@fontsource-variable/open-sans`.
