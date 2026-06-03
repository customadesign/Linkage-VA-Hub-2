import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/';
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ['01-homepage', '/'],
  ['02-sign-in', '/sign-in'],
  ['03-post-a-job', '/post-a-job'],
  ['04-business-intake', '/business-intake'],
  ['05-apply-as-va', '/apply-as-va'],
  ['06-start-training', '/start-training'],
  ['07-find-a-job', '/find-a-job'],
  ['08-find-a-virtual-assistant', '/find-a-virtual-assistant'],
  ['09-view-profile', '/va-profile'],
  ['10-work-history', '/va-profile/work-history'],
  ['11-reviews', '/va-profile/reviews'],
  ['12-certificate', '/va-profile/certificate'],
  ['13-job-description', '/job/social-media-manager'],
  ['14-job-seekers', '/job-seekers'],
  ['15-employer', '/employer'],
];

const WIDTHS = [375, 414, 768, 1024, 1920];
const onlyWidth = process.argv[2] ? Number(process.argv[2]) : null;
const onlyPage = process.argv[3] || null;

const audit = async (page) => page.evaluate(() => {
  const out = { overflow: null, smallTaps: [], imgNoAlt: [], inputsNoLabel: [], h1: 0, headingOrder: [] };
  const de = document.documentElement;
  out.overflow = de.scrollWidth > de.clientWidth ? de.scrollWidth - de.clientWidth : 0;
  // find elements wider than viewport
  out.wideEls = [];
  if (out.overflow > 0) {
    const vw = de.clientWidth;
    for (const el of document.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && r.width <= vw + 200) {
        out.wideEls.push(`${el.tagName.toLowerCase()}${el.className?'.'+String(el.className).split(' ').slice(0,2).join('.'):''} right=${Math.round(r.right)}`);
        if (out.wideEls.length >= 8) break;
      }
    }
  }
  // tap targets: links/buttons in viewport
  for (const el of document.querySelectorAll('a, button, input[type=submit], input[type=button], [role=button]')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const txt = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 24);
    if ((r.height < 44 || r.width < 44) && r.height > 0) {
      out.smallTaps.push(`${el.tagName.toLowerCase()}[${txt}] ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
  }
  out.smallTaps = [...new Set(out.smallTaps)].slice(0, 15);
  // images without alt
  for (const img of document.querySelectorAll('img')) {
    if (!img.hasAttribute('alt')) out.imgNoAlt.push(img.getAttribute('src') || '(no src)');
  }
  out.imgNoAlt = out.imgNoAlt.slice(0, 10);
  // inputs without label
  for (const inp of document.querySelectorAll('input:not([type=hidden]), select, textarea')) {
    const id = inp.id;
    const hasLabel = (id && document.querySelector(`label[for="${id}"]`)) || inp.getAttribute('aria-label') || inp.closest('label');
    if (!hasLabel) out.inputsNoLabel.push(`${inp.tagName.toLowerCase()}[${inp.name||inp.id||inp.type||'?'}]`);
  }
  out.inputsNoLabel = [...new Set(out.inputsNoLabel)].slice(0, 12);
  // headings
  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')];
  out.h1 = hs.filter(h => h.tagName === 'H1').length;
  out.headingOrder = hs.slice(0, 30).map(h => Number(h.tagName[1]));
  return out;
});

const headingJumps = (order) => {
  const jumps = [];
  for (let i = 1; i < order.length; i++) if (order[i] - order[i-1] > 1) jumps.push(`${order[i-1]}->${order[i]}`);
  return jumps;
};

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--hide-scrollbars'] });
const report = {};
for (const [name, route] of PAGES) {
  if (onlyPage && name !== onlyPage) continue;
  report[name] = {};
  for (const w of WIDTHS) {
    if (onlyWidth && w !== onlyWidth) continue;
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errs.push('console:' + m.text()); });
    let res;
    try {
      res = await page.goto(`${BASE}${route}`, { waitUntil: 'load', timeout: 25000 });
      await page.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {});
    } catch (e) { report[name][w] = { error: String(e) }; await ctx.close(); continue; }
    await page.waitForTimeout(300);
    const a = await audit(page);
    a.httpStatus = res ? res.status() : 0;
    a.jsErrors = errs.slice(0, 5);
    a.headingJumps = headingJumps(a.headingOrder);
    report[name][w] = a;
    if (w === 1920 || w === 375) {
      await page.screenshot({ path: `${OUT}${name}-${w}.png`, fullPage: true });
    }
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync('/Volumes/Extreme SSD/Linkage New/qa/report.json', JSON.stringify(report, null, 2));
// print summary
for (const [name, widths] of Object.entries(report)) {
  for (const [w, r] of Object.entries(widths)) {
    if (r.error) { console.log(`FAIL ${name} @${w}: ${r.error}`); continue; }
    const flags = [];
    if (r.httpStatus !== 200) flags.push(`http=${r.httpStatus}`);
    if (r.overflow) flags.push(`OVERFLOW=${r.overflow}px [${(r.wideEls||[]).join(' | ')}]`);
    if (r.smallTaps?.length) flags.push(`taps<44:${r.smallTaps.length} [${r.smallTaps.slice(0,5).join(', ')}]`);
    if (r.imgNoAlt?.length) flags.push(`noAlt:${r.imgNoAlt.length}`);
    if (r.inputsNoLabel?.length) flags.push(`noLabel:${r.inputsNoLabel.length} [${r.inputsNoLabel.join(',')}]`);
    if (r.h1 !== 1) flags.push(`h1=${r.h1}`);
    if (r.headingJumps?.length) flags.push(`hJump:[${r.headingJumps.join(',')}]`);
    if (r.jsErrors?.length) flags.push(`jsErr:${r.jsErrors.length}`);
    console.log(`${flags.length ? 'FLAG' : ' ok '} ${name} @${w} ${flags.join('  ')}`);
  }
}
console.log('\nReport: qa/report.json  Shots: qa/shots/');
