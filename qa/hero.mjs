import { chromium } from 'playwright-core';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/hero/';
import fs from 'node:fs'; fs.mkdirSync(OUT, { recursive: true });
const pages = [['01-homepage','/'],['08-fav','/find-a-virtual-assistant'],['02-signin','/sign-in'],['13-job','/job/social-media-manager'],['09-profile','/va-profile'],['07-findjob','/find-a-job']];
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox','--hide-scrollbars'] });
for (const [n, r] of pages) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4321' + r, { waitUntil: 'load' });
  await p.waitForTimeout(500);
  await p.screenshot({ path: OUT + n + '.png' }); // viewport only
  await ctx.close();
}
await b.close();
console.log('done');
