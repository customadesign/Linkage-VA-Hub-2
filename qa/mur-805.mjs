import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/mur-805/';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });

// Desktop: hover each dropdown trigger, capture order
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desk.goto(BASE, { waitUntil: 'networkidle' });
const triggers = await desk.$$('.primary-nav .nav-trigger');
const deskOrders = {};
for (const t of triggers) {
  const label = (await t.innerText()).trim();
  await t.hover();
  await desk.waitForTimeout(300);
  const items = await t.evaluateHandle((el) => el.closest('.nav-item'));
  const links = await items.evaluate((li) =>
    [...li.querySelectorAll('.dropdown a')].map((a) => a.innerText.trim())
  );
  deskOrders[label] = links;
  await desk.screenshot({ path: `${OUT}desktop-${label.replace(/\s+/g, '-')}.png` });
}

// Mobile: open menu, expand each <details>, capture order
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mob.goto(BASE, { waitUntil: 'networkidle' });
await mob.click('.menu-toggle');
await mob.waitForTimeout(300);
const mobOrders = {};
const details = await mob.$$('.mobile-menu details');
for (const d of details) {
  await d.evaluate((el) => (el.open = true));
}
await mob.waitForTimeout(200);
for (const d of details) {
  const summary = (await d.$eval('summary', (s) => s.innerText.trim()));
  const links = await d.$$eval('a', (as) => as.map((a) => a.innerText.trim()));
  mobOrders[summary] = links;
}
await mob.screenshot({ path: `${OUT}mobile-menu.png`, fullPage: true });

console.log('DESKTOP:', JSON.stringify(deskOrders, null, 2));
console.log('MOBILE:', JSON.stringify(mobOrders, null, 2));

const isSorted = (arr) =>
  arr.every((v, i) => i === 0 || arr[i - 1].localeCompare(v) <= 0);
let allOk = true;
for (const [k, v] of Object.entries(deskOrders)) {
  const ok = isSorted(v);
  if (!ok) allOk = false;
  console.log(`desktop ${k}: ${ok ? 'SORTED' : 'NOT SORTED'}`);
}
for (const [k, v] of Object.entries(mobOrders)) {
  const ok = isSorted(v);
  if (!ok) allOk = false;
  console.log(`mobile ${k}: ${ok ? 'SORTED' : 'NOT SORTED'}`);
}
console.log(allOk ? 'ALL DROPDOWNS SORTED' : 'SORT FAILURE');

await browser.close();
