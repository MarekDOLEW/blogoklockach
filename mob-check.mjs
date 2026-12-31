import pw from '/opt/node-tools/node_modules/playwright/index.js'; const { chromium, devices } = pw;
const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 7'] }); const p = await ctx.newPage();
const slug = 'ponad-160-nowosci-lego-w-styczniu-2027-przewodnik-dla-dzieci';
await p.goto('https://tylkoklocki.pl/artykuly/' + slug + '/', { waitUntil: 'networkidle' });
const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const out = []; for (const el of document.querySelectorAll('body *')) { const rc = el.getBoundingClientRect(); if (rc.right > W + 1 || rc.left < -1) { const cs = getComputedStyle(el); out.push([Math.round(rc.left), Math.round(rc.right), el.tagName.toLowerCase() + '.' + [...el.classList].join('.'), cs.whiteSpace, (el.textContent || '').trim().slice(0, 40)]); } } return { W, sw: document.documentElement.scrollWidth, out: out.slice(0, 25) }; });
console.log(JSON.stringify(r, null, 1));
await p.screenshot({ path: 'mob-przed.png', fullPage: false });
await b.close();
