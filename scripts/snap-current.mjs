// Screenshot hero with error logging
import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(['pageerror', e.message.slice(0, 250)]));
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push([m.type(), m.text().slice(0, 200)]); });

try {
  await page.goto('http://localhost:4326/es/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(5000);
  // Force a smooth scroll into the climbing section
  await page.evaluate(() => {
    const s = document.querySelector('.section-2');
    if (s) s.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await page.waitForTimeout(4000);
  await page.screenshot({
    path: 'C:/dgd-v2/scripts/character-candidates/AFTER-climbing-full.png',
    fullPage: false,
    timeout: 15000
  });
  console.log('Saved screenshot');
} catch (e) {
  console.log('Screenshot error:', e.message);
}

console.log('\nErrors captured:');
for (const [t, m] of errors) console.log(' ', t, m);

await browser.close();
