# HANDOFF — Bitácora y memoria de sesión

> Leer junto con `ARCHITECTURE.md`. Referencia visual: `references/ref_original.png`.

## Estado actual del proyecto

**Completado (v1.0.0, 2026-12-10)**
- [x] Proyecto Vite + React 19 + TypeScript + Tailwind v4 + Motion + lucide-react; `npm install && npm run dev` funciona.
- [x] Todo el contenido del panfleto en `src/data/content.ts` (verificado contra `references/ref_original.png`).
- [x] Header sticky con logos UNITEC IEEE Student Branch | IEEE y botón rápido a Instagram.
- [x] ¿Quiénes Somos? con foto grupal, marca de agua "HONDURAS" y switch Misión/Visión (interactivo 1).
- [x] Actividades y Proyectos: imagen en marco de laptop + 4 tarjetas expandibles con badges y dato atractivo (interactivo 2).
- [x] Beneficios de Ser Miembro: foto, marca de agua "INGENIERÍA", acordeón y chips de capítulos WIE / Computer Society / EMBS / PES (interactivo 3).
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

## Decisiones y supuestos

**Textos**
- Solo se corrigieron tildes del original: "¿Quiénes", "ingeniería", "tecnología", "más", "innovación", "tecnológica", "académica", "Visión".
- Los títulos se normalizaron a español ("Actividades y Proyectos", "Beneficios de Ser Miembro") en lugar de "Y"/"De" con mayúscula.
- "etc." de la lista de capítulos se conserva como texto después de los chips.
- El texto original de cada ítem siempre está en el campo `description`/`text` de `content.ts`.

**Contenido complementario (NO está en el panfleto; revisar con la directiva de la rama)**
- `activities[].fact`: dato atractivo de cada tarjeta. El de IEEEXtreme (24 horas, equipos de hasta 3, participación mundial) es información pública del concurso; los demás son textos motivacionales genéricos.
- `activities[].badges`: chips derivados del texto original.
- `benefits[].detail` (Xplore, Networking) y `chapters[].focus` (WIE, Computer Society, EMBS, PES): descripciones generales del enfoque de cada sociedad/grupo IEEE.
- Textos del pre-registro y del mensaje de éxito ("¡Te damos la bienvenida!", lenguaje inclusivo).
- `preRegistration.careerSuggestions`: lista de carreras SUGERIDAS en el campo Carrera (acepta texto libre). Los nombres oficiales de UNITEC no se verificaron.

**Imágenes**
- Las fotos y logos salen del propio panfleto (resolución limitada a la del PNG de referencia). Si se consiguen los originales en alta resolución, reemplazar los archivos de `src/assets/` con el mismo nombre.
- Alt text de la foto grupal asume que es del "IX Congreso de Ingeniería CIMEQH 2026" (se lee en el fondo de la foto).

**Técnicas**
- Pre-registro sin backend por defecto: se guarda en `localStorage` del dispositivo que llena el formulario (es decir, del celular del estudiante). **No sirve para recolectar datos reales** hasta configurar `VITE_REGISTRATION_ENDPOINT`.
- Validación de contacto: 8–12 dígitos (cuentas UNITEC y celulares de Honduras tienen 8; se toleran prefijos como +504).
- Un solo ítem abierto a la vez en tarjetas y acordeón (menos scroll en móvil). El acordeón inicia con "Acceso a IEEE Xplore®" abierto.
- URL de Instagram: `https://www.instagram.com/balam.ieee/`.

## Próximos pasos / siguientes tareas

- [ ] **Conectar el pre-registro a un backend real**: crear p. ej. un Google Apps Script / Formspree / API propia y poner su URL en `.env` como `VITE_REGISTRATION_ENDPOINT`. (Con Apps Script puede requerirse `Content-Type: text/plain` para evitar el preflight CORS: ajustar `src/lib/registration.ts`.) Agregar aviso de privacidad breve en el modal.
- [ ] Validar con la directiva los textos complementarios (datos de tarjetas, enfoques de capítulos, carreras sugeridas).
- [ ] Reemplazar imágenes y logos por los originales en alta resolución (idealmente logos en SVG).
- [ ] Desplegar (Netlify / Vercel / GitHub Pages) y generar el código QR que apunte a la URL final.
- [ ] Probar en dispositivos reales (iPhone con Safari y Android con Chrome), incluido el teclado sobre el bottom sheet.
- [ ] Opcional: agregar metaetiquetas Open Graph con imagen para cuando se comparta el enlace.
- [ ] Opcional: inicializar repositorio git.
