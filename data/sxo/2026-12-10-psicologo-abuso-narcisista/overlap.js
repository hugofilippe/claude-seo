const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  for (const dev of ['iPhone 13', 'Desktop Chrome']) {
    const ctx = await b.newContext({ ...devices[dev] }); const p = await ctx.newPage();
    await p.goto('https://hugofilippe.com/psicologo-abuso-narcisista/', { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => { const g = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), pos: getComputedStyle(e).position }; };
      return { logo: g('.custom-logo-link img, .site-logo-img img'), header: g('#masthead'), h1: g('h1'), dateMod: (document.querySelector('meta[property="article:modified_time"]') || {}).content || null }; });
    console.log(dev, JSON.stringify(r)); await ctx.close();
  }
  await b.close();
})();
