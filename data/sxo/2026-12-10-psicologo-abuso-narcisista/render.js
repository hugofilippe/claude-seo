const { chromium, devices } = require('playwright');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  await p.goto('https://hugofilippe.com/psicologo-abuso-narcisista/', { waitUntil: 'load', timeout: 90000 });
  await p.waitForTimeout(2500);
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  await p.screenshot({ path: `${OUT}/01_sin_interaccion_pantalla1.png` });
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 650 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await p.waitForTimeout(3000);
  await p.screenshot({ path: `${OUT}/02_tras_toque_banner.png` });
  await p.evaluate(() => { const a = document.querySelector('.cmplz-accept'); if (a) a.click(); }); await p.waitForTimeout(1500);
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(800);
  await p.screenshot({ path: `${OUT}/03_pantalla1_aceptada.png` });
  const info = await p.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const ctas = [...document.querySelectorAll('a,button')].filter(vis).map(e => ({ t: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 80), href: e.getAttribute('href'), y: Math.round(e.getBoundingClientRect().top + scrollY), target: e.getAttribute('target') }))
      .filter(c => c.t && /reserv|cita|entrevista|agenda|whats|contact|llama|escrib|empez|primera|consulta|sesi/i.test(c.t + ' ' + (c.href || '')));
    const h = [...document.querySelectorAll('h1,h2,h3')].map(e => ({ tag: e.tagName, t: e.innerText.trim().slice(0, 90), y: Math.round(e.getBoundingClientRect().top + scrollY) }));
    const iframes = [...document.querySelectorAll('iframe')].map(f => ({ src: (f.src || f.dataset.src || f.dataset.lazySrc || '').slice(0, 120), y: Math.round(f.getBoundingClientRect().top + scrollY), h: Math.round(f.getBoundingClientRect().height) }));
    const forms = [...document.querySelectorAll('form')].map(f => ({ id: f.id, cls: (f.className + '').slice(0, 60), y: Math.round(f.getBoundingClientRect().top + scrollY), h: Math.round(f.getBoundingClientRect().height) }));
    const txt = document.body.innerText;
    const precio = [...txt.matchAll(/[^\n]{0,80}(\d{2,3}\s?€|€\s?\d{2,3})[^\n]{0,80}/g)].map(m => m[0]).slice(0, 10);
    return { docH: document.documentElement.scrollHeight, vh: innerHeight, ctas, h, iframes, forms, precio, fold: txt.slice(0, 900) };
  });
  require('fs').writeFileSync(`${OUT}/../render_info.json`, JSON.stringify(info, null, 1));
  require('fs').writeFileSync(`${OUT}/../text.txt`, await p.evaluate(() => document.body.innerText));
  for (const [i, frac] of [[4, 0.12], [5, 0.3]]) { await p.evaluate(f => window.scrollTo({ top: document.documentElement.scrollHeight * f, behavior: 'instant' }), frac); await p.waitForTimeout(1200); await p.screenshot({ path: `${OUT}/0${i}_scroll_${Math.round(frac*100)}.png` }); }
  const last = info.h.find(x => /Reservar/.test(x.t));
  if (last) { await p.evaluate(y => window.scrollTo({ top: y - 10, behavior: 'instant' }), last.y); await p.waitForTimeout(2500); await p.screenshot({ path: `${OUT}/06_reservar.png` }); }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
