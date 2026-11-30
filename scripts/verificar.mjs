#!/usr/bin/env node
// Revisa dist/ contra la spec del rediseño (docs/specs/2026-11-30-rediseno-cristal-bento-design.md).
// Uso: node scripts/verificar.mjs [base|medios|inicio|asistentes|ciber|global …] [--red]
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';

const VOID = new Set(['img', 'br', 'input', 'source', 'meta', 'link', 'hr', 'wbr', 'track', 'area', 'col', 'embed']);
const RAW = new Set(['script', 'style']); // contenido crudo: se salta hasta su cierre
const SKIP = new Set(['svg', 'noscript', 'template']);
const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };

// Palabras visibles dentro de <main>: sin script/style/svg, sin [data-demo], de <details> solo el <summary>.
// ponytail: tokenizador por regex con pila de etiquetas; un <details> dentro de otro no se soporta (no hay).
export function visibleTokens(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i);
  if (!m) return [];
  const s = m[1].replace(/<!--[\s\S]*?-->/g, '');
  const stack = []; // { tag, hidden, details }
  const out = [];
  const re = /<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+)/g;
  let t;
  while ((t = re.exec(s))) {
    const top = stack[stack.length - 1];
    if (t[4] !== undefined) {
      if (top && (top.hidden || top.details)) continue;
      const text = t[4].replace(/&(#?\w+);/g, (_, e) => ENT[e] ?? ' ');
      for (const w of text.split(/\s+/)) if (/[\p{L}\p{N}]/u.test(w)) out.push(w);
      continue;
    }
    const tag = t[2].toLowerCase();
    if (t[1]) { // cierre: saca hasta la etiqueta que cierra
      const i = stack.map((e) => e.tag).lastIndexOf(tag);
      if (i >= 0) stack.length = i;
      continue;
    }
    if (RAW.has(tag)) { const end = s.indexOf('</' + tag, re.lastIndex); re.lastIndex = end < 0 ? s.length : end; continue; }
    if (VOID.has(tag) || /\/\s*$/.test(t[3])) continue;
    let hidden = top ? top.hidden || (top.details && tag !== 'summary') : false;
    if (SKIP.has(tag) || /\sdata-demo(?=[\s=>]|$)/.test(t[3])) hidden = true;
    stack.push({ tag, hidden, details: tag === 'details' });
  }
  return out;
}
export const visibleWords = (html) => visibleTokens(html).length;

assert.equal(visibleWords('<header>uno dos</header><main><h1>Hola mundo</h1><details><summary>Ver más</summary><p>oculto oculto</p></details><div data-demo><span>chat <b>largo</b></span> demo</div><img alt="foto bonita"><script>var x = "no"</script></main><footer>pie</footer>'), 4);
assert.equal(visibleWords('<main><span>🥇 Gran Premio · 🥉 3.er lugar</span></main>'), 4);
assert.equal(visibleWords('<main><svg><text>no</text></svg><p>sí</p><style>.a{}</style></main>'), 1);

// ponytail: copia de PAGES de src/utils/site.ts (node no importa .ts); si se agrega una página, agregarla aquí
const PAGES = {
  home: { es: '/es/', en: '/en/' },
  assistants: { es: '/es/asistentes/', en: '/en/assistants/' },
  cyber: { es: '/es/ciberseguridad/', en: '/en/cybersecurity/' },
  blog: { es: '/es/blog/', en: '/en/blog/' },
  contact: { es: '/es/contacto/', en: '/en/contact/' },
};
const BUDGET = { home: 260, assistants: 200, cyber: 220 };
const page = (p) => readFileSync('dist' + p + 'index.html', 'utf8');
const count = (s, re) => (s.match(re) || []).length;
const tags = (s, attr) => s.match(new RegExp('<[a-z][^>]*\\s' + attr + '(?=[\\s=>])[^>]*>', 'g')) || [];
const attr = (tag, name) => (tag.match(new RegExp('\\s' + name + '="([^"]*)"')) || [])[1];

const results = [];
const check = (group, name, ok, detail = '') => results.push({ group, name, ok: !!ok, detail });

const groups = {
  base() {
    for (const [k, p] of Object.entries(PAGES)) for (const l of ['es', 'en']) check('base', 'mesh ' + p[l], count(page(p[l]), /class="mesh[\s"]/g) === 1);
    const css = readdirSync('dist/_astro').filter((f) => f.endsWith('.css')).map((f) => readFileSync('dist/_astro/' + f, 'utf8')).join('\n') + page('/es/');
    for (const re of [/\.glass[\s{,:]/, /@view-transition/, /prefers-reduced-motion/]) check('base', 'css ' + re.source, re.test(css));
  },
  medios() {
    for (const l of ['es', 'en']) {
      const refs = [...new Set(page(PAGES.home[l]).match(/\/trabajo\/[\w.-]+/g) || [])];
      for (const r of refs) {
        const f = 'dist' + r;
        const ok = existsSync(f) && (!r.endsWith('.webp') || statSync(f).size <= 120 * 1024);
        check('medios', l + ' ' + r, ok, existsSync(f) ? Math.round(statSync(f).size / 1024) + ' KB' : 'no existe');
      }
    }
  },
  inicio() {
    for (const l of ['es', 'en']) {
      const h = page(PAGES.home[l]);
      const proy = tags(h, 'data-proyecto').length;
      check('inicio', l + ' 11 proyectos', proy === 11, proy);
      const abrir = tags(h, 'data-abrir');
      const cifra = tags(h, 'data-count-kind="projects"').map((t) => Number(attr(t, 'data-count')));
      check('inicio', l + ' cifra = apps abribles', cifra.length === 1 && cifra[0] === abrir.length, 'cifra ' + cifra + ' · abrir ' + abrir.length);
      const filtros = h.includes('data-filtros') ? count(h, /<button\b[^>]*aria-pressed/g) : 0;
      check('inicio', l + ' 5 filtros', filtros === 5, filtros);
      const i = h.search(/\sdata-bento(?=[\s=>])/);
      const bento = i < 0 ? '' : h.slice(i, h.indexOf('</section>', i));
      check('inicio', l + ' bento sin créditos', bento && !/Agustín|AdwenTech/.test(bento), i < 0 ? 'sin bento' : '');
      const malos = abrir.map((t) => attr(t, 'href')).filter((u) => !/^https:\/\/[a-z0-9-]+\.ciberpty\.com(\/|$)/.test(u || ''));
      check('inicio', l + ' enlaces a *.ciberpty.com', abrir.length && !malos.length, malos.join(' '));
      const w = visibleWords(h);
      check('inicio', l + ' palabras ≤ ' + BUDGET.home, w <= BUDGET.home, w);
    }
  },
  asistentes() {
    for (const l of ['es', 'en']) {
      const h = page(PAGES.assistants[l]);
      const w = visibleWords(h);
      check('asistentes', l + ' palabras ≤ ' + BUDGET.assistants, w <= BUDGET.assistants, w);
      check('asistentes', l + ' StackWindow (Hermes)', h.includes('Hermes'));
      check('asistentes', l + ' ≥ 4 plegables', count(h, /<details\b/g) >= 4, count(h, /<details\b/g));
    }
  },
  ciber() {
    for (const l of ['es', 'en']) {
      const h = page(PAGES.cyber[l]);
      const w = visibleWords(h);
      check('ciber', l + ' palabras ≤ ' + BUDGET.cyber, w <= BUDGET.cyber, w);
      check('ciber', l + ' leyenda de simulación', h.includes(l === 'es' ? 'SIMULACIÓN' : 'SIMULATION'));
    }
  },
  global() {
    for (const p of Object.values(PAGES)) for (const l of ['es', 'en']) {
      const main = (page(p[l]).match(/<main\b[^>]*>([\s\S]*)<\/main>/i) || ['', ''])[1]
        .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ');
      const hit = main.match(/US\$\s?\d|\$\s?\d|B\/\.\s?\d/);
      check('global', 'sin precios ' + p[l], !hit, hit ? hit[0] : '');
      // spec §8: la inclinación es solo de las tarjetas de proyecto
      const nt = count(page(p[l]), /\sdata-tilt[\s=>]/g), np = count(page(p[l]), /\sdata-proyecto[\s=>]/g);
      check('global', 'inclinación solo en proyectos ' + p[l], nt === np, nt + ' con inclinación · ' + np + ' proyectos');
    }
  },
};

const args = process.argv.slice(2);
const pick = args.filter((a) => !a.startsWith('--'));
for (const g of pick.length ? pick : Object.keys(groups)) {
  if (!groups[g]) { console.error('grupo desconocido: ' + g); process.exit(2); }
  groups[g]();
}
if (args.includes('--red')) {
  const urls = [...new Set(tags(page(PAGES.home.es), 'data-abrir').map((t) => attr(t, 'href')))];
  for (const u of urls) {
    const st = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(15000) }).then((r) => r.status, (e) => e.name);
    check('red', u, st === 200, st);
  }
}
for (const r of results) console.log((r.ok ? 'PASS ' : 'FAIL ') + r.group + '/' + r.name + (r.detail !== '' ? '  ' + r.detail : ''));
const fails = results.filter((r) => !r.ok).length;
console.log(fails ? fails + ' de ' + results.length + ' fallan' : 'todo en PASS (' + results.length + ')');
process.exit(fails ? 1 : 0);
