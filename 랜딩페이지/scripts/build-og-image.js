#!/usr/bin/env node
/**
 * build-og-image.js — Generate img/og-image.png from SVG template.
 * Centered logo + bold company name layout that survives 1:1 cropping by SNS thumbnails.
 *
 * Usage: node scripts/build-og-image.js
 */
const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const ROOT = path.resolve(__dirname, '..');
const LOGO_PATH = path.join(ROOT, 'img', 'logo.png');
const OUT_PATH = path.join(ROOT, 'img', 'og-image.png');

const W = 1200;
const H = 630;

// Embed logo.png as base64 data URI for resvg
const logoB64 = fs.readFileSync(LOGO_PATH).toString('base64');
const logoDataUri = `data:image/png;base64,${logoB64}`;

// Layout: large logo on the left, text block to its right
const LOGO_SIZE = 400;
const LOGO_X = 60;
const LOGO_Y = (H - LOGO_SIZE) / 2;       // 115 (vertically centered)
const GAP = 28;
const GROUP_Y = H / 2;                    // 315 (text vertical center)
const TEXT_X = LOGO_X + LOGO_SIZE + GAP;  // 488

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F0F7F3"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <!-- Logo -->
  <image href="${logoDataUri}" x="${LOGO_X}" y="${LOGO_Y}" width="${LOGO_SIZE}" height="${LOGO_SIZE}" preserveAspectRatio="xMidYMid meet"/>

  <!-- wellness (line 1, light + soft green) -->
  <text x="${TEXT_X}" y="${GROUP_Y - 60}"
        font-family="'Trebuchet MS','Segoe UI','Verdana',sans-serif"
        font-weight="400" font-size="110" fill="#5BA86E"
        letter-spacing="0">wellness</text>

  <!-- healthcare (line 2, light + soft green) -->
  <text x="${TEXT_X}" y="${GROUP_Y + 60}"
        font-family="'Trebuchet MS','Segoe UI','Verdana',sans-serif"
        font-weight="400" font-size="110" fill="#5BA86E"
        letter-spacing="0">healthcare</text>

  <!-- 웰니스헬스케어 (Korean, bold, mid size) -->
  <text x="${TEXT_X}" y="${GROUP_Y + 125}"
        font-family="'Malgun Gothic','맑은 고딕','Noto Sans KR','Pretendard',sans-serif"
        font-weight="700" font-size="40" fill="#334155"
        letter-spacing="-1">웰니스헬스케어</text>

  <!-- Tagline -->
  <text x="${TEXT_X}" y="${GROUP_Y + 175}"
        font-family="'Inter','Segoe UI',sans-serif"
        font-weight="500" font-size="28" fill="#64748B"
        letter-spacing="0">Digital Healthcare · Medical Food</text>
</svg>`;

const resvg = new Resvg(svg, {
  fitTo: { mode: 'width', value: W },
  font: { loadSystemFonts: true },
  background: '#FFFFFF',
});

const pngData = resvg.render();
const pngBuffer = pngData.asPng();
fs.writeFileSync(OUT_PATH, pngBuffer);

const sizeKB = (pngBuffer.length / 1024).toFixed(1);
console.log(`✓ Generated ${path.relative(ROOT, OUT_PATH)} (${W}×${H}, ${sizeKB} KB)`);
