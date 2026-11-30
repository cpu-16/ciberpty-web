// Uso: node scripts/capturas-apps.mjs <carpeta> [slug,slug…]
// Captura las apps de *.ciberpty.com a 1280×800 (escritorio) y 390×844 DPR 2 (celular), en PNG.
// Necesita el paquete playwright (en la torre: ~/chk/node_modules).
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [out, lista] = process.argv.slice(2);
const SLUGS = lista ? lista.split(',') : ['canal', 'plenas507', 'stickers507', 'rinde', 'tunave', 'surco', 'tiempoabierto', 'hastati'];
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const slug of SLUGS) for (const [tipo, vp, dpr, mobile] of [['escritorio', { width: 1280, height: 800 }, 1, false], ['movil', { width: 390, height: 844 }, 2, true]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile, locale: 'es-PA', colorScheme: 'dark' });
  const pg = await ctx.newPage();
  try {
    await pg.goto('https://' + slug + '.ciberpty.com/', { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
    // pantallas de carga (Stickers507: «Cargando la bulla…»): esperar a que se vayan
    await pg.waitForFunction(() => !/Cargando/i.test(document.body ? document.body.innerText : ''), null, { timeout: 30000 }).catch(() => {});
    await pg.waitForTimeout(4000);
    // bajar y volver para que carguen las imágenes perezosas (miniaturas de Stickers507)
    await pg.evaluate(() => scrollBy(0, 600)); await pg.waitForTimeout(2500);
    await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(3500);
    // banners de instalación o de cookies, si hay
    for (const t of ['Ahora no', 'Cerrar', 'Entendido', 'Aceptar']) await pg.getByRole('button', { name: t }).first().click({ timeout: 800 }).catch(() => {});
    await pg.screenshot({ path: out + '/' + slug + '-' + tipo + '.png' });
    console.log('ok ' + slug + ' ' + tipo);
  } catch (e) { console.log('FAIL ' + slug + ' ' + tipo + ' ' + e.message.split('\n')[0]); }
  await ctx.close();
}
await b.close();
