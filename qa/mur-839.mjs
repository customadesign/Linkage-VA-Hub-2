import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/mur-839/';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });

// Desktop hero
const desk = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await desk.goto(`${BASE}/payments`, { waitUntil: 'networkidle' });
await desk.waitForTimeout(1200);
const map = await desk.$('[data-pay-map]');
console.log('map present:', !!map);
const dotCount = await desk.$$eval('.pay-map__dots circle', (c) => c.length);
const arcCount = await desk.$$eval('.pay-map__comet', (c) => c.length);
const activeChip = await desk.$eval('.pay-ticker__chip.is-active', (e) => e.innerText.replace(/\s+/g, ' ').trim());
console.log('dots:', dotCount, 'comet arcs:', arcCount);
console.log('active chip:', activeChip);
await desk.locator('.pay-hero').screenshot({ path: `${OUT}desktop-hero.png` });

// Capture a couple of ticker rotations to confirm cycling
await desk.waitForTimeout(2800);
const chip2 = await desk.$eval('.pay-ticker__chip.is-active', (e) => e.innerText.replace(/\s+/g, ' ').trim());
console.log('chip after rotate:', chip2, '| rotated:', chip2 !== activeChip);

// Mobile hero
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mob.goto(`${BASE}/payments`, { waitUntil: 'networkidle' });
await mob.waitForTimeout(800);
await mob.locator('.pay-hero').screenshot({ path: `${OUT}mobile-hero.png` });
const tickerHidden = await mob.$eval('.pay-ticker', (e) => getComputedStyle(e).display === 'none').catch(() => null);
console.log('mobile ticker hidden (<480 hides, 390 -> true):', tickerHidden);

// Reduced motion fallback
const rm = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
await rm.goto(`${BASE}/payments`, { waitUntil: 'networkidle' });
await rm.waitForTimeout(800);
const cometOpacity = await rm.$eval('.pay-map__comet', (e) => getComputedStyle(e).opacity);
const rippleOpacity = await rm.$eval('.pay-ripple', (e) => getComputedStyle(e).opacity);
console.log('reduced-motion comet opacity (expect 0):', cometOpacity);
console.log('reduced-motion ripple opacity (expect 0):', rippleOpacity);
await rm.locator('.pay-hero').screenshot({ path: `${OUT}reduced-motion-hero.png` });

await browser.close();
console.log('DONE');
