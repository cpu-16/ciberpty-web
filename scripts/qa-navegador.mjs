// Uso: node scripts/qa-navegador.mjs <base-url> <carpeta> [--paginas /es/,/en/]
// Necesita el paquete playwright (en la torre: ~/chk/node_modules, ver «Correr en la torre» en el plan).
// Capturas 390/1440 en oscuro y claro, movimiento reducido sin nada invisible, Firefox sin errores.
// Imprime PASS|FAIL por chequeo; sale con 1 si algo falla.
import { chromium, firefox } from 'playwright';
import { mkdirSync } from 'node:fs';

const [base, out] = process.argv.slice(2);
const ip = process.argv.indexOf('--paginas');
const PAGINAS = ip > 0 ? process.argv[ip + 1].split(',') : ['/es/', '/en/', '/es/asistentes/', '/en/assistants/',
  '/es/ciberseguridad/', '/en/cybersecurity/', '/es/blog/', '/en/blog/', '/es/contacto/', '/en/contact/'];
mkdirSync(out, { recursive: true });
const res = [];
const check = (name, ok, detail = '') => { res.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? '  ' + detail : '')); };
const slug = (p) => p.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'raiz';

async function goto(pg, url) { // reintento por ERR_NETWORK_CHANGED en la torre
  for (let n = 1; ; n++) {
    try { await pg.goto(url, { waitUntil: 'load' }); return; }
    catch (e) { if (n >= 4) throw e; await pg.waitForTimeout(2000); }
  }
}
async function recorrer(pg) { // baja la página entera para disparar las apariciones al hacer scroll
  const h = await pg.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(90); }
  await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(1000);
}
export async function filtrosOk(pg) { // cada chip deja visibles solo las tarjetas de su etiqueta («all» = todas)
  const fallos = [];
  for (const b of await pg.locator('[data-filtros] button').all()) {
    const key = await b.getAttribute('data-filtro');
    await b.click(); await pg.waitForTimeout(450);
    const r = await pg.evaluate((key) => {
      const ts = [...document.querySelectorAll('[data-proyecto]')];
      const vis = ts.filter((t) => t.offsetParent !== null);
      const esperadas = key === 'all' ? ts : ts.filter((t) => (t.dataset.t || '').split(' ').includes(key));
      return { vis: vis.length, esp: esperadas.length, ok: vis.length === esperadas.length && esperadas.every((t) => vis.includes(t)) };
    }, key);
    if (!r.ok) fallos.push(key + ': ' + r.vis + ' visibles, esperadas ' + r.esp);
  }
  return fallos;
}

const cr = await chromium.launch();
for (const tema of ['dark', 'light']) for (const w of [390, 1440]) {
  const ctx = await cr.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
  await ctx.addInitScript((t) => localStorage.setItem('theme', t), tema);
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', (e) => errs.push(e.message));
  for (const p of PAGINAS) {
    errs.length = 0;
    await goto(pg, base + p); await recorrer(pg);
    // vista normal además de la página completa: la captura completa estira el alto y esconde la tarjeta del hero
    await pg.screenshot({ path: out + '/' + slug(p) + '-' + w + '-' + tema + '-vista.png' });
    await pg.screenshot({ path: out + '/' + slug(p) + '-' + w + '-' + tema + '.png', fullPage: true });
    if (tema === 'dark' && w === 1440 && await pg.locator('[data-filtros]').count()) {
      const f = await filtrosOk(pg); check('chromium filtros ' + p, !f.length, f.join(' · '));
    }
    check('chromium sin errores ' + tema + ' ' + w + ' ' + p, !errs.length, errs[0]);
  }
  await ctx.close();
}
{
  const ctx = await cr.newContext({ viewport: { width: 320, height: 700 } });
  const pg = await ctx.newPage();
  for (const p of PAGINAS) {
    await goto(pg, base + p); await pg.waitForTimeout(500);
    const r = await pg.evaluate(() => {
      const h = document.querySelector('.cine-title');
      return { sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth, h1: h ? h.scrollWidth - h.clientWidth : 0 };
    });
    check('320 sin desborde ' + p, r.sw <= r.vw && r.h1 <= 0, 'scroll ' + r.sw + '/' + r.vw + (r.h1 > 0 ? ' · título +' + r.h1 + 'px' : ''));
  }
  await ctx.close();
}
{
  const ctx = await cr.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const pg = await ctx.newPage();
  for (const p of PAGINAS) {
    await goto(pg, base + p); await pg.waitForTimeout(1500);
    const n = await pg.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => parseFloat(getComputedStyle(e).opacity) < 1).length);
    check('reducido sin invisibles ' + p, n === 0, n ? n + ' con opacidad < 1' : '');
  }
  await ctx.close();
}
await cr.close();
const ff = await firefox.launch();
{
  const pg = await ff.newPage({ viewport: { width: 1280, height: 900 } }); const errs = [];
  pg.on('pageerror', (e) => errs.push(e.message));
  for (const p of PAGINAS) {
    errs.length = 0;
    await goto(pg, base + p); await pg.waitForTimeout(600);
    if (await pg.locator('[data-filtros]').count()) { const f = await filtrosOk(pg); check('firefox filtros ' + p, !f.length, f.join(' · ')); }
    check('firefox sin errores ' + p, !errs.length, errs[0]);
  }
}
await ff.close();
const nf = res.filter((x) => !x).length;
console.log(nf ? nf + ' de ' + res.length + ' fallan' : 'todo en PASS (' + res.length + ')');
process.exit(nf ? 1 : 0);
