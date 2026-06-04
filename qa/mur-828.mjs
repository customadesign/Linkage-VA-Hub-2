import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
await page.goto('http://localhost:4321/course-catalog/ai-tools-for-vas', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const v = await page.$('video');
if (v) {
  await v.scrollIntoViewIfNeeded();
  const info = await v.evaluate((el) => ({ poster: el.poster, src: el.querySelector('source')?.src, w: el.videoWidth, h: el.videoHeight }));
  console.log('VIDEO', JSON.stringify(info));
}
await page.waitForTimeout(800);
await page.screenshot({ path: 'qa/shots/mur-828-course-page.png', fullPage: false });
console.log('shot saved');
await browser.close();
