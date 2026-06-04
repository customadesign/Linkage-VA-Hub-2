// Capture the deterministic timeline.html frame-by-frame, then encode with VO.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30;
const DUR = 16.5;
const N = Math.round(FPS * DUR);
const framesDir = path.join(dir, 'frames');
fs.rmSync(framesDir, { recursive: true, force: true });
fs.mkdirSync(framesDir, { recursive: true });

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--force-color-profile=srgb'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(dir, 'timeline.html'), { waitUntil: 'networkidle' });
await page.waitForFunction('window.__ready === true');
// ensure all imgs decoded
await page.evaluate(async () => { await Promise.all([...document.images].map(i => i.decode().catch(()=>{}))); });
await page.waitForTimeout(120);

for (let f = 0; f < N; f++) {
  const t = f / FPS;
  await page.evaluate((tt) => window.setTime(tt), t);
  await page.screenshot({ path: path.join(framesDir, `f${String(f).padStart(4,'0')}.png`), clip: { x:0, y:0, width:1920, height:1080 } });
  if (f % 30 === 0) console.log('frame', f, '/', N);
}
await browser.close();
console.log('captured', N, 'frames');

const out = path.join(dir, 'gen', 'promo.mp4');
execFileSync('ffmpeg', [
  '-y',
  '-framerate', String(FPS), '-i', path.join(framesDir, 'f%04d.png'),
  '-i', path.join(dir, 'gen', 'vo.mp3'),
  '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
  '-c:a', 'aac', '-b:a', '192k',
  '-shortest', '-movflags', '+faststart',
  '-r', String(FPS),
  out,
], { stdio: 'inherit' });
console.log('WROTE', out);
