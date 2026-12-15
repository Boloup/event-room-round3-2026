import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/Users/mac/Documents/教程图/event-room-progress-html/node_modules/playwright');

const root = '/Users/mac/Documents/教程图/room-event-round-3';
const outDir = path.join(root, 'output');
const dlDir = '/Users/mac/Downloads';
const artifactDir = '/Users/mac/.gemini/antigravity/brain/629ee0de-a566-4f0d-97e0-368b2802b4fa';
fs.mkdirSync(outDir, { recursive: true });

const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  const p = path.join(root, 'shared/assets', path.basename((req.url || '').split('?')[0]));
  if (!fs.existsSync(p)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': mime[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const FLAGS = {
  nepal: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 2 L19 10.5 L10 10.5 L20 21.5 L4 21.5 Z" fill="#DC143C" stroke="#003893" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.6" cy="8.2" r="1.5" fill="#fff"/><circle cx="9.2" cy="16.8" r="2.2" fill="#fff"/></svg>`,
  nigeria: `<svg width="22" height="15" viewBox="0 0 24 16"><rect width="24" height="16" rx="3" fill="#fff"/><rect width="8" height="16" rx="2" fill="#008751"/><rect x="16" width="8" height="16" rx="2" fill="#008751"/></svg>`,
  others: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#ffd86b" stroke-width="1.8" fill="rgba(56,189,248,0.18)"/><ellipse cx="12" cy="12" rx="4.6" ry="9.5" stroke="#7dd3fc" stroke-width="1.5"/><path d="M2.8 9h18.4M2.8 15h18.4" stroke="#7dd3fc" stroke-width="1.4"/></svg>`
};

const regions = [
  { key: 'nepal', label: 'NEPAL', maxUsd: 30 },
  { key: 'nigeria', label: 'NIGERIA', maxUsd: 20 },
  { key: 'others', label: 'OTHER REGIONS', maxUsd: 20 },
];

const renderHtml = r => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
@font-face {
  font-family: 'Montserrat';
  src: url('${base}/montserrat-semibold.ttf') format('truetype');
  font-weight: 600 900;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: 627px;
  height: 627px;
  overflow: hidden;
  font-family: 'Avenir Next', 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #fff;
  background:
    radial-gradient(ellipse 75% 42% at 15% 0%, rgba(20, 241, 201, 0.28), transparent 68%),
    radial-gradient(ellipse 75% 42% at 85% 0%, rgba(34, 211, 238, 0.24), transparent 68%),
    radial-gradient(ellipse 70% 45% at 50% 56%, rgba(255, 208, 74, 0.14), transparent 72%),
    linear-gradient(175deg, #051a34 0%, #031124 55%, #020a16 100%);
}
.canvas {
  position: relative;
  width: 627px;
  height: 627px;
  padding: 22px 24px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.canvas::before {
  content: '';
  position: absolute;
  inset: 9px;
  border-radius: 26px;
  border: 1.5px solid rgba(255, 208, 74, 0.36);
  pointer-events: none;
}
.mast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
}
.brand {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-weight: 900;
  font-style: italic;
  font-size: 27px;
  letter-spacing: -0.8px;
  text-shadow: 0 3px 12px rgba(0,0,0,0.55);
}
.brand-go {
  position: relative;
  background: linear-gradient(180deg, #fff3aa 0%, #ffc93c 55%, #f59417 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.brand-go svg {
  position: absolute;
  left: -1px;
  bottom: -4px;
  width: 40px;
  height: 9px;
}
.mast-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.region-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px 6px 10px;
  border-radius: 999px;
  border: 1.5px solid rgba(56, 189, 248, 0.72);
  background: rgba(5, 30, 58, 0.9);
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.9px;
}
.r3-badge {
  padding: 6px 14px;
  border-radius: 999px;
  background: linear-gradient(90deg, #ffd45c, #ff9f1a);
  color: #041428;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.9px;
}

.hero {
  text-align: center;
  position: relative;
  z-index: 2;
}
.date-pill {
  display: inline-block;
  padding: 4px 15px;
  border-radius: 999px;
  border: 1px solid rgba(20, 241, 201, 0.55);
  background: rgba(8, 37, 66, 0.88);
  color: #8bfce8;
  font-size: 11.5px;
  font-weight: 850;
  letter-spacing: 1.5px;
  margin-bottom: 6px;
}
.hero h1 {
  font-family: 'Avenir Next Condensed', 'Avenir Next', 'Montserrat', sans-serif;
  font-size: 50px;
  font-weight: 900;
  font-style: italic;
  line-height: 0.96;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.65);
}
.hero h1 .gold {
  background: linear-gradient(180deg, #fff6bf 0%, #ffd04a 52%, #f59e0b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stage-wrap {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 186px;
  border-radius: 20px;
  overflow: hidden;
  border: 1.8px solid rgba(255, 208, 74, 0.52);
  box-shadow: 0 14px 32px rgba(0, 8, 22, 0.72), 0 0 26px rgba(20, 241, 201, 0.2);
}
.stage-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 36%;
  display: block;
}
.stage-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(3,16,34,0.04) 0%, rgba(3,16,34,0.16) 65%, rgba(3,16,34,0.58) 100%);
}
.float-left, .float-right {
  position: absolute;
  bottom: 10px;
  z-index: 3;
}
.float-left { left: 12px; }
.float-right { right: 12px; }
.prop-badge {
  width: 60px;
  height: 60px;
  border-radius: 15px;
  background: rgba(4, 19, 40, 0.84);
  border: 1.5px solid rgba(255, 208, 74, 0.65);
  display: grid;
  place-items: center;
  backdrop-filter: blur(6px);
  box-shadow: 0 8px 18px rgba(0,0,0,0.55);
}
.prop-badge img {
  width: 46px;
  height: 46px;
  object-fit: contain;
}

.boom-bar {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 18px;
  background: linear-gradient(95deg, #ffe478 0%, #ffb829 48%, #14f1c9 100%);
  border: 2px solid rgba(255, 250, 214, 0.94);
  box-shadow: 0 10px 28px rgba(255, 196, 48, 0.44), 0 0 24px rgba(20, 241, 201, 0.34);
  color: #031528;
  text-align: center;
}
.boom-cell b {
  display: block;
  font-family: 'Avenir Next Condensed', 'Avenir Next', 'Montserrat', sans-serif;
  font-size: 30px;
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  color: #031528;
}
.boom-cell span {
  display: block;
  margin-top: 2px;
  font-size: 11.5px;
  font-weight: 900;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #05223d;
}
.boom-div {
  width: 2.5px;
  height: 40px;
  border-radius: 2px;
  background: rgba(3, 21, 40, 0.28);
}

.adv-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  position: relative;
  z-index: 2;
}
.adv-card {
  padding: 10px 8px;
  border-radius: 15px;
  text-align: center;
  background: linear-gradient(155deg, rgba(10, 40, 74, 0.92), rgba(4, 18, 38, 0.96));
  border: 1.4px solid rgba(34, 211, 238, 0.42);
}
.adv-card.gold {
  border-color: rgba(255, 208, 74, 0.68);
  background: linear-gradient(155deg, rgba(54, 42, 18, 0.56), rgba(6, 22, 46, 0.96));
}
.adv-val {
  font-family: 'Avenir Next Condensed', 'Avenir Next', 'Montserrat', sans-serif;
  font-size: 24px;
  font-weight: 900;
  color: #14f1c9;
  line-height: 1.05;
}
.adv-card.gold .adv-val { color: #ffd45c; }
.adv-lbl {
  margin-top: 2px;
  font-size: 10.5px;
  font-weight: 850;
  letter-spacing: 0.8px;
  color: #d3ebfb;
  text-transform: uppercase;
}

.cta-bar {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 12px 18px;
  border-radius: 999px;
  background: linear-gradient(90deg, #14f1c9 0%, #38e8ff 46%, #ffd45c 100%);
  color: #031926;
  font-family: 'Avenir Next Condensed', 'Avenir Next', 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 900;
  font-style: italic;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  box-shadow: 0 8px 24px rgba(20, 241, 201, 0.4);
}
</style>
</head>
<body>
<div class="canvas">
  <div class="mast">
    <div class="brand">
      <span>BoloUp</span>
      <span class="brand-go">Go
        <svg viewBox="0 0 66 12" fill="none"><path d="M3 8.5 Q34 1.5 63 5.5" stroke="#ffc63b" stroke-width="4" stroke-linecap="round"/></svg>
      </span>
    </div>
    <div class="mast-right">
      <div class="region-chip">${FLAGS[r.key]}<span>${r.label}</span></div>
      <div class="r3-badge">ROUND 3</div>
    </div>
  </div>

  <div class="hero">
    <div class="date-pill">DEC 15 – DEC 20, 2026 · EVENT ROOM</div>
    <h1>ROUND 3 <span class="gold">IS LIVE!</span></h1>
  </div>

  <div class="stage-wrap">
    <img class="stage-bg" src="${base}/r2-hero.jpg" alt="">
    <div class="float-left">
      <div class="prop-badge"><img src="${base}/coins-3d.png" alt=""></div>
    </div>
    <div class="float-right">
      <div class="prop-badge"><img src="${base}/frame-${r.key}.png" alt=""></div>
    </div>
  </div>

  <div class="boom-bar">
    <div class="boom-cell">
      <b>+$20 EXTRA</b>
      <span>ADDED TO PRIZES</span>
    </div>
    <div class="boom-div"></div>
    <div class="boom-cell">
      <b>5 → 7 ROOMS</b>
      <span>MORE WINNERS!</span>
    </div>
  </div>

  <div class="adv-grid">
    <div class="adv-card gold">
      <div class="adv-val">MAX $${r.maxUsd}</div>
      <div class="adv-lbl">TOP PRIZE</div>
    </div>
    <div class="adv-card">
      <div class="adv-val">NO NEED</div>
      <div class="adv-lbl">REVIEW</div>
    </div>
    <div class="adv-card">
      <div class="adv-val">7 ROOMS</div>
      <div class="adv-lbl">WINNERS</div>
    </div>
  </div>

  <div class="cta-bar">TAP TO SIGN IN &amp; WIN ROUND 3 →</div>
</div>
</body>
</html>`;

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});

try {
  const ctx = await browser.newContext({ viewport: { width: 627, height: 627 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  for (const r of regions) {
    await page.setContent(renderHtml(r), { waitUntil: 'load' });
    await page.waitForTimeout(200);
    const fname = `r3-promo-cover-${r.key}-1254x1254.png`;
    const dest = path.join(outDir, fname);
    await page.screenshot({ path: dest });
    fs.copyFileSync(dest, path.join(dlDir, fname));
    fs.copyFileSync(dest, path.join(artifactDir, fname));
    console.log('Exported:', dest, 'and', path.join(dlDir, fname));
  }
} finally {
  await browser.close();
  server.close();
}
