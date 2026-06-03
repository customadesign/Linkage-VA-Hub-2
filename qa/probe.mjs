import { chromium } from 'playwright-core';
const route = process.argv[2] || '/sign-in';
const w = Number(process.argv[3] || 375);
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
const p = await ctx.newPage();
await p.goto('http://localhost:4321' + route, { waitUntil: 'load' });
await p.waitForTimeout(400);
const data = await p.evaluate((vw) => {
  const rows = [];
  for (const el of document.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 0.5 && r.width > 4) {
      const cs = getComputedStyle(el);
      rows.push({
        sel: el.tagName.toLowerCase() + (el.className && typeof el.className==='string' ? '.' + el.className.trim().split(/\s+/).slice(0,2).join('.') : ''),
        left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
        pad: cs.paddingLeft + '/' + cs.paddingRight, mw: cs.maxWidth, pos: cs.position, ws: cs.whiteSpace,
      });
    }
  }
  return { scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, rows: rows.slice(0, 14) };
}, w);
console.log('vw', w, 'scrollW', data.scrollW, 'clientW', data.clientW);
for (const r of data.rows) console.log(`${r.right.toString().padStart(4)} L${r.left} W${r.w} ${r.sel}  pad=${r.pad} mw=${r.mw} pos=${r.pos} ws=${r.ws}`);
await b.close();
