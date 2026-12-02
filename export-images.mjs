import { chromium } from 'playwright';

const LIVE = 'https://lewzforwardformen.com/forward-for-men.html';
const OUT  = 'C:/Users/rober/Desktop';

const browser = await chromium.launch();

/* ── 1. 9:16 Thank You card ─────────────────────────────────────────
   Card renders at min(400px, 85vw). At viewport 600px → 400px wide.
   deviceScaleFactor 3 → output 1200 × 2133px (true 9:16, story-ready)
   ─────────────────────────────────────────────────────────────────── */
{
  const ctx  = await browser.newContext({ deviceScaleFactor: 3, viewport: { width: 600, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(LIVE, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(() =>
    document.querySelectorAll('.anim, .hero-anim').forEach(el => el.classList.add('in'))
  );
  await page.waitForTimeout(900);
  const card = await page.$('.ty-card');
  await card.screenshot({ path: `${OUT}/lewz-thankyou-9x16.png` });
  console.log('✓ lewz-thankyou-9x16.png  (1200 × 2133 px, 9:16)');
  await ctx.close();
}

/* ── 2. Hero achievement / donations badge ───────────────────────────
   Desktop viewport, deviceScaleFactor 3 → crisp high-res crop
   ─────────────────────────────────────────────────────────────────── */
{
  const ctx  = await browser.newContext({ deviceScaleFactor: 3, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(LIVE, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(() =>
    document.querySelectorAll('.anim, .hero-anim').forEach(el => el.classList.add('in'))
  );
  await page.waitForTimeout(900);
  const badge = await page.$('.hero-achievement');
  await badge.screenshot({ path: `${OUT}/lewz-donations-badge.png` });
  console.log('✓ lewz-donations-badge.png');
  await ctx.close();
}

await browser.close();
console.log('\nBoth images saved to your Desktop.');
