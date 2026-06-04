// Deterministic frame capture: load film.html, step window.setT(t), screenshot each frame.
// Resumable: skips frames already on disk. JPEG for speed.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const FPS = 30;
const DUR = 15.9;
const N = Math.round(FPS * DUR);
const outDir = path.resolve('qa/mur-829/render/frames');
fs.mkdirSync(outDir, { recursive: true });

const fileUrl = 'file://' + path.resolve('qa/mur-829/render/film.html');
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox','--force-device-scale-factor=1','--hide-scrollbars'] });
const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.goto(fileUrl, { waitUntil: 'networkidle' });
await p.waitForFunction('window.__ready===true');
await p.waitForTimeout(250);

let done = 0;
for (let i = 0; i < N; i++) {
  const fp = path.join(outDir, `f${String(i).padStart(4,'0')}.jpg`);
  if (fs.existsSync(fp)) { done++; continue; }
  const t = i / FPS;
  await p.evaluate((tt) => window.setT(tt), t);
  await p.screenshot({ path: fp, type: 'jpeg', quality: 92, animations: 'disabled' });
  done++;
  if (done % 60 === 0) console.log('captured', done, '/', N);
}
await b.close();
console.log('DONE', done, '/', N, '->', outDir);
