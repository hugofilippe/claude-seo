const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  const net = [];
  p.on('requestfinished', r => { const u = r.url(); if (/mailerlite|mlcdn|substack/.test(u)) net.push('OK ' + u.slice(0, 120)); });
  p.on('requestfailed', r => { const u = r.url(); if (/mailerlite|mlcdn|substack/.test(u)) net.push('FAIL ' + u.slice(0, 120) + ' ' + (r.failure() || {}).errorText); });
  const swipe = async () => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 650 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: 350 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const overlays = () => p.evaluate(() => [...document.querySelectorAll('body *')].filter(el => {
    const cs = getComputedStyle(el); if (!['fixed'].includes(cs.position) || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect(); return r.width * r.height >= 2500 && r.bottom > 0 && r.top < innerHeight && !(el.parentElement && getComputedStyle(el.parentElement).position === 'fixed');
  }).map(el => { const r = el.getBoundingClientRect(); return { id: el.id, cls: (el.className + '').slice(0, 80), box: [r.x, r.y, r.width, r.height].map(Math.round), text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 200) }; }));
  await p.goto('https://hugofilippe.com/mujer-narcisista/', { waitUntil: 'load', timeout: 90000 });
  const timeline = [];
  const seen = new Set();
  const note = async (when) => { for (const o of await overlays()) { const k = o.id + o.cls; if (!seen.has(k)) { seen.add(k); timeline.push({ when, ...o }); await p.screenshot({ path: `${OUT}/popup_${seen.size}.png` }); } } };
  await p.waitForTimeout(3000); await note('carga+3s sin tocar');
  await swipe(); await p.waitForTimeout(2500); await note('primer toque');
  const acc = p.locator('.cmplz-accept').first(); if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(2000); }
  await note('tras aceptar cookies');
  for (let t = 0; t < 30; t++) {
    await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollBy({ top: Math.round(innerHeight * 0.7), behavior: 'instant' }); });
    await swipe(); await p.waitForTimeout(2000);
    const pct = await p.evaluate(() => Math.round(100 * scrollY / document.documentElement.scrollHeight));
    await note(`scroll ${pct}% (t≈${8 + 2 * t}s)`);
  }
  await p.waitForTimeout(15000); await note('espera final +15s');
  const iframes = await p.evaluate(() => [...document.querySelectorAll('iframe')].map(f => ({ src: (f.src || '').slice(0, 80), lazy: f.dataset.lazySrc ? 'pendiente' : 'cargado', box: [f.getBoundingClientRect().width, f.getBoundingClientRect().height].map(Math.round), y: Math.round(f.getBoundingClientRect().top + scrollY) })));
  const ml = await p.evaluate(() => ({ mlDefined: typeof window.ml, mlForms: document.querySelectorAll('[class*="ml-form"], [id*="mlb2"], .ml-embedded, [data-form]').length }));
  for (const [i, f] of iframes.entries()) if (/substack/.test(f.src)) { await p.evaluate(y => window.scrollTo({ top: y - 100, behavior: 'instant' }), f.y); await p.waitForTimeout(2500); await p.screenshot({ path: `${OUT}/substack_${i}.png` }); }
  const res = { timeline, iframes, ml, net: [...new Set(net)].slice(0, 25) };
  fs.writeFileSync(`${OUT}/popup_check.json`, JSON.stringify(res, null, 1));
  console.log(JSON.stringify(res, null, 1));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
