// MUR-819 QA: promo video lives in the hero, directly after the meta row,
// and video-less course pages render no empty video container.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:4321';
const OUT = '/Volumes/Extreme SSD/Linkage New/qa/shots/mur-819/';
fs.mkdirSync(OUT, { recursive: true });

const WITH_VIDEO = '/course-catalog/general-va-fundamentals';
const WITHOUT_VIDEO = '/course-catalog/executive-assistant-certification';

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium' });
let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${name}`);
  if (!ok) failures++;
};

// --- Page WITH video: element order in the hero ---
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desk.goto(BASE + WITH_VIDEO, { waitUntil: 'networkidle' });

const layout = await desk.evaluate(() => {
  const main = document.querySelector('.ad-hero-main');
  const quick = main?.querySelector('.ad-quickfacts');
  const video = document.querySelector('.ad-video');
  return {
    videoExists: !!video,
    videoInHero: !!(video && main && main.contains(video)),
    videoNotInContent: !document.querySelector('.ad-content .ad-video'),
    // .ad-video is the element immediately following the meta row
    rightAfterMeta: !!(quick && quick.nextElementSibling === video),
    hasVideoTag: !!document.querySelector('.ad-video video source[src$="general-va-fundamentals-promo.mp4"]'),
  };
});
check('video element exists on General VA Fundamentals', layout.videoExists);
check('video is inside the hero (.ad-hero-main)', layout.videoInHero);
check('video is NOT in the body .ad-content block', layout.videoNotInContent);
check('video renders directly after the meta row (.ad-quickfacts)', layout.rightAfterMeta);
check('video <source> points at the promo mp4', layout.hasVideoTag);

await desk.screenshot({ path: `${OUT}desktop-with-video.png` });

const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mob.goto(BASE + WITH_VIDEO, { waitUntil: 'networkidle' });
await mob.screenshot({ path: `${OUT}mobile-with-video.png`, fullPage: true });

// --- Page WITHOUT video: no empty container ---
const desk2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desk2.goto(BASE + WITHOUT_VIDEO, { waitUntil: 'networkidle' });
const noVideo = await desk2.evaluate(() => document.querySelectorAll('.ad-video').length === 0);
check('video-less page renders NO .ad-video container', noVideo);
await desk2.screenshot({ path: `${OUT}desktop-no-video.png` });

await browser.close();
console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
