import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/mur-821/';
fs.mkdirSync(OUT, { recursive: true });

// One VA per provider so the screenshots cover every embed path.
const cases = [
  { slug: 'va-5179', va: 'VA#5179', provider: 'loom', expect: 'loom.com/embed/' },
  { slug: 'va-2561', va: 'VA#2561', provider: 'youtube', expect: 'youtube.com/embed/' },
  { slug: 'va-0898', va: 'VA#0898', provider: 'youtube', expect: 'youtube.com/embed/' },
  { slug: 'va-8055', va: 'VA#8055', provider: 'vimeo', expect: 'player.vimeo.com/video/' },
  { slug: 'va-0347', va: 'VA#0347', provider: 'streamable', expect: 'streamable.com/e/' },
];

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const results = [];

for (const c of cases) {
  await page.goto(`${BASE}/va-profile/${c.slug}/`, { waitUntil: 'networkidle' });
  const hasSection = await page.locator('.pf-video h2:has-text("Introduction Video")').count();
  const iframeSrc = await page.locator('.pf-video-frame iframe').first().getAttribute('src').catch(() => null);
  const lazy = await page.locator('.pf-video-frame iframe').first().getAttribute('loading').catch(() => null);
  const allowFs = await page.locator('.pf-video-frame iframe').first().getAttribute('allowfullscreen').catch(() => null);
  const ok = hasSection > 0 && iframeSrc && iframeSrc.includes(c.expect);
  results.push({ ...c, hasSection: hasSection > 0, iframeSrc, lazy, allowFs: allowFs !== null, ok });
  await page.locator('.pf-video').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500); // let the embed iframe paint
  await page.locator('.pf-video').screenshot({ path: `${OUT}${c.slug}-${c.provider}.png` });
}

// Listing card play affordance
await page.goto(`${BASE}/find-a-virtual-assistant/`, { waitUntil: 'networkidle' });
const playBadges = await page.locator('.va-play').count();
await page.screenshot({ path: `${OUT}listing-play-badges.png`, fullPage: false });

console.log(JSON.stringify({ results, playBadges }, null, 2));
const allOk = results.every((r) => r.ok);
console.log(allOk ? 'ALL EMBEDS OK' : 'SOME EMBEDS FAILED');
await browser.close();
process.exit(allOk ? 0 : 1);
