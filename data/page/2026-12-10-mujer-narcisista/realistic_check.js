// Recorrido realista en móvil: toque, cookies, scroll táctil por toda la página;
// registra pop-ups/overlays, carga de banners del test y visibilidad de CTAs a la landing de abuso.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const CONSENT = process.argv[3] || 'aceptar'; // aceptar | denegar
const URL = 'https://hugofilippe.com/mujer-narcisista/';

(async () => {
  const browser = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const swipe = async (dy = 500) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 650 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: 650 - Math.min(dy, 500) }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const overlays = () => page.evaluate(() => {
    const res = [];
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (!['fixed', 'sticky'].includes(cs.position) || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width * r.height < 4000 || r.bottom <= 0 || r.top >= innerHeight) continue;
      if (el.parentElement && ['fixed', 'sticky'].includes(getComputedStyle(el.parentElement).position)) continue;
      res.push({ id: el.id, cls: (el.className + '').slice(0, 80), box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
        coverPct: Math.round(100 * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) * Math.min(r.width, innerWidth) / (innerWidth * innerHeight)),
        text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 160) });
    }
    return res;
  });

  await page.goto(URL, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(1500);
  await swipe(50);
  await page.waitForTimeout(2500);
  const log = [];
  const key = o => o.id + '|' + o.cls;
  const seen = new Map();
  const note = async (where) => {
    for (const o of await overlays()) if (!seen.has(key(o))) {
      seen.set(key(o), { ...o, firstSeen: where });
      await page.screenshot({ path: `${OUT}/r_overlay_${seen.size}_${where.replace(/\W+/g, '_')}.png` });
    }
  };
  await note('tras primer toque');

  // Consentimiento de cookies
  const btn = page.locator(CONSENT === 'aceptar' ? '.cmplz-accept' : '.cmplz-deny').first();
  let consent = 'sin banner';
  if (await btn.isVisible().catch(() => false)) { await btn.click(); consent = CONSENT; await page.waitForTimeout(1500); }
  log.push({ consent });

  // Scroll por toda la página
  let lastY = -1;
  for (let step = 0; step < 400; step++) {
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollBy({ top: Math.round(innerHeight * 0.8), behavior: 'instant' }); });
    await swipe(300);
    await page.waitForTimeout(450);
    const { y, h } = await page.evaluate(() => ({ y: scrollY, h: document.documentElement.scrollHeight }));
    await note(`scroll ${Math.round(100 * y / h)}%`);
    if (y === lastY) break;
    lastY = y;
  }
  await page.waitForTimeout(6000);
  await note('final +6s');

  // Estado de banners y CTAs, con captura centrada en cada uno
  const targets = await page.$$('a[href*="test-de-narcisismo"], a[href*="psicologo-abuso-narcisista"]');
  const res = [];
  let n = 0;
  for (const a of targets) {
    const info = await a.evaluate(el => ({ href: el.getAttribute('href').replace('https://hugofilippe.com', ''),
      text: (el.innerText || '').trim().slice(0, 70), menu: !!el.closest('nav, header, footer, #ast-mobile-popup-wrapper') }));
    if (info.menu) continue;
    await a.evaluate(el => { document.documentElement.style.scrollBehavior = 'auto'; el.scrollIntoView({ block: 'center', behavior: 'instant' }); });
    await page.waitForTimeout(3000);
    const st = await a.evaluate(el => {
      const r = el.getBoundingClientRect(); const img = el.querySelector('img');
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const topEl = document.elementFromPoint(cx, cy);
      return { w: Math.round(r.width), h: Math.round(r.height), yDoc: Math.round(r.top + scrollY),
        clickable: !!topEl && (el === topEl || el.contains(topEl)),
        coveredBy: topEl && !(el === topEl || el.contains(topEl)) ? (topEl.className + '').slice(0, 60) : null,
        img: img ? { loaded: !(img.currentSrc || img.src).startsWith('data:') && img.complete && img.naturalWidth > 0, cls: img.className } : null };
    });
    await page.screenshot({ path: `${OUT}/r_t${++n}_${info.href.includes('test') ? 'test' : 'abuso'}.png` });
    res.push({ ...info, ...st });
  }
  fs.writeFileSync(`${OUT}/realistic_${CONSENT}.json`, JSON.stringify({ log, overlays: [...seen.values()], targets: res }, null, 1));
  console.log(JSON.stringify({ log, overlays: [...seen.values()], targets: res }, null, 1));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
