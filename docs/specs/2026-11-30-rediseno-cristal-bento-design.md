# Rediseño «cristal sobre noche verde»: menos texto, bento de proyectos y motion

Fecha: 2026-11-30 · Sitio: `ciberpty-web-release/` (Astro 5 estático) · Boceto aprobado: opción **B** («proyectos al centro»), en `EMPRENDIMIENTO/.superpowers/brainstorm/1300553-1796068468/content/inicio-bento.html`.

## 1. Intención y por qué

Gilberto quiere que ciberpty.com se entienda de un vistazo: hoy hay secciones con mucho texto que confunden («algo más sencillo, más práctico de ver y leer»). También quiere que el sitio muestre **todo lo que son capaces de hacer**: las apps y PWA que ya están en línea, como las enlaza su Instagram (@ciberpty, bio: «Desarrollo con IA 🤖 agentes, automatización y apps · 🔐 Ciberseguridad · 🛠️ Proyectos y herramientas»). Lo visual: tarjetas de cristal (glassmorphism) en un bento grid sobre un gradiente mesh, con parallax y buen motion, **sin perder el estilo de CiberPTY**.

El sitio hoy vende «Tu agente personal de IA» y muestra 4 proyectos. La bio ya vende desarrollo con IA en general. El rediseño alinea el sitio con la bio: el hero dice lo que construyen y los proyectos pasan al centro; el asistente queda como uno de los cuatro servicios.

## 2. Metas

1. **Menos texto.** Se cuentan las palabras visibles del `<main>` en `dist/` (sin header ni footer, sin el contenido de los plegables, sin `alt`/`aria-label` y sin el texto de demostración dentro de las microanimaciones: chat de la nota de voz, terminal, ticker, medidores). Insignias y chips sí cuentan. Base medida el 30-nov y tope, en español (el inglés, equivalente):
   - Inicio: hoy 434 → ≤ 260 (el boceto B suma ~249).
   - Asistentes: hoy 273 → ≤ 200.
   - Ciberseguridad: hoy 341 → ≤ 220.
   Cada tarjeta lleva **un título y una línea** (≤ 8 palabras). Si el tope y esa regla chocan, **manda la regla de «un título y una línea»** y el tope se ajusta. El detalle que haga falta va en plegables nativos (`<details>`). *(Llamada de Claude, tras la revisión del constructor.)*
2. **Estilo «cristal sobre noche verde»** en todo el sitio: capa de gradiente mesh animado debajo de la lluvia matrix, tarjetas de cristal con borde tenue y luz que sigue al puntero, bento grid.
3. **Proyectos:** los 12 de la sección 6, cada uno con captura o video real y enlace a su app.
4. **Motion de calidad** (sección 8), con `prefers-reduced-motion` respetado.
5. Bilingüe es/en como hoy; tema oscuro por defecto y tema claro que funcione.

## 3. No metas

- Sin páginas nuevas: los proyectos viven en Inicio (`/es/#proyectos`, `/en/#projects`).
- Sin backend, formularios ni endpoints; los CTA siguen yendo a WhatsApp y email (`SITE` de `src/utils/site.ts`).
- Sin React ni librerías de animación (regla del proyecto: no agregar libs por gusto). Todo con CSS, APIs nativas del navegador y `<script is:inline>` como hoy.
- No se tocan los artículos del blog (`public/blog/*.html`) más allá de lo que herede el índice.
- Sin créditos nuevos a terceros en los proyectos (decisión de Gilberto: «nada más lo que se hizo»).

## 4. Anti-metas (si pasa esto, falló aunque funcione)

- Perder la identidad: el **hero cinemático** (video verde `/media/hero-loop.*`, título enorme en mayúsculas, CTA verde y blanco), el **fondo hacker** (matrix, scanlines, viñeta) en todas las páginas, el acento `#00ff9c`, Sora + JetBrains Mono, el logo `>_ CIBERPTY` (`BrandLogo.astro`). Son identidad elegida por Gilberto (oct-2026).
- Que se vea «hecho por IA»: degradados de texto por todos lados, bordes de color a un lado de la tarjeta, la misma tarjeta repetida en cada sección, texto gris de bajo contraste, neumorfismo (descartado: casi no se ve sobre fondo oscuro y choca con el cristal).
- Que el motion trabe el celular (jank, ventilador, batería) o ignore `prefers-reduced-motion`.
- Muros de texto disfrazados de tarjetas.
- Mostrar precios; mostrar proyectos privados o de clientes bajo NDA (Sudu), en prueba sin anunciar (Pila) o internos (Paratopo, paneles); decir con qué herramientas o modelos de IA se hizo el sitio o los proyectos.
- Datos inventados: cada cifra del sitio tiene que ser verdad (ver 6.3).

## 5. Restricciones

- Stack: Astro 5 estático, CSS propio repartido en `src/styles/{global,theme,cyber,site,motion}.css` (todos cargados desde `SiteLayout.astro`), JS solo inline.
- Copy en `src/content/*.{es,en}.ts`; los `.astro` de `src/pages` siguen siendo cascarones. Rutas y navegación en `src/utils/site.ts`.
- Los heroes de Inicio y Asistentes son distintos a propósito (Inicio: `CinematicHero`; Asistentes: el suyo). No unificarlos.
- Tiembla se presenta como **«Iniciativa de ayuda por Panamá»**, con bandera, no como un producto comercial más.
- Ubicación: «Panamá» / «Panama». Jeff sin apellido si llegara a aparecer (no debería).
- Sin la cara de Gilberto en capturas o demos.
- Lo que ya quedó del arreglo de indexación del 30-nov se conserva: canonical + hreflang en `SiteLayout`, `sitemap.xml.ts` (si se agregan anclas no cambia), `robots.txt`, `404.astro`, `nginx.conf`.
- Verificación responsiva con `scripts/responsivo.py` (10 páginas × 9 anchos × letra 16/20 px) antes y después de desplegar: 0 fallas. Playwright pesado corre en la torre de Jeff (`ssh jeff` + podman), no en la laptop.
- Cloudflare cachea los `.js`/`.css`: Astro ya les pone hash en el nombre; los archivos de `public/` que cambien de contenido (capturas) llevan nombre nuevo o se purga la caché.

## 6. Contenido

### 6.1 Inicio (estructura del boceto B)

1. **Hero cinemático** (igual que hoy en forma y animación de entrada). Copy nuevo:
   - eyebrow «CIBERPTY — PANAMÁ»; título «Construimos con **IA.**» (dos líneas, `IA.` en verde); subtítulo «Agentes · Apps · Automatización · Ciberseguridad» (separadores en verde).
   - Se quita el párrafo descriptivo. CTA: «Escríbeme por WhatsApp» (verde) y «Ver proyectos» (blanco, ancla a `#proyectos`). Línea de confianza igual.
   - Tarjeta de cristal a la derecha (desktop): «[ PROYECTOS ]», número grande y «que puedes abrir hoy».
2. **Cifras** (3 tarjetas de cristal, número grande que cuenta al entrar): proyectos (6.3), «3 premios en 2026», «83 mil vistas del mapa de Tiembla».
3. **Proyectos — «Ábrelo hoy.»** Filtros (chips): Todo · Apps · Agentes IA · Datos · Premiados. Bento con los 12 proyectos (6.2).
4. **Servicios — «Cuatro cosas, bien hechas.»** Bento de 4 tarjetas, cada una con título, una línea y una microanimación:
   - Agentes de IA (grande, 2×2): la nota de voz animada y la respuesta con 3 pendientes (reusa `content.voz`; reemplaza la sección `NotaDeVoz` actual). Enlace a Asistentes.
   - Apps y PWA (ancha, 2×1): tres teléfonos con capturas de las apps. Enlace a `#proyectos` con el filtro Apps.
   - Automatización (1×1): flujo de 3 nodos con un pulso que lo recorre.
   - Ciberseguridad (1×1): terminal con «✓ 0 críticas · vigilando» y cursor. Enlace a Ciberseguridad.
5. **Cierre:** tarjeta de cristal ancha «Hablas directo **conmigo.**», «Gilberto Ramos · Panamá · respondo el mismo día», botones WhatsApp y email.

Se van de Inicio: el párrafo del hero, la sección `NotaDeVoz` como bloque propio, los textos largos de Tiembla, AgenteTVN y Nivel 50, la franja «También cuido la seguridad…» (la absorbe la tarjeta de servicios).

### 6.2 Proyectos (12)

Cada uno: nombre, una línea es/en, etiquetas para filtros, insignia, enlace, medio. Tamaño en el bento entre paréntesis.

| Proyecto | Línea (es) | Etiquetas | Insignia | Enlace | Medio |
|---|---|---|---|---|---|
| Tiembla (2×2) | Réplicas en vivo y dónde ayudar tras el sismo del 9-oct. | app, datos | 🇵🇦 Iniciativa de ayuda | https://tiembla.ciberpty.com | video `/trabajo/tiembla.mp4` + traza sísmica animada (la de hoy, `traza-bcip.json`) |
| AgenteTVN (2×1) | Copiloto editorial que no inventa fuentes. | ia, premio | 🥇 hackIAthon 2026 | sin enlace público si el demo sigue caído (hoy `agentetvn.ciberpty.com` da 530) | video `/trabajo/agentetvn.mp4` |
| Istmo (1×1) | El Canal en 3D, barcos en vivo. | app | 3D | https://canal.ciberpty.com | captura |
| Plenas507 (1×1) | Música gratis, sin anuncios. | app | App | https://plenas507.ciberpty.com | captura |
| Stickers507 (1×1) | Stickers con sonido para WhatsApp. | app | App | https://stickers507.ciberpty.com | captura (con stickers a la vista, no la pantalla de carga) |
| Rinde (1×1) | Dónde sale más barata tu canasta. | app, datos | App | https://rinde.ciberpty.com | captura |
| Nivel 50 · CSS (2×1) | Cupo Cascada y Cuotas Claras, en un día. | premio, datos | 🥇 Gran Premio · 🥉 3.er lugar | dos enlaces: https://cupocascada.ciberpty.com y https://cuotasclaras.ciberpty.com | los dos videos lado a lado |
| Tu Nave (1×1) | Cotiza en varios talleres a la vez. | app | App | https://tunave.ciberpty.com | captura |
| Surco (1×1) | Datos de la NASA para tu parcela. | datos | NASA Space Apps | https://surco.ciberpty.com | captura |
| Tiempo Abierto (1×1) | Lluvia, agua y clima de Panamá. | datos | Datos | https://tiempoabierto.ciberpty.com | captura |
| Hasta Ti (1×1) | Servicios de la CSS por voz. | ia | Voz + IA | https://hastati.ciberpty.com | captura |

(Nivel 50 agrupa 2 proyectos en una tarjeta: 11 tarjetas, 12 proyectos.)

**Créditos (decisión de Gilberto):** no se agregan nombres de terceros. Lo que ya está publicado se queda como está fuera de las tarjetas: el «En colaboración con AdwenTech» del header y del footer. *Llamada de Claude:* el crédito a Agustín Sánchez (Nivel 50) y el «Lo construimos con AdwenTech» (AgenteTVN) que hoy salen en Inicio se quitan de las tarjetas, siguiendo «no es necesario mencionar a nadie».

### 6.3 Cifras verdaderas

- «Proyectos que puedes abrir hoy» = cantidad de entradas del archivo de datos con `url`, contada al construir **sin consultar la red** (el build no puede depender de que las apps respondan). Que cada `url` responda 200 se revisa a mano en la verificación (12.1) antes de desplegar. Hoy da 11: AgenteTVN va sin enlace porque su demo da 530. *(Llamada de Claude.)*
- «3 premios en 2026» = AgenteTVN (1.er lugar), Cupo Cascada (Gran Premio), Cuotas Claras (3.er lugar).
- «83 mil vistas» = el mapa de réplicas de Tiembla en Instagram (dato que ya está en el sitio).

### 6.4 Asistentes

- Hero propio (se queda **tal cual**, incluida la ventana `StackWindow` con «construido y operado con Hermes, OpenClaw, Claude Code, Codex, OpenCode»: decisión de Gilberto, 30-nov), con el lead en una línea y los 3 chips.
- «Qué hace por ti»: bento de 4 tarjetas de cristal (Organiza · Responde · Recuerda · Te escucha por voz), cada una con una microanimación en vez de párrafo. «Un día con tu agente» pasa de 6 mensajes largos a **una tarjeta** con un chat que va mostrando 3 mensajes cortos en secuencia (7:00, 12:15 nota de voz, 23:00).
- «Cómo empezamos»: 3 pasos en fila con una línea que se dibuja entre ellos; solo título + ≤ 8 palabras.
- Preguntas frecuentes: plegables de cristal (`<details>`), cerrados por defecto.
- CTA final de cristal, «Planes a tu medida», sin precio.

### 6.5 Ciberseguridad

Se conserva la estética SOC (terminal, ticker, mapa, medidores): es la página con efectos SOC a propósito.
- Hero: lead en una línea; las 3 cifras del hero se quedan.
- Servicios: los 6 pasan a un bento de cristal con ícono, título y una línea; el stack de cada servicio va como chips dentro de un plegable o al pasar el puntero.
- Telemetría: el mapa y los medidores se quedan, **con la etiqueta «SIMULACIÓN»** visible; se quita el párrafo.
- Método: 4 fases en una fila tipo stepper; títulos a la vista, descripción en plegable.
- Herramientas: franja de logos en cristal con desplazamiento continuo (marquee), pausada con reduced-motion.
- CTA final de cristal.

### 6.6 Contacto y Blog

Heredan el mesh y el cristal en sus tarjetas; el contenido no cambia.

## 7. Dirección visual (tokens)

- Base `#050608`; texto `#e6edf3`; secundario `#93a1b1` (≥ 4.5:1 sobre el fondo; reemplaza a `#7d8a9a` donde quede sobre cristal); acento `#00ff9c`; apoyos del mesh: turquesa `#00c2a8`/`rgba(0,150,130,.42)`, azul noche `rgba(16,64,120,.55)`, cian `#4cc9ff` en dosis chica.
- **Mesh:** 4 manchas radiales difuminadas (`filter: blur(90px)`) en una capa `position: fixed` debajo de la matrix, que derivan despacio (30–50 s, solo `transform`).
- **Cristal:** fondo `linear-gradient(180deg, rgba(255,255,255,.075), rgba(255,255,255,.02))`, `backdrop-filter: blur(18px) saturate(150%)`, borde 1px `rgba(255,255,255,.09)`, brillo interior arriba, radio 22px (tarjetas) / 16px (etiquetas). Al pasar el puntero: luz radial verde que sigue al puntero y borde verde en el punto más cercano.
- Etiqueta de cada proyecto: cristal más oscuro (`rgba(8,12,16,.45)`) sobre la captura, para que el texto se lea siempre.
- Tipografía: Sora (títulos 600–700, tracking negativo) y JetBrains Mono (eyebrows, chips, cifras chicas, terminal). Los botones del hero siguen en mayúsculas con radio 4px; los chips y las píldoras, redondos.
- **Tema claro:** el hero sigue oscuro (regla actual); el resto usa un mesh en menta/turquesa pálido sobre `#f4f7f5`, cristal blanco (`rgba(255,255,255,.55)`, borde `rgba(0,0,0,.06)`), matrix con menos opacidad; el acento oscuro que ya usa el tema claro para texto verde.
- Sin `backdrop-filter` (`@supports not`): fondo sólido `rgba(12,17,23,.85)` (oscuro) o `rgba(255,255,255,.9)` (claro).

## 8. Motion

Todo con CSS y APIs nativas; solo `transform`, `opacity` y `filter` animan.

| Efecto | Cómo | Dónde |
|---|---|---|
| Entrada del hero | la escalonada de hoy (`anim-fade-up` con retrasos) | hero de Inicio |
| Aparición al hacer scroll | el sistema `data-reveal` de `SiteLayout`, ampliado: sube 24px, de desenfoque a nítido, escalonado por tarjeta (~70 ms) | todas las tarjetas y títulos |
| Mesh que deriva | `@keyframes` lentos | capa de fondo |
| Parallax | animaciones atadas al scroll (`animation-timeline: view()`) en las capturas del bento y en el video del hero; donde el navegador no lo soporta, sin parallax (no hace falta JS de respaldo) | bento, hero |
| Luz e inclinación | JS chico con `pointermove`: variables `--mx/--my` para la luz; inclinación ≤ 5° solo en tarjetas de proyecto y solo con `(hover: hover) and (pointer: fine)` | tarjetas de cristal |
| Zoom de la captura | escala 1.04 → 1.1 al pasar el puntero; la flecha gira | proyectos |
| Filtros | `document.startViewTransition()` para que el bento se reacomode animado; sin soporte, cambio directo | chips de proyectos |
| Transición entre páginas | `@view-transition { navigation: auto; }` con el header y el logo como elementos con nombre | todo el sitio |
| Contadores | cuentan al entrar en pantalla (~1.2 s, ease-out) | cifras |
| Microanimaciones | onda de la nota de voz, respuesta que aparece, teléfonos que se abren al pasar el puntero, pulso que recorre el flujo, cursor de la terminal, traza sísmica que se dibuja | servicios, Tiembla, Asistentes |
| Videos | `preload="none"`, se reproducen solo visibles (IntersectionObserver) y se pausan al salir | proyectos |

`prefers-reduced-motion: reduce`: sin mesh animado, sin matrix, sin parallax, sin inclinación, sin contadores (número final), videos en poster; las apariciones quedan visibles de una.

Rendimiento: en pantallas ≤ 560px el desenfoque del cristal baja a ~10px y no hay inclinación. Se prueba en el celular real de Gilberto (HONOR, Brave/Chrome, por adb), con scroll de punta a punta en Inicio. Si traba, se cede en este orden y se vuelve a medir tras cada paso: (1) las etiquetas de los proyectos pierden su `backdrop-filter` y quedan con fondo oscuro sólido; (2) el mesh queda fijo, sin derivar; (3) en celular los videos del bento no se reproducen solos (poster y reproducción al tocar); (4) el desenfoque de las tarjetas baja a 6px. **No se tocan** el hero cinemático ni la matrix. *(Llamada de Claude.)* Ninguna animación provoca reflujo (nada de `top/left/width` animados). El hero sigue cargando su video como hoy (con reduced-motion, solo el poster).

## 8.1 Responsivo (requisito de aceptación, pedido por Gilberto)

- Cada página se ve bien de **320 a 1920 px** y con letra base de 16 y 20 px (los 9 anchos de `scripts/responsivo.py`): sin scroll horizontal, sin texto cortado ni encimado, sin elementos que se salgan.
- Bento de proyectos: 4 columnas en escritorio, 2 en tablet (≤ 860 px), 1 en celular (≤ 560 px). En celular, Tiembla va primero y ocupa el ancho completo; el resto sigue el orden de la tabla 6.2. En 1 columna, cada tarjeta mide al menos 260 px de alto, para que la captura se vea.
- Filtros: en celular, una sola fila con desplazamiento horizontal (sin salto de línea), con `scroll-snap`.
- Cifras: 3 columnas hasta 640 px, después una debajo de otra.
- Servicios: 4 → 2 → 1 columna. La tarjeta de Apps conserva los teléfonos sin tapar el título en ningún ancho.
- Hero: el título no se parte a la mitad de una palabra en 320 px. La tarjeta de cristal del hero se oculta en ≤ 980 px (como hoy). Los CTA quedan uno debajo del otro en celular.
- Táctil: sin inclinación ni luz que sigue al puntero (solo con `(hover: hover) and (pointer: fine)`). Áreas de toque de al menos 44 × 44 px (chips, flechas, botones, plegables).
- Header y navegación: el menú móvil actual sigue funcionando; si se agrega «Proyectos», también entra en el menú móvil.
- Se verifica con `responsivo.py` (0 fallas) **y** en el celular real (HONOR, por adb), en oscuro y claro, antes de desplegar.

## 9. Enfoques considerados

- **Contenido A — el asistente primero:** hero «Tu agente personal de IA», nota de voz, servicios y proyectos debajo. Poco cambio, pero los proyectos quedan como anexo y el sitio contradice la bio de Instagram.
- **Contenido B — proyectos al centro (elegido por Gilberto):** hero «Construimos con IA», cifras, bento de proyectos, servicios, cierre. Es lo que cuenta la bio y lo que pide «todo lo que somos capaces de hacer».
- **Construcción — sobre el Astro actual (elegido):** componentes nuevos y CSS compartido sobre lo que ya existe; reusa hero, matrix, reveal, contenido bilingüe y el flujo de despliegue.
- **Construcción — React + librería de animación (descartado):** el sitio no tiene framework de UI y la regla es no meter libs por gusto; todo el motion del boceto corre sin librerías.
- **Construcción — rehacer el sitio (descartado):** perdería piezas ya probadas en celular (hero, matrix, responsivo verificado) sin ganar nada que el enfoque elegido no dé.

## 10. Lo que decidió Gilberto

- Opción B y el estilo del boceto («se ve bien»), sin perder el estilo de CiberPTY.
- Aplicar el rediseño a cada sección como se recomendó (Inicio completo; Asistentes y Ciberseguridad con el mismo lenguaje; Contacto y Blog heredan).
- Créditos: no mencionar a nadie en los proyectos, «nada más lo que se hizo».
- Buen motion y efectos; sin librerías si no hacen falta.
- Neumorfismo fuera (propuesto por Claude, sin objeción).
- El hero de Asistentes y su `StackWindow` se quedan como estaban, con los nombres del stack.
- El arreglo de indexación se integró primero (PR #5, `main` en `40aa238`); el rediseño sale de ahí.

## 11. Lo que queda al constructor

- Estructura de componentes (p. ej. `ProjectsBento.astro`, `ServicesBento.astro`, utilidades `.glass` en un CSS compartido) y el archivo de datos de proyectos (`src/content/projects.{es,en}.ts` o uno con las dos lenguas).
- El copy en inglés, con la misma brevedad.
- Captura de las 8 apps nuevas: portada a ancho de escritorio (1280) y de celular (390), sin pantallas de carga, en WebP (≤ 120 KB cada una, `srcset` 400/800), en `public/trabajo/`.
- Cortes exactos del bento por ancho (4 columnas en escritorio, 2 en tablet, 1 en celular) y en qué orden se apilan.
- Cómo se ve cada microanimación dentro del lenguaje definido.
- Si la navegación gana «Proyectos» (ancla a Inicio): permitido, tocando `NAV` en `site.ts`.

## 12. Verificación y entrega

1. `npm run build` sin errores; chequeo de enlaces internos de `dist` sin rotos; los 12 enlaces externos responden 200 (o se quitan).
2. Conteo de palabras visibles por página dentro del presupuesto de la meta 1.
3. `scripts/responsivo.py` en la torre: 0 fallas, antes y después de desplegar; y la pasada en el celular real de la sección 8.1.
4. Capturas de QA (oscuro y claro, 1440 y 390, y con reduced-motion) en `EMPRENDIMIENTO/previews/` para que Gilberto las vea **antes** de desplegar; se borran al cerrar.
5. Despliegue con el flujo de `CLAUDE.md` (respaldo remoto, rsync, `docker compose up -d --build`, verificación), solo con el OK de Gilberto tras ver las capturas.
6. Rama propia desde `main` (`40aa238`, ya con el arreglo de indexación); PR a `main` (que exige check `ci` verde e historia lineal), sin menciones a herramientas de IA en commits ni PR.
