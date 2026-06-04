import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
const ts = (process.argv[2] || '2,6,9,12,14.2,15.3').split(',').map(Number);
const outDir = path.resolve('qa/mur-829/render/samples');
fs.mkdirSync(outDir, { recursive: true });
const fileUrl = 'file://' + path.resolve('qa/mur-829/render/film.html');
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox','--force-device-scale-factor=1'] });
const p = await (await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:1 })).newPage();
await p.goto(fileUrl, { waitUntil:'networkidle' });
await p.waitForFunction('window.__ready===true');
await p.waitForTimeout(300);
for (const t of ts){ await p.evaluate(tt=>window.setT(tt), t);
  await p.screenshot({ path: path.join(outDir, `t${t}.png`) }); console.log('shot t=',t); }
await b.close();
