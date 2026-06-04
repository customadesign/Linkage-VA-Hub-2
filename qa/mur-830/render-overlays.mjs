import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const html = 'file://' + path.join(dir, 'overlay.html');
const outDir = path.join(dir, 'ov');
fs.mkdirSync(outDir, { recursive: true });

const beats = [
  { id: 'A1', layout: 'title', eyebrow: 'MASTER THE HELPDESK', title: 'Customer Support|Specialist' },
  { id: 'A2', layout: 'title', eyebrow: "WHAT YOU'LL MASTER", title: 'Ticket Triage · Live Chat|& SLA Discipline' },
  { id: 'B1', layout: 'title', eyebrow: 'MINTED ON POLYGON', title: 'NFT Certificate', subtitle: 'Tamper-proof · Valid 2 years' },
  { id: 'c1', layout: 'caption', caption: 'Customer Support Specialist' },
  { id: 'c2', layout: 'caption', caption: 'Master ticket triage,' },
  { id: 'c3', layout: 'caption', caption: 'live chat, and SLA discipline.' },
  { id: 'c4', layout: 'caption', caption: 'Five modules,' },
  { id: 'c5', layout: 'caption', caption: 'then a live-chat & ticket simulation.' },
  { id: 'c6', layout: 'caption', caption: 'Pass to mint your certificate' },
  { id: 'c7', layout: 'caption', caption: 'on the Polygon blockchain —' },
  { id: 'c8', layout: 'caption', caption: 'tamper-proof, valid two years.' },
];

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--force-color-profile=srgb'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
for (const b of beats) {
  await page.goto(html + '#' + encodeURIComponent(JSON.stringify(b)), { waitUntil: 'networkidle' });
  await page.waitForTimeout(120);
  await page.screenshot({ path: path.join(outDir, b.id + '.png'), omitBackground: true, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
  console.log('wrote', b.id);
}
await browser.close();
