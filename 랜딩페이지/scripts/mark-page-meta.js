#!/usr/bin/env node
/**
 * Wellness HealthCare — PAGE-META 마커 삽입 (one-shot, Phase 4d)
 *
 * 32 HTML 파일의 HEAD-JSONLD-ORG:END 와 BREADCRUMB-JSONLD:START 사이에 있는
 * <title> + meta(description/keywords/og:*) + canonical + hreflang 블록을
 * <!-- PAGE-META:START --> ... <!-- PAGE-META:END --> 마커로 감싼다.
 *
 * 멱등: PAGE-META:START 이미 존재 시 스킵.
 * 콘텐츠는 그대로 보존 (마커만 추가). 첫 build-components 실행 시
 * 자동 생성 메타로 치환된다.
 *
 * 실행: node scripts/mark-page-meta.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const PAGES = [
  'index.html', 'company.html', 'business.html', 'gluco-solution.html',
  'vcgm.html', 'daily-organic.html', '3balance.html', 'contact.html',
];

const LANG_DIRS = ['', 'en/', 'zh/', 'jp/'];

const ORG_END_MARK = '<!-- HEAD-JSONLD-ORG:END -->';
const BC_START_MARK = '<!-- BREADCRUMB-JSONLD:START -->';
const PM_START = '<!-- PAGE-META:START -->';
const PM_END   = '<!-- PAGE-META:END -->';

let processed = 0, skipped = 0;
const errors = [];

for (const dir of LANG_DIRS) {
  for (const page of PAGES) {
    const fp = path.join(ROOT, dir, page);
    if (!fs.existsSync(fp)) continue;
    const orig = fs.readFileSync(fp, 'utf8');

    if (orig.includes(PM_START)) {
      console.log(`= ${dir}${page} (already marked)`);
      skipped++;
      continue;
    }

    const orgIdx = orig.indexOf(ORG_END_MARK);
    const bcIdx = orig.indexOf(BC_START_MARK);
    if (orgIdx < 0 || bcIdx < 0 || bcIdx <= orgIdx) {
      errors.push(`${dir}${page}: markers missing or out of order`);
      continue;
    }

    const before = orig.slice(0, orgIdx + ORG_END_MARK.length);
    const middle = orig.slice(orgIdx + ORG_END_MARK.length, bcIdx);
    const after  = orig.slice(bcIdx);

    // middle = "\n<title>...</title>\n...<link rel="alternate"...>\n\n\n"
    // 표준화: 앞뒤 빈 줄 정리. 마커 사이에는 trim된 원본 콘텐츠 유지.
    const trimmed = middle.replace(/^\s+/, '').replace(/\s+$/, '');
    const newBlock = `\n${PM_START}\n${trimmed}\n${PM_END}\n`;

    const out = before + newBlock + after;
    if (out === orig) {
      console.log(`= ${dir}${page} (no change)`);
      skipped++;
      continue;
    }
    fs.writeFileSync(fp, out, 'utf8');
    console.log(`✓ ${dir}${page}`);
    processed++;
  }
}

console.log(`\nProcessed: ${processed}  Skipped: ${skipped}  Errors: ${errors.length}`);
if (errors.length) {
  errors.forEach(e => console.log('  ' + e));
  process.exit(1);
}
