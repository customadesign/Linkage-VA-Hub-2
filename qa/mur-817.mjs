// MUR-817 QA: working footer currency dropdown + PHP geo-default.
// Verifies: dropdown opens, PHP selectable, assessment prices convert,
// choice persists across navigation, simulated PH visitor defaults to PHP.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/mur-817/';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });
let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${name}`);
  if (!ok) failures++;
};

async function firstPrice(page) {
  return page.$eval('[data-usd]', (el) => el.textContent.trim());
}

// ── 1. Default (non-PH) visitor sees USD; dropdown works; PHP converts ──────
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    timezoneId: 'America/New_York',
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/course-catalog`, { waitUntil: 'networkidle' });

  const usdPrice = await firstPrice(page);
  check('US visitor default price is USD ($)', usdPrice.startsWith('$'));
  await page.screenshot({ path: `${OUT}catalog-usd.png` });

  // Footer dropdown is closed initially, opens on click.
  await page.locator('[data-currency-dd]').scrollIntoViewIfNeeded();
  const menu = page.locator('.selector-menu');
  check('menu hidden before click', await menu.isHidden());
  await page.click('[data-currency-toggle]');
  check('menu visible after click', await menu.isVisible());
  const options = await page.$$eval('[data-currency-code]', (els) =>
    els.map((e) => e.getAttribute('data-currency-code'))
  );
  check('menu offers USD + PHP', options.includes('USD') && options.includes('PHP'));
  await page.screenshot({ path: `${OUT}dropdown-open.png` });

  // Select PHP → prices convert, label updates.
  await page.click('[data-currency-code="PHP"]');
  await page.waitForTimeout(150);
  const phpPrice = await firstPrice(page);
  check('price converts to PHP (₱) after select', phpPrice.startsWith('₱'));
  const label = await page.$eval('[data-currency-label]', (e) => e.textContent.trim());
  check('footer label reflects PHP', label.includes('PHP'));
  await page.screenshot({ path: `${OUT}catalog-php.png` });

  // "Free" stays "Free" in PHP.
  const freeStays = await page.evaluate(() =>
    [...document.querySelectorAll('.cc-price.cc-free')].every(
      (e) => e.textContent.trim() === 'Free'
    )
  );
  check('Free stays Free in PHP', freeStays);

  // Persistence across navigation.
  await page.goto(`${BASE}/course-catalog`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
  const afterNav = await firstPrice(page);
  check('PHP choice persists across navigation', afterNav.startsWith('₱'));

  await ctx.close();
}

// ── 2. Simulated PH visitor defaults to PHP (no prior selection) ────────────
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    timezoneId: 'Asia/Manila',
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/course-catalog`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
  const phPrice = await firstPrice(page);
  check('PH (Asia/Manila) visitor defaults to PHP (₱)', phPrice.startsWith('₱'));
  const label = await page.$eval('[data-currency-label]', (e) => e.textContent.trim());
  check('PH visitor footer label is PHP', label.includes('PHP'));
  await page.screenshot({ path: `${OUT}mobile-ph-default.png`, fullPage: true });

  // Detail page also converts.
  await page.goto(`${BASE}/course-catalog/executive-assistant-certification`, {
    waitUntil: 'networkidle',
  });
  await page.waitForTimeout(150);
  const detail = await page.$eval('.ad-price', (e) => e.textContent.trim());
  check('detail page price is PHP for PH visitor', detail.startsWith('₱'));

  await ctx.close();
}

await browser.close();
console.log(failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
