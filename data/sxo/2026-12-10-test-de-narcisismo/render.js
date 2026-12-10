const { chromium, devices } = require('playwright');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const res = {};
  for (const mode of ['sin_interaccion', 'con_interaccion']) {
    const ctx = await b.newContext({ ...devices['iPhone 13'] });
    const p = await ctx.newPage();
    await p.goto('https://hugofilippe.com/test-de-narcisismo/', { waitUntil: 'load', timeout: 90000 });
    await p.waitForTimeout(2000);
    if (mode === 'con_interaccion') {
      const cdp = await ctx.newCDPSession(p);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 650 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: 640 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await p.waitForTimeout(3000);
      const acc = p.locator('.cmplz-accept').first(); if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(1500); }
    } else await p.waitForTimeout(8000);
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await p.screenshot({ path: `${OUT}/${mode}_pantalla1.png` });
    const info = await p.evaluate(() => {
      const f = document.querySelector('.ffc_conv_form, .ff_conv_app, [class*="ffc_"], .fluentform');
      const r = f ? f.getBoundingClientRect() : null;
      const q = document.querySelector('.ffc_question, .f-text, .question-title, [class*="question"]');
      return { formFound: !!f, formCls: f ? (f.className + '').slice(0, 80) : null, formY: r ? Math.round(r.top + scrollY) : null, formH: r ? Math.round(r.height) : null,
        firstQuestion: q ? (q.innerText || '').trim().slice(0, 140) : null, docH: document.documentElement.scrollHeight, vh: innerHeight };
    });
    if (info.formY != null) { await p.evaluate(y => window.scrollTo({ top: y - 20, behavior: 'instant' }), info.formY); await p.waitForTimeout(1500); await p.screenshot({ path: `${OUT}/${mode}_formulario.png` }); }
    res[mode] = info;
    await ctx.close();
  }
  console.log(JSON.stringify(res, null, 1));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
