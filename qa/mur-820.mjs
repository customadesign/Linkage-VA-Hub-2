import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/mur-820/';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });

const num = (s) => parseFloat(String(s).replace(/[^0-9.]/g, ''));

let pass = true;
const check = (label, ok, detail = '') => {
  if (!ok) pass = false;
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${label}${detail ? ` (${detail})` : ''}`);
};

// Single context so sessionStorage persists across navigations within the "visit".
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(BASE, { waitUntil: 'networkidle' });

// Scroll the CTA band into view so IntersectionObserver fires.
await page.locator('.cta-media').scrollIntoViewIfNeeded();
await page.waitForTimeout(500);

// 1. Earnings dollar figure grows over ~3s.
const earn1 = num(await page.locator('[data-earnings]').innerText());
const cli1 = num(await page.locator('[data-clients]').innerText());
await page.waitForTimeout(3500);
const earn2 = num(await page.locator('[data-earnings]').innerText());
const cli2 = num(await page.locator('[data-clients]').innerText());
await page.screenshot({ path: `${OUT}home-after-3s.png` });

check('earnings starts at $324.50', Math.abs(earn1 - 324.5) < 5, `got ${earn1}`);
check('earnings increases over ~3s', earn2 > earn1, `${earn1} -> ${earn2}`);
check('clients counter starts >= 1000', cli1 >= 1000, `got ${cli1}`);
check('clients counter increases', cli2 > cli1, `${cli1} -> ${cli2}`);

// 2. Persist across navigation: go to another page, then back home.
await page.goto(`${BASE}/about`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.locator('.cta-media').scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
const cli3 = num(await page.locator('[data-clients]').innerText());
check('clients persists after navigation (no reset to 1000)', cli3 >= cli2, `before=${cli2} after-nav=${cli3}`);
await page.screenshot({ path: `${OUT}home-after-nav.png` });

// 3. prefers-reduced-motion: values stay static.
const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const rmPage = await rmCtx.newPage();
await rmPage.goto(BASE, { waitUntil: 'networkidle' });
await rmPage.locator('.cta-media').scrollIntoViewIfNeeded();
const rEarn1 = num(await rmPage.locator('[data-earnings]').innerText());
await rmPage.waitForTimeout(3000);
const rEarn2 = num(await rmPage.locator('[data-earnings]').innerText());
check('reduced-motion: earnings static', rEarn1 === rEarn2 && Math.abs(rEarn1 - 324.5) < 0.001, `${rEarn1} -> ${rEarn2}`);
await rmPage.screenshot({ path: `${OUT}reduced-motion.png` });

console.log(pass ? '\nALL CHECKS PASSED' : '\nQA FAILURES');
await browser.close();
process.exit(pass ? 0 : 1);
