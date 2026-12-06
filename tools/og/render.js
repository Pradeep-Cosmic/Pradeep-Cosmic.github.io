// Renders the 1200 x 630 link preview images into assets/og/ from tools/og/cards.json.
// cards.json is written by tools/build_pages.py. Run from the repository root:
//   python3 tools/build_pages.py && node tools/og/render.js
// Needs Playwright (npm i playwright, then npx playwright install chromium).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const cards = JSON.parse(fs.readFileSync(path.join(__dirname, 'cards.json'), 'utf8'));
const only = process.argv[2];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const c of cards) {
    if (only && c.slug !== only) continue;
    await page.goto('file://' + path.join(__dirname, 'card.html'));
    const imgs = c.imgs.map(u => 'file://' + path.join(ROOT, u));
    await page.evaluate(card => draw(card), { ...c, imgs });
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
    const out = path.join(ROOT, 'assets/og', c.slug + '.jpg');
    await page.screenshot({ path: out, type: 'jpeg', quality: 86 });
    console.log(out.replace(ROOT + '/', ''), Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  await browser.close();
})();
