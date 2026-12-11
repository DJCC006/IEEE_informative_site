# HANDOFF — Bitácora y memoria de sesión

> Leer junto con `ARCHITECTURE.md`. Referencia visual: `references/ref_original.png`.

## Estado actual del proyecto

**Completado — preparación para Vercel (sesión 3)**
- [x] Revisión de estructura: lockfile con binarios Linux, imports con mayúsculas/minúsculas correctas, `dist/` y `.env` fuera de git.
- [x] `vercel.json`, `.nvmrc`, `engines.node`, `.gitattributes`, `.vercelignore` y `.gitignore` ampliado.
- [x] Simulación de build limpio (`npm ci` + `npm run build` en una copia aislada) y `dist/` verificado con `vite preview`.

**Completado — v2 (rediseño UI, 2026-12-10)**
- [x] Snapshot del diseño v1 documentado abajo (restaurable desde el commit `2b0f860`).
- [x] Header flotante tipo píldora de cristal con handle de Instagram y barra de progreso de lectura.
- [x] Actividades → carrusel táctil de tarjetas azul marino con profundidad y reverso amarillo "dato curioso".
- [x] Beneficios → mosaico bento (2 mosaicos blancos + mosaico azul de Capítulos con chips).
- [x] Dock inferior rediseñado (degradado, brillo animado en el botón) que se oculta al llegar al footer.
- [x] Footer rediseñado: curva superior, CTA grande, tarjeta de perfil de Instagram, navegación en botones, volver arriba.
- [x] Tipografía Open Sans (la del panfleto) autoalojada.
- [x] Probado a 375×812 y 430×932 (carrusel, reverso, chips, modal, Escape, dock oculto en footer); build OK.

**Completado (v1.0.0, 2026-12-10)**
- [x] Proyecto Vite + React 19 + TypeScript + Tailwind v4 + Motion + lucide-react; `npm install && npm run dev` funciona.
- [x] Todo el contenido del panfleto en `src/data/content.ts` (verificado contra `references/ref_original.png`).
- [x] Header sticky con logos UNITEC IEEE Student Branch | IEEE y botón rápido a Instagram.
- [x] ¿Quiénes Somos? con foto grupal, marca de agua "HONDURAS" y switch Misión/Visión (interactivo 1).
- [x] Actividades y Proyectos: imagen en marco de laptop + 4 tarjetas expandibles con badges y dato atractivo (interactivo 2).
- [x] Beneficios de Ser Miembro: foto, marca de agua "INGENIERÍA", acordeón (v1; bento en v2) y chips de capítulos WIE / Computer Society / EMBS / PES (interactivo 3).
- [x] Footer con CTA y barra fija inferior (¿Listo para innovar? / ¡Únete hoy mismo! / Instagram @Balam.ieee).
- [x] Modal (bottom sheet) de pre-registro con validación; guarda en localStorage o envía a un endpoint configurable.
- [x] Probado en navegador a 375×812 y 430×932: sin scroll horizontal, sin errores de consola; tabs, tarjetas, acordeón, chips, validación, envío y cierre con Escape verificados.
- [x] `npm run build` sin errores (typecheck + bundle).

**En progreso:** —

**Pendiente:** ver "Próximos pasos".

## Log de cambios / Bitácora

### 2026-12-10 — Sesión 1: versión inicial
- Revisado el panfleto original (`references/ref_original.png`, 1999×1545).
- Recortadas del panfleto con sharp (script temporal, no forma parte del repo) las 3 fotos (→ WebP) y los 2 logos (→ PNG con fondo blanco convertido a transparente).
- Creada la estructura del proyecto, `content.ts`, todos los componentes, `registration.ts`, favicon y `.env.example`.
- Bug corregido durante las pruebas: las secciones con marca de agua usaban `overflow-hidden`, que permitía un scroll horizontal programático del hero (contenido desplazado ~26 px). Se cambió a `overflow-clip`.
- Bug corregido: tras un envío exitoso, el formulario se desmontaba y el foco salía del diálogo, así que Escape dejaba de cerrar el modal. Ahora hay un listener de Escape en `document` y el foco vuelve al diálogo.
- Creados `ARCHITECTURE.md` y `HANDOFF.md`.

### 2026-12-10 — Sesión 2: rediseño UI (v2)
- Pedido del usuario: conservar el hero y el switch Misión/Visión; rediseñar las tarjetas de Actividades y Beneficios (se veían cargadas, planas y "hechas con IA"), y mejorar el header y la barra inferior; todo limpio, moderno y fiel a la estética del panfleto.
- Guardado el snapshot del diseño v1 en este archivo antes de tocar código.
- Consultado el skill ui-ux-pro-max: se adoptó el patrón bento, la aparición escalonada y su checklist de accesibilidad/táctil; se DESCARTÓ su paleta (morada) y tipografía (serif) por no corresponder a la marca IEEE.
- Nuevos/rehechos: `Header.tsx`, `Activities.tsx`, `Benefits.tsx`, `StickyCTA.tsx`, `Footer.tsx`, `App.tsx` (useInView del footer), utilidades en `index.css`, objeto `footer` y campos `kicker` en `content.ts`.
- `Hero.tsx`: solo se cambió el tamaño del H1 a `clamp(2rem, 9.4vw, 2.6rem)` para que "¿Quiénes Somos?" quepa en una línea con Open Sans.
- Bug corregido: el reverso de la tarjeta no cubría toda la tarjeta porque `overflow-hidden` dejaba que el navegador desplazara su contenido al cambiar el foco → `overflow-clip` en todas las tarjetas/superficies decorativas + `grid-rows-[1fr]`.

### 2026-12-10 — Sesión 3: preparación para Vercel
- Revisado: repo limpio (commits `2b0f860` v1 y `3d450a2` v2), remoto `origin` en GitHub, `node_modules`/`dist`/`.env` fuera de git.
- El lockfile v3 contiene los binarios `linux-x64` de rolldown, @tailwindcss/oxide, lightningcss y TypeScript 7 (el principal riesgo al compilar en Linux un lockfile generado en Windows).
- Los 33 imports relativos y los recursos de `index.html` coinciden exactamente (mayúsculas/minúsculas) con los archivos versionados.
- Agregados `vercel.json`, `.nvmrc`, `engines.node: 24.x`, `.gitattributes` (LF), `.vercelignore`; `.gitignore` + `.vercel`, `.env*.local`, `.DS_Store`. Config `preview` en `.claude/launch.json`.
- Build limpio OK; en `vite preview` cargan las 5 imágenes y solo el subconjunto latino de Open Sans; consola sin errores.

## Snapshot de diseño v1 (antes del rediseño UI de la sesión 2)

> **Cómo restaurar:** la v1 completa está en el commit `2b0f860` ("initial commit").
> Para recuperar un componente concreto: `git checkout 2b0f860 -- src/components/<Archivo>.tsx`.

Descripción del primer diseño, por si hay que revertir partes:

- **Header (`Header.tsx`):** barra blanca translúcida (`bg-white/75` + `backdrop-blur`), alto 56 px, borde inferior gris.
  Izquierda: logo UNITEC (h-8) · separador vertical azul marino · logo IEEE (h-6). Derecha: botón píldora azul
  `#005596` con ícono de Instagram + texto "Síguenos".
- **Hero / ¿Quiénes Somos? (`Hero.tsx`)** — *se conserva en la v2 (al usuario le gustó)*: trazo amarillo ondulado
  arriba a la izquierda, marca de agua vertical "HONDURAS", foto grupal con borde blanco y bloque amarillo girado
  -2° detrás, eyebrow "UNITEC IEEE STUDENT BRANCH", H1 azul 2.6rem, subtítulo negro en negrita y el pill switch
  Misión/Visión (indicador azul deslizante, panel gris con borde izquierdo amarillo).
- **Actividades (`Activities.tsx`):** fondo degradado gris→blanco, `SectionHeading` (eyebrow con barrita amarilla,
  H2 azul, subtítulo negro), imagen de robótica dentro de un marco de laptop negro, texto "Toca una tarjeta…" con
  ícono de mano, y 4 tarjetas apiladas tipo acordeón: fondo gris `#F8FAFC` + ring gris; ícono en cuadro azul claro
  (azul sólido al abrir); título + texto original; chevron en círculo; fila de badges azul claro SIEMPRE visible;
  al abrir, caja amarilla clara con borde izquierdo amarillo y el "dato atractivo". Franjas amarillas al final.
  *Feedback del usuario:* se veían cargadas, planas y "hechas con IA".
- **Beneficios (`Benefits.tsx`):** marca de agua "INGENIERÍA", trazo amarillo a la derecha, foto del taller (88 %
  de ancho) con bloque amarillo girado +2°, acordeón de 3 ítems con el mismo estilo que las tarjetas de actividades
  (primer ítem abierto). En "Capítulos" había chips píldora blancos con borde azul (azul sólido al seleccionar),
  "etc." en gris y una tarjeta azul marino con el enfoque del capítulo.
- **Footer (`Footer.tsx`):** fondo azul `#005596`, titular "¿Listo para innovar? ¡Únete hoy mismo!" (2.ª parte en
  amarillo), botón amarillo "Pre-regístrate ahora", botón translúcido de Instagram, links de secciones, tarjeta
  blanca con los logos y copyright.
- **Barra fija inferior (`StickyCTA.tsx`):** cápsula azul marino 95 % con blur, texto "¿Listo para innovar?" a la
  izquierda, botón amarillo "¡Únete hoy mismo!" y botón cuadrado translúcido con el ícono de Instagram.
- **Modal (`JoinModal.tsx`):** bottom sheet blanco con asa gris, inputs grises con ícono, botón amarillo.

## Decisiones y supuestos

**Textos**
- Solo se corrigieron tildes del original: "¿Quiénes", "ingeniería", "tecnología", "más", "innovación", "tecnológica", "académica", "Visión".
- Los títulos se normalizaron a español ("Actividades y Proyectos", "Beneficios de Ser Miembro") en lugar de "Y"/"De" con mayúscula.
- "etc." de la lista de capítulos se conserva como texto después de los chips.
- El texto original de cada ítem siempre está en el campo `description`/`text` de `content.ts`.

**Contenido complementario (NO está en el panfleto; revisar con la directiva de la rama)**
- `activities[].fact`: dato atractivo de cada tarjeta. El de IEEEXtreme (24 horas, equipos de hasta 3, participación mundial) es información pública del concurso; los demás son textos motivacionales genéricos.
- `activities[].badges`: chips derivados del texto original.
- (v1) `benefits[].detail` fue eliminado en v2 para descargar los mosaicos; en su lugar hay `kicker` (Investigación / Conexiones / Comunidad).
- `chapters[].focus` (WIE, Computer Society, EMBS, PES): descripciones generales del enfoque de cada sociedad/grupo IEEE.
- Textos del pre-registro y del mensaje de éxito ("¡Te damos la bienvenida!", lenguaje inclusivo).
- `preRegistration.careerSuggestions`: lista de carreras SUGERIDAS en el campo Carrera (acepta texto libre). Los nombres oficiales de UNITEC no se verificaron.

**Imágenes**
- Las fotos y logos salen del propio panfleto (resolución limitada a la del PNG de referencia). Si se consiguen los originales en alta resolución, reemplazar los archivos de `src/assets/` con el mismo nombre.
- Alt text de la foto grupal asume que es del "IX Congreso de Ingeniería CIMEQH 2026" (se lee en el fondo de la foto).

**Técnicas**
- Pre-registro sin backend por defecto: se guarda en `localStorage` del dispositivo que llena el formulario (es decir, del celular del estudiante). **No sirve para recolectar datos reales** hasta configurar `VITE_REGISTRATION_ENDPOINT`.
- Validación de contacto: 8–12 dígitos (cuentas UNITEC y celulares de Honduras tienen 8; se toleran prefijos como +504).
- v2: Actividades usa carrusel horizontal (una tarjeta por vista, la siguiente asoma para invitar a deslizar). Beneficios muestra todo el texto sin taps (bento); la única interacción es elegir capítulo.
- v2: el dock inferior se oculta cuando el footer está en pantalla (el footer ya tiene CTA e Instagram), para no duplicar botones.
- v2: textos nuevos de interfaz: "Desliza para ver más", "{n} pilares", "Forma parte de la rama", "Pre-regístrate ahora", "Talleres, competencias y eventos de la rama.", "Seguir", "Volver".
- URL de Instagram: `https://www.instagram.com/balam.ieee/`.

## Próximos pasos / siguientes tareas

- [ ] **Conectar el pre-registro a un backend real**: crear p. ej. un Google Apps Script / Formspree / API propia y poner su URL en `.env` como `VITE_REGISTRATION_ENDPOINT`. (Con Apps Script puede requerirse `Content-Type: text/plain` para evitar el preflight CORS: ajustar `src/lib/registration.ts`.) Agregar aviso de privacidad breve en el modal.
- [ ] Validar con la directiva los textos complementarios (datos de tarjetas, enfoques de capítulos, carreras sugeridas).
- [ ] Reemplazar imágenes y logos por los originales en alta resolución (idealmente logos en SVG).
- [ ] Desplegar en Vercel (ver "Pasos de despliegue en Vercel") y generar el código QR con la URL final.
- [ ] Probar en dispositivos reales (iPhone con Safari y Android con Chrome), incluido el teclado sobre el bottom sheet.
- [ ] Opcional: agregar metaetiquetas Open Graph con imagen para cuando se comparta el enlace.
- [ ] Probar el carrusel con gesto real de deslizar en iPhone/Android (en escritorio solo se probó con flechas/puntos y scroll programático).
- [ ] Revisar con la directiva si el reverso amarillo y los kickers de los mosaicos convencen; si no, restaurar piezas desde `2b0f860`.

## Pasos de despliegue en Vercel

1. Subir los cambios a GitHub (`git push origin master`).
2. En vercel.com → **Add New → Project** → importar el repositorio `DJCC006/IEEE_informative_site`.
3. Vercel detecta **Vite** y toma la configuración de `vercel.json`: no sobrescribir Build / Output / Install en la UI.
4. (Opcional) **Settings → Environment Variables:** `VITE_REGISTRATION_ENDPOINT` para Production (y Preview si se quiere probar). Sin ella, el pre-registro solo se guarda en el navegador del visitante.
5. **Deploy.** Cada push a `master` publica producción; otras ramas generan URLs de preview.
6. Probar la URL en un celular real y después generar el QR (con el dominio definitivo, para que el QR impreso no cambie).
