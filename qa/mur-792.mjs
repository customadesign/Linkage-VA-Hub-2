import { chromium } from 'playwright-core';

const BASE = 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox', '--hide-scrollbars'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 1200 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errs.push('console:' + m.text()); });

await page.goto(`${BASE}/find-a-virtual-assistant`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);

const stat = await page.evaluate(() => {
  const cards = [...document.querySelectorAll('[data-listing-item]')];
  const visible = cards.filter((c) => c.style.display !== 'none' && !c.hidden);
  const pag = document.querySelector('[data-listing-pagination]');
  const pageBtns = pag ? [...pag.querySelectorAll('.page-num')].map((b) => b.textContent) : [];
  const bio = visible[0]?.querySelector('.va-bio');
  const readmore = visible[0]?.querySelector('.va-readmore');
  // footer-alignment check across a row (first 3 cards)
  const tops = visible.slice(0, 3).map((c) => Math.round(c.querySelector('.va-actions').getBoundingClientRect().top));
  return {
    totalCards: cards.length,
    visibleCount: visible.length,
    pagHidden: pag?.hidden,
    pageButtons: pageBtns,
    bioClamped: bio ? bio.scrollHeight > bio.clientHeight : null,
    bioClientH: bio?.clientHeight,
    readmoreHref: readmore?.getAttribute('href'),
    dataTextHasBio: visible[0]?.dataset.text?.length,
    actionTops: tops,
  };
});
console.log('STAT', JSON.stringify(stat, null, 2));

await page.screenshot({ path: `${OUT}mur-792-page1-1280.png`, fullPage: true });

// go to page 2 to confirm pagination works
const nextBtn = await page.$('[data-page="2"]');
if (nextBtn) {
  await nextBtn.click();
  await page.waitForTimeout(500);
  const url = page.url();
  const p2 = await page.evaluate(() => {
    const visible = [...document.querySelectorAll('[data-listing-item]')].filter((c) => c.style.display !== 'none' && !c.hidden);
    return { visibleCount: visible.length };
  });
  console.log('PAGE2', JSON.stringify(p2), url);
  await page.screenshot({ path: `${OUT}mur-792-page2-1280.png`, fullPage: true });
}

console.log('JSERRORS', errs.slice(0, 5));
await browser.close();
