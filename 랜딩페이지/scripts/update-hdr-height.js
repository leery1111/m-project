#!/usr/bin/env node
/**
 * One-shot: 32 HTML 파일 inline `:root{...; --hdr-h:68px;...}` → 96px 일괄 치환.
 * 모바일/태블릿 브레이크포인트는 styles/header.css에서 별도 처리.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PAGES = ['index.html','company.html','business.html','gluco-solution.html','vcgm.html','daily-organic.html','3balance.html','contact.html'];
const LANG_DIRS = ['', 'en/', 'zh/', 'jp/'];

let changed = 0, total = 0;
for (const d of LANG_DIRS) {
  for (const p of PAGES) {
    const fp = path.join(ROOT, d, p);
    if (!fs.existsSync(fp)) continue;
    const orig = fs.readFileSync(fp, 'utf8');
    const src = orig.replace(/--hdr-h:68px/g, '--hdr-h:96px');
    if (src !== orig) {
      fs.writeFileSync(fp, src, 'utf8');
      const n = (orig.match(/--hdr-h:68px/g) || []).length;
      console.log(`✓ ${d}${p}  (${n})`);
      changed++; total += n;
    }
  }
}
console.log(`\nFiles changed: ${changed}  Total: ${total}`);
