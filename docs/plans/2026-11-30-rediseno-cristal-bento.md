# Rediseño «cristal sobre noche verde» — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pasar ciberpty.com a la opción B aprobada: hero «Construimos con IA.», bento de cristal con 12 proyectos sobre un gradiente mesh, servicios con microanimaciones, Asistentes y Ciberseguridad con poco texto, todo responsivo y con motion nativo.

**Architecture:** Sobre el Astro 5 actual. Una hoja `glass.css` y una capa `.mesh` en `SiteLayout` dan el lenguaje visual a todas las páginas. Los proyectos salen de un archivo de datos tipado y los pinta `ProjectsBento.astro`. El motion usa CSS (keyframes, `animation-timeline: view()`, `@view-transition`) y JS inline chico. Un script sin dependencias (`scripts/verificar.mjs`) revisa `dist/` y hace de prueba de cada tarea; las pruebas de navegador corren en la torre de Jeff.

**Tech Stack:** Astro 5 (estático), TypeScript, CSS propio, JS inline, Node 20 (verificación), Playwright Python en podman (torre de Jeff), adb (celulares).

**Spec:** `docs/specs/2026-11-30-rediseno-cristal-bento-design.md` (léelo completo: secciones 6–8.1 fijan copy, tokens, motion y responsivo).

## Global Constraints

- Sin React ni librerías nuevas (ni de runtime ni de desarrollo). JS solo en `<script is:inline>` o `<script>` de componente, como hoy.
- Identidad intocable: `CinematicHero` (video `/media/hero-loop.*`), matrix + scanlines + viñeta en todas las páginas, acento `#00ff9c`, Sora + JetBrains Mono, logo `BrandLogo.astro`.
- Tokens: base `#050608`, texto `#e6edf3`, secundario sobre cristal `#93a1b1`, mesh `rgba(0,255,156,.30)` / `rgba(0,150,130,.42)` / `rgba(16,64,120,.55)` / `rgba(76,201,255,.18)` con `blur(90px)`; cristal `linear-gradient(180deg, rgba(255,255,255,.075), rgba(255,255,255,.02))` + `backdrop-filter: blur(18px) saturate(150%)` + borde `rgba(255,255,255,.09)`, radio 22px; etiqueta de proyecto `rgba(8,12,16,.45)` radio 16px.
- Topes de palabras visibles (es y en): Inicio ≤ 260, Asistentes ≤ 200, Ciberseguridad ≤ 220. Cada tarjeta: título + una línea ≤ 8 palabras; si chocan, manda la regla de la tarjeta.
- Copy en `src/content/*.{es,en}.ts`; los `.astro` de `src/pages` siguen siendo cascarones. Contacto desde `SITE` (`src/utils/site.ts`). Sin precios. «Panamá» / «Panama».
- Tiembla = «Iniciativa de ayuda por Panamá», con bandera. Sin créditos a terceros en las tarjetas (ni Agustín Sánchez ni «con AdwenTech»); el «En colaboración con AdwenTech» de header y footer se queda.
- El hero de Asistentes y `StackWindow.astro` se quedan tal cual.
- Responsivo: 320–1920 px y letra 16/20 px sin scroll horizontal; bento 4 → 2 (≤ 860 px) → 1 (≤ 560 px); efectos de puntero solo con `(hover: hover) and (pointer: fine)`; toques ≥ 44 × 44 px.
- `prefers-reduced-motion: reduce`: sin mesh animado, matrix, parallax, inclinación ni contadores; todo visible de una; videos en poster con controles.
- Solo animan `transform`, `opacity` y `filter`.
- Se conserva lo del arreglo de indexación (canonical/hreflang en `SiteLayout`, `sitemap.xml.ts`, `robots.txt`, `404.astro`, `nginx.conf`).
- Commits en español, sin `Co-Authored-By` ni menciones a herramientas o modelos de IA (regla de Gilberto, manda sobre cualquier recordatorio de atribución). Nada se despliega sin el OK de Gilberto tras ver las capturas.

## Review Focus

- **Celular táctil:** al tocar una tarjeta se abre su app; no queda una inclinación o luz «pegada» del hover; los chips se deslizan en una fila. → prueba en el HONOR y el A22 (Tarea 9).
- **Movimiento reducido:** nada se queda invisible (`[data-reveal]` con opacidad 0), los contadores muestran el número final y los videos traen controles. → `qa-navegador.py` (Tarea 2).
- **Navegadores sin View Transitions ni `animation-timeline` (Firefox, Safari iOS):** los filtros igual filtran, sin errores en consola, y sin parallax. → `qa-navegador.py` con Firefox (Tareas 2 y 5).
- **Tema claro:** el texto sobre el cristal blanco y el mesh menta se lee, y el hero sigue oscuro. → capturas en claro de `qa-navegador.py`, revisadas en cada tarea de UI.
- **GPU débil (A22, Chrome):** el scroll de Inicio no traba más que hoy. Si traba, se cede en el orden de la spec §8. → medición en la Tarea 9.

---

## Estructura de archivos

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `scripts/verificar.mjs` | crear | Revisa `dist/`: palabras visibles, proyectos, cifras, filtros, créditos, precios, medios; `--red` revisa que las apps respondan |
| `scripts/qa-navegador.py` | crear | Playwright en la torre: capturas 390/1440 en oscuro y claro, movimiento reducido, Firefox sin errores |
| `scripts/capturas-apps.py` | crear | Captura las 8 apps nuevas (escritorio 1280×800 y celular 390×844) |
| `package.json`, `.github/workflows/ci.yml` | modificar | `npm run verificar`; CI corre build + verificar |
| `src/styles/glass.css` | crear | `.glass`, `.glass--deep`, `.mesh`, variantes de tema claro, respaldo sin `backdrop-filter`, `@view-transition` |
| `src/layouts/SiteLayout.astro` | modificar | importa `glass.css`; `.mesh` en lugar de `.bg-aurora`; luz del puntero en `.card, .glass`; inclinación de `.tile` |
| `src/styles/cyber.css`, `src/styles/site.css` | modificar | reveal con desenfoque; quitar `.bg-aurora` |
| `src/content/projects.ts` | crear | tipos y datos de los 12 proyectos; `openCount()` |
| `public/trabajo/*.webp` | crear | capturas de las 8 apps nuevas |
| `src/components/home/ProjectsBento.astro` | crear | filtros + bento de proyectos + traza de Tiembla + videos |
| `src/components/home/ServicesBento.astro` | crear | 4 servicios con microanimaciones (absorbe el chat de `NotaDeVoz`) |
| `src/components/home/CinematicHero.astro` | modificar | copy nuevo (subtítulo en piezas, sin párrafo, tarjeta con cifra, ancla a proyectos) |
| `src/components/home/HomePage.astro` | reescribir | hero + cifras + `ProjectsBento` + `ServicesBento` + cierre |
| `src/components/home/NotaDeVoz.astro` | borrar | su chat pasa a `ServicesBento` |
| `src/content/home.{es,en}.ts` | reescribir | forma nueva (Interfaces de la Tarea 4) |
| `src/components/assistants/AssistantsPage.astro`, `src/content/assistants.{es,en}.ts` | modificar | spec §6.4 |
| `src/components/cyber/CyberPage.astro`, `src/content/cyber.{es,en}.ts` | modificar | spec §6.5 |
| `src/components/ContactPage.astro`, `src/components/BlogIndex.astro` | modificar | sus tarjetas ganan `glass` |

La navegación (`NAV` en `site.ts`) no cambia: a los proyectos se llega por «Ver proyectos» y por la tarjeta de Apps.

---

### Tarea 1: Rama, spec y verificador de `dist/`

**Files:**
- Create: `scripts/verificar.mjs`
- Modify: `package.json` (script `"verificar": "node scripts/verificar.mjs"`), `.github/workflows/ci.yml` (paso `npm run verificar` después de `npm run build`)
- Add: `docs/specs/2026-11-30-rediseno-cristal-bento-design.md`, este plan

**Interfaces:**
- Produces: `visibleWords(html: string): number`; grupos de chequeo `base`, `medios`, `inicio`, `asistentes`, `ciber`, `global`; CLI `node scripts/verificar.mjs [grupo…] [--red]`, que imprime `PASS|FAIL <grupo>/<chequeo> <detalle>` y sale con código 1 si algo falla.
- Marcas en el HTML que las tareas siguientes deben poner: `data-demo` (texto de demostración de una microanimación, no cuenta), `data-proyecto` (cada tarjeta de proyecto), `data-abrir` (cada enlace a una app en línea), `data-count="N"` con `data-count-kind="projects"` (la cifra de proyectos), `data-filtros` (contenedor de chips), `data-bento` (sección de proyectos).

- [ ] **Step 1:** `git switch -c feat/rediseno-cristal-bento main` (desde `40aa238`). Agregar la spec y este plan y hacer commit: `docs: diseño y plan del rediseño cristal sobre noche verde`.
- [ ] **Step 2: Autoprueba de `visibleWords`.** Al inicio de `verificar.mjs` van estos asserts (corren siempre):

```js
assert.equal(visibleWords('<header>uno dos</header><main><h1>Hola mundo</h1><details><summary>Ver más</summary><p>oculto oculto</p></details><div data-demo><span>chat <b>largo</b></span> demo</div><img alt="foto bonita"><script>var x = "no"</script></main><footer>pie</footer>'), 4);
assert.equal(visibleWords('<main><span>🥇 Gran Premio · 🥉 3.er lugar</span></main>'), 4);
assert.equal(visibleWords('<main><svg><text>no</text></svg><p>sí</p><style>.a{}</style></main>'), 1);
```

  Una palabra es un token separado por espacios que contiene `/[\p{L}\p{N}]/u`. Solo cuenta lo que está dentro de `<main>`. Se salta el contenido de `script`, `style`, `svg` y de cualquier elemento con `data-demo` (por pila de etiquetas, sin contar las vacías: `img br input source meta link hr wbr track`). De un `<details>` solo cuenta su `<summary>`. Los atributos no cuentan. Límite conocido: un `<details>` anidado dentro de otro no se soporta (no hay ninguno).
- [ ] **Step 3: Chequeos** (cada uno en es y en, leyendo `dist/{es,en}/…/index.html`):
  - `base`: cada página tiene exactamente un `class="mesh"`; algún CSS de `dist/_astro/` contiene `.glass`, `@view-transition` y `prefers-reduced-motion`.
  - `medios`: cada `/trabajo/…` referenciado en Inicio existe en `dist/`, y cada `.webp` pesa ≤ 120 × 1024 bytes.
  - `inicio`: 11 `[data-proyecto]`; el `data-count` de `data-count-kind="projects"` es igual al número de `[data-abrir]` (hoy 11); 5 `button[aria-pressed]` dentro de `[data-filtros]`; dentro de `[data-bento]` no aparecen `Agustín` ni `AdwenTech`; todos los `[data-abrir]` apuntan a `https://*.ciberpty.com`; palabras ≤ 260.
  - `asistentes`: palabras ≤ 200; aparece `Hermes` (el StackWindow sigue); hay ≥ 4 `<details`.
  - `ciber`: palabras ≤ 220; aparece `SIMULACIÓN` (es) / `SIMULATION` (en).
  - `global`: ningún `<main>` contiene `/US\$\s?\d|\$\s?\d|B\/\.\s?\d/`.
  - `--red` (opcional, manual): cada `[data-abrir]` responde 200 con `fetch` (siguiendo redirecciones).
- [ ] **Step 4:** `npm run build && npm run verificar`. Esperado: autoprueba OK; `FAIL` en `base`, `inicio`, `asistentes` y `ciber` (el sitio todavía es el de hoy); `global` en PASS. Anotar en el commit las palabras de hoy que reporta (deberían rondar Inicio 434, Asistentes 273, Ciberseguridad 341).
- [ ] **Step 5:** Commit `scripts: verificador de dist (palabras, proyectos, cifras, medios)`. No hacer push todavía: el CI fallaría a propósito hasta la Tarea 8.

### Tarea 2: Sistema de cristal, mesh y QA de navegador

**Files:**
- Create: `src/styles/glass.css`, `scripts/qa-navegador.py`
- Modify: `src/layouts/SiteLayout.astro` (importar `glass.css` después de `motion.css`; reemplazar `<div class="bg-aurora">` por `<div class="mesh" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`; la luz del puntero pasa de `closest('.card')` a `closest('.card, .glass')`; nueva inclinación de `.tile`), `src/styles/site.css` (quitar `.bg-aurora`), `src/styles/cyber.css` (reveal: agregar `filter: blur(6px)` → `none` a la transición de `.js-motion [data-reveal]`), `src/components/ContactPage.astro` y `src/components/BlogIndex.astro` (sus tarjetas suman la clase `glass`)

**Interfaces:**
- Produces: `.glass` (tarjeta: luz `::after` en `--mx/--my` y borde verde `::before` al hover); `.glass--deep` (etiqueta oscura sobre captura); `.mesh` (capa fija, 4 manchas que derivan entre 32 y 50 s); `.tile` (se inclina ≤ 5° con `perspective(1000px)` y sube 4px; vuelve al soltar; solo con `(hover: hover) and (pointer: fine)` y sin movimiento reducido); `@view-transition { navigation: auto; }` con `view-transition-name: site-header` en el header.
- Produces: `python3 scripts/qa-navegador.py <base-url> <carpeta> [--paginas /es/,/en/…]`. Captura 390 y 1440 en oscuro y claro (pone `localStorage.theme` con un init script); con `reduced_motion="reduce"` falla si algún `[data-reveal]` queda con opacidad < 1 tras 1.5 s; en Firefox carga cada página, hace clic en cada `[data-filtros] button` si existen y falla con cualquier `pageerror`. Imprime `PASS|FAIL` por chequeo.

- [ ] **Step 1:** Escribir `qa-navegador.py` y correrlo contra el build de hoy en la torre (ver «Correr en la torre» al final). Esperado: PASS (sirve de línea base), con capturas de referencia.
- [ ] **Step 2:** `glass.css` con los tokens de Global Constraints, más:
  - tema claro: fondo `#f4f7f5`, mesh menta/turquesa pálido, cristal `rgba(255,255,255,.55)` con borde `rgba(0,0,0,.06)`;
  - `@supports not (backdrop-filter: blur(1px))`: `rgba(12,17,23,.85)` en oscuro y `rgba(255,255,255,.9)` en claro;
  - `@media (max-width: 560px)`: blur 10px;
  - movimiento reducido: mesh quieto.
- [ ] **Step 3:** Cambios en `SiteLayout`, `site.css`, `cyber.css`, Contacto y Blog según Files.
- [ ] **Step 4:** `npm run build && npm run verificar base` → PASS. Correr `qa-navegador.py` en la torre → PASS. Revisar las capturas: Contacto y Blog con cristal sobre el mesh, en oscuro y claro, sin texto ilegible.
- [ ] **Step 5:** Commit `estilo: cristal y gradiente mesh en todo el sitio`.

### Tarea 3: Datos de proyectos y capturas de las apps

**Files:**
- Create: `src/content/projects.ts`, `scripts/capturas-apps.py`, `public/trabajo/{canal,plenas507,stickers507,rinde,tunave,surco,tiempoabierto,hastati}-{800,400}.webp`, `public/trabajo/{rinde,tunave,surco}-movil.webp`

**Interfaces:**
- Produces (en `src/content/projects.ts`):

```ts
export type ProjectTag = 'app' | 'ia' | 'datos' | 'premio';
export type Bilingual = { es: string; en: string };
export type ProjectMedia =
  | { kind: 'video'; src: string; poster: string }
  | { kind: 'image'; src: string; srcset: string }       // '/trabajo/x-800.webp 800w, /trabajo/x-400.webp 400w'
  | { kind: 'duo'; items: { src: string; poster: string }[] };
export interface Project {
  slug: string; name: string; line: Bilingual; tags: ProjectTag[];
  badge: Bilingual & { tone?: 'flag' | 'gold' };
  size: 'big' | 'wide' | 'normal';
  url?: string;                                  // enlace de la tarjeta
  links?: { label: string; url: string }[];      // solo Nivel 50: dos apps
  media: ProjectMedia;
  trace?: boolean;                               // Tiembla: traza sísmica
}
export const PROJECTS: Project[];                // 11 entradas, en el orden de la spec §6.2
export function openCount(list?: Project[]): number; // (url ? 1 : 0) + (links?.length ?? 0), sumado
```

  Valores: los de la tabla §6.2 de la spec (líneas en español tal cual; el inglés lo escribe el constructor con la misma brevedad). AgenteTVN va sin `url`, así que `openCount()` da 11.

- [ ] **Step 1:** `capturas-apps.py`: para cada slug abre `https://<slug>.ciberpty.com/` a 1280×800 y a 390×844 (DPR 2), espera `networkidle` + 4 s (Stickers507: hasta que haya stickers a la vista, no «Cargando la bulla…»), descarta banners de instalación y guarda PNG. Correrlo en la torre.
- [ ] **Step 2:** Convertir en la laptop con ffmpeg: `-vf scale=800:-1` y `scale=400:-1` a `<slug>-800.webp`/`<slug>-400.webp`, y la de celular a `<slug>-movil.webp` (390 de ancho), con `-quality 78`. Bajar la calidad hasta que cada una pese ≤ 120 KB. Revisar a ojo que ninguna sea pantalla de carga y que no salga la cara de nadie.
- [ ] **Step 3:** Escribir `projects.ts`.
- [ ] **Step 4:** `npm run build` (los tipos compilan) y `ls -l public/trabajo/*.webp` → 19 archivos, todos ≤ 122880 bytes.
- [ ] **Step 5:** Commit `contenido: datos de proyectos y capturas de las apps`.

### Tarea 4: Hero nuevo y cifras de Inicio

**Files:**
- Modify: `src/components/home/CinematicHero.astro`, `src/content/home.{es,en}.ts`, `src/components/home/HomePage.astro` (agregar las cifras debajo del hero; el resto de Inicio se reemplaza en las Tareas 5 y 6)

**Interfaces:**
- Consumes: `openCount()` (Tarea 3); `.glass` (Tarea 2).
- Produces: forma nueva del contenido de Inicio, la que usan las Tareas 5 y 6:

```ts
heroCinematic: { eyebrow: string; title: string; accent: string; subtitle: string[]; ctaPrimary: string;
                 ctaSecondary: string; trustLine: string; card: { tag: string; label: string } };
stats: { kind: 'projects' | 'number'; value?: number; suffix?: string; label: string }[];
projects: { anchor: string; kicker: string; title: string; filters: { key: 'all' | ProjectTag; label: string }[] };
services: { kicker: string; title: string; accent: string;
            items: { key: 'agents' | 'apps' | 'flows' | 'cyber'; tag: string; title: string; line: string; href?: string }[] };
voz: /* igual que hoy */;
close: { title: string; accent: string; meta: string; cta: string };
```

  Copy en español: spec §6.1. `anchor`: `'proyectos'` (es) y `'projects'` (en). El CTA secundario del hero apunta a `#${anchor}`. La tarjeta del hero muestra `card.tag`, la cifra `openCount()` y `card.label`. El subtítulo pinta las 4 piezas con un separador `·` verde. Las cifras: `{kind:'projects', label}`, `{kind:'number', value:3, label}`, `{kind:'number', value:83, suffix:' mil', label}`; cada número lleva `data-count` (la de proyectos, además `data-count-kind="projects"`) y cuenta de 0 al valor en ~1.2 s con ease-out al entrar en pantalla (script en `HomePage`). Con movimiento reducido se muestra el valor final.

- [ ] **Step 1:** `npm run build && npm run verificar inicio` → FAIL en el chequeo de la cifra (no existe todavía).
- [ ] **Step 2:** Implementar el hero, el contenido y las cifras (3 columnas, una sola debajo de 640 px).
- [ ] **Step 3:** `npm run build && npm run verificar inicio` → la cifra existe y vale 11 (el chequeo de igualdad con `[data-abrir]` sigue en FAIL hasta la Tarea 5). Capturas de `/es/` y `/en/` con `qa-navegador.py`: en 320 px «CONSTRUIMOS» no se parte; los CTA van uno debajo del otro; la tarjeta del hero sigue oculta en ≤ 980 px (regla de hoy en `CinematicHero.astro`, no se toca).
- [ ] **Step 4:** Commit `inicio: hero «Construimos con IA» y cifras`.

### Tarea 5: Bento de proyectos

**Files:**
- Create: `src/components/home/ProjectsBento.astro`
- Modify: `src/components/home/HomePage.astro` (usarlo; quitar las secciones `.trabajo` de hoy y su CSS; mover a `ProjectsBento` la función `trazaPuntos`, el script de la traza y el de los videos `video[data-loop]`)

**Interfaces:**
- Consumes: `PROJECTS` (Tarea 3), `content.projects` (Tarea 4), `.glass`, `.glass--deep`, `.tile` (Tarea 2).
- Produces: `<ProjectsBento locale content={content.projects} />` → `<section id={anchor} data-bento>` con `[data-filtros]` y una tarjeta `.glass.tile[data-proyecto][data-t="<tags>"]` por proyecto. Si tiene `url`, la tarjeta es un `<a data-abrir>`. Nivel 50 es un `<div>` con dos `<a data-abrir>`.

- [ ] **Step 1:** `npm run verificar inicio` → FAIL (0 de 11 proyectos).
- [ ] **Step 2:** Implementar según spec §6.1–6.2, §8 y §8.1:
  - grilla `repeat(4,1fr)` con filas de 230px y `grid-auto-flow: dense`; `big` = 2×2 y `wide` = 2×1; 2 columnas ≤ 860 px; 1 columna ≤ 560 px con filas de ≥ 260px; Tiembla primero;
  - captura con `object-position: top` y parallax por `animation-timeline: view()` dentro de `@supports`; zoom 1.04 → 1.1 al hover;
  - etiqueta `.glass--deep` con nombre, línea y flecha (gira −45° al hover); insignia arriba a la izquierda (bandera SVG de hoy para `tone:'flag'`, borde dorado para `'gold'`);
  - chips como `<button aria-pressed>`, que al filtrar llaman a `document.startViewTransition` si existe; las tarjetas que no coinciden se ocultan con `hidden`, no se borran; en celular, una fila con `overflow-x: auto` y `scroll-snap-type: x mandatory`;
  - videos `preload="none"` con `data-loop` (el script de hoy: corren solo visibles, controles con movimiento reducido);
  - la traza de Tiembla se dibuja una vez al entrar.
- [ ] **Step 3:** `npm run build && npm run verificar inicio medios` → PASS en proyectos, cifra = `[data-abrir]`, filtros, créditos y enlaces (las palabras pueden seguir en FAIL hasta la Tarea 6).
- [ ] **Step 4: Prueba de Review Focus.** Extender `qa-navegador.py`: en Chromium y en Firefox, clic en «Apps» → quedan visibles solo las tarjetas con `app` en `data-t`; clic en «Todo» → las 11. Sin `pageerror`. Correr en la torre → PASS. Capturas 390/1440 en oscuro y claro: nada se sale, las etiquetas no tapan el nombre y las insignias se leen.
- [ ] **Step 5:** Commit `inicio: bento de proyectos con filtros`.

### Tarea 6: Servicios y cierre de Inicio

**Files:**
- Create: `src/components/home/ServicesBento.astro`
- Modify: `src/components/home/HomePage.astro` (servicios + cierre; quitar `NotaDeVoz`, la franja `.ciber` y el `.cierre` de hoy)
- Delete: `src/components/home/NotaDeVoz.astro`

**Interfaces:**
- Consumes: `content.services`, `content.voz`, `content.close` (Tarea 4); `.glass`.
- Produces: `<ServicesBento locale content={content.services} voz={content.voz} />`.

- [ ] **Step 1:** `npm run verificar inicio` → FAIL en palabras (> 260).
- [ ] **Step 2:** Implementar según spec §6.1.4–5 y §8.1:
  - grilla 4 → 2 → 1; Agentes 2×2 con la onda y la respuesta de 3 pendientes (el chat va con `data-demo`), enlace a Asistentes;
  - Apps 2×1 con los tres teléfonos `*-movil.webp` a la derecha, sin tapar el título en ningún ancho, enlace a `#${anchor}` con el filtro Apps puesto (por `?filtro=app` o un hash que lea el script de `ProjectsBento`);
  - Automatización con 3 nodos y el pulso; Ciberseguridad con la terminal (`data-demo`) y su enlace;
  - cierre de cristal con WhatsApp y email de `SITE`.
- [ ] **Step 3:** `npm run build && npm run verificar inicio` → PASS completo (palabras ≤ 260 en es y en). `qa-navegador.py` en la torre → PASS; revisar las capturas de servicios a 390, 860 y 1440.
- [ ] **Step 4:** Commit `inicio: servicios con microanimaciones y cierre`.

### Tarea 7: Asistentes

**Files:**
- Modify: `src/components/assistants/AssistantsPage.astro`, `src/content/assistants.{es,en}.ts`

**Interfaces:**
- Consumes: `.glass`, reveal y luz del puntero (Tarea 2). El hero y `StackWindow` no se tocan.

- [ ] **Step 1:** `npm run verificar asistentes` → FAIL (palabras 273 > 200; `<details` < 4).
- [ ] **Step 2:** Implementar según spec §6.4:
  - lead del hero en una línea;
  - bento «Qué hace por ti» con 4 tarjetas, cada una con su microanimación;
  - «Un día con tu agente» como una tarjeta con 3 mensajes que aparecen en secuencia (07:00, 12:15 nota de voz, 23:00; con `data-demo`);
  - «Cómo empezamos» con 3 pasos (título + ≤ 8 palabras) y una línea que se dibuja entre ellos;
  - preguntas frecuentes en 4 `<details>` de cristal, con área de toque ≥ 44 px;
  - CTA de cristal «Planes a tu medida», sin precio.
- [ ] **Step 3:** `npm run build && npm run verificar asistentes global` → PASS. Capturas de `/es/asistentes/` y `/en/assistants/` con `qa-navegador.py` → PASS.
- [ ] **Step 4:** Commit `asistentes: menos texto, bento de cristal y preguntas plegables`.

### Tarea 8: Ciberseguridad

**Files:**
- Modify: `src/components/cyber/CyberPage.astro`, `src/content/cyber.{es,en}.ts`

- [ ] **Step 1:** `npm run verificar ciber` → FAIL (palabras 341 > 220).
- [ ] **Step 2:** Implementar según spec §6.5:
  - lead del hero en una línea (se quedan sus 3 cifras, la terminal y el ticker);
  - 6 servicios en un bento de cristal con ícono, título y una línea; su stack en chips dentro de un `<details>`;
  - telemetría sin párrafo y con la leyenda «SIMULACIÓN · EN VIVO» / «SIMULATION · LIVE» visible;
  - método en un stepper de 4 fases (títulos a la vista, descripción en `<details>`);
  - logos en una franja de cristal con marquee (pausada con movimiento reducido);
  - CTA de cristal.
  Los textos que se ven dentro de la terminal y de los medidores llevan `data-demo`.
- [ ] **Step 3:** `npm run build && npm run verificar` → **todo** en PASS (es la primera vez). `qa-navegador.py` con todas las páginas → PASS.
- [ ] **Step 4:** Commit `ciberseguridad: bento de cristal, stepper y menos texto`. Push de la rama (`git push -u origin feat/rediseno-cristal-bento`): ya debe pasar el CI.

### Tarea 9: QA final, celulares y entrega

**Files:** ninguno de código, salvo correcciones que salgan de esta tarea (con su propio commit).

- [ ] **Step 1:** `npm run build && npm run verificar -- --red` → PASS (las 11 apps responden 200; si alguna se cayó, se quita su `url` y se anota).
- [ ] **Step 2:** `responsivo.py` en la torre contra el `dist` servido dentro del contenedor → «casos con falla: 0».
- [ ] **Step 3:** Celulares. Pedirle a Gilberto que conecte por USB el HONOR (`AWNQCP3327206118`, Brave) y el A22 (`R9WT201XYHF`, Chrome).
  - Servir el build con `PORT=8717 npm run start` y hacer `adb -s <serial> reverse tcp:8717 tcp:8717`. Abrir con intent: `adb -s <serial> shell am start -a android.intent.action.VIEW -d http://localhost:8717/es/ -p <paquete>`.
  - Medir cuadros perdidos al bajar Inicio de punta a punta con `~/datos/JEFF-ADWENTECH/rubattino/movil/medir_movil.py` (`NAVEGADOR=com.android.chrome` en el A22), primero contra `https://ciberpty.com/es/` (línea base) y luego contra el build.
  - Criterio: no más de 5 puntos de cuadros perdidos sobre la línea base. Si se pasa, aplicar la escalera de la spec §8 (Rendimiento) un paso a la vez y volver a medir.
  - Probar con el dedo: tocar una tarjeta abre la app; no queda inclinación pegada; los chips se deslizan; los plegables abren.
- [ ] **Step 4:** Copiar las capturas de `qa-navegador.py` (oscuro/claro, 390/1440, todas las páginas) a `EMPRENDIMIENTO/previews/rediseno-cristal/`. Correr `/simplify` sobre el diff de la rama y aplicar lo que reduzca sin cambiar comportamiento (`npm run verificar` en PASS después).
- [ ] **Step 5:** Mostrarle a Gilberto las capturas y el enlace local. **Esperar su OK.**
- [ ] **Step 6:** Con el OK, desplegar con el flujo de `CLAUDE.md`:
  - respaldo remoto `…bak-$(date +%Y%m%d-%H%M)-cristal`;
  - rsync con `--exclude node_modules --exclude dist --exclude .git --exclude .claude --exclude .impeccable --exclude .astro`;
  - `docker compose up -d --build`;
  - `curl` a las 10 páginas;
  - purgar en Cloudflare los `public/trabajo/*` nuevos;
  - `responsivo.py` contra `https://ciberpty.com` → 0 fallas.
- [ ] **Step 7:** Abrir el PR a `main` (sin menciones a IA). Con CI en verde, integrar con rebase. Actualizar `EMPRENDIMIENTO/ESTADO.md` y agregar la entrada del día en `BITACORA.md`.

---

## Correr en la torre

```bash
ssh jeff 'mkdir -p ~/chk/ciberpty'
rsync -az --delete dist/ jeff:~/chk/ciberpty/dist/
rsync -az scripts/qa-navegador.py scripts/responsivo.py scripts/capturas-apps.py jeff:~/chk/ciberpty/
ssh jeff 'podman images | grep -i playwright'   # usar la imagen python que haya, p. ej. mcr.microsoft.com/playwright/python:v1.xx-noble
ssh jeff 'podman run --rm -v ~/chk/ciberpty:/chk:Z -w /chk <imagen-python> bash -c "python3 -m http.server 8767 -d /chk/dist >/dev/null 2>&1 & sleep 1; python3 qa-navegador.py http://127.0.0.1:8767 /chk/capturas"'
rsync -az jeff:~/chk/ciberpty/capturas/ /tmp/qa-ciberpty/   # revisar y luego copiar lo útil a previews/
```

El servidor y Playwright van en el mismo contenedor: el firewall de la torre bloquea loopback, LAN y Tailscale para el usuario, pero no la red interna del contenedor. Si el rsync no está, `tar c dist | ssh jeff 'tar x -C ~/chk/ciberpty'`. El Chromium de Playwright no trae H.264: que un MP4 se quede en el poster ahí no es un error del sitio. Con `goto` poner un reintento por `ERR_NETWORK_CHANGED`.
