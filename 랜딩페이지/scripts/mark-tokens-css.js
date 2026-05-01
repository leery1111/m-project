#!/usr/bin/env node
/**
 * Phase 4c — 1회성 TOKENS-CSS 마커 삽입 스크립트.
 *
 * 32파일에서 :root 시작부터 HEADER-CSS:OVR-START 직전까지 영역에
 * TOKENS-CSS:START / TOKENS-CSS:END 마커 쌍을 삽입.
 * 영역에는 :root 디자인 토큰, typography utility, auto-elevation rules가 포함.
 *
 * 사용법:
 *   node scripts/mark-tokens-css.js          # dry-run
 *   node scripts/mark-tokens-css.js --apply  # 실제 적용
 *
 * 멱등성: 마커 이미 있으면 skip.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const APPLY = process.argv.includes('--apply');

const PAGES = [
  'index.html', 'company.html', 'business.html', 'gluco-solution.html',
  'vcgm.html', 'daily-organic.html', '3balance.html', 'contact.html',
];
const LANGS = ['', 'en/', 'zh/', 'jp/'];

const MARK_START = '/* TOKENS-CSS:START */';
const MARK_END = '/* TOKENS-CSS:END */';

function processFile(lang, page) {
  const fp = path.join(ROOT, lang, page);
  if (!fs.existsSync(fp)) return { file: lang + page, skipped: true, reason: 'not found' };
  let s = fs.readFileSync(fp, 'utf8');

  if (s.includes(MARK_START)) return { file: lang + page, skipped: true, reason: 'already marked' };

  const lines = s.split('\n');
  let startIdx = -1, endIdx = -1;

  // Find :root{ at column 0 (handle CRLF: trim trailing \r)
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].replace(/\r$/, '') === ':root{') {
      startIdx = i;
      break;
    }
  }
  if (startIdx < 0) return { file: lang + page, skipped: true, reason: ':root{ not found' };

  // Find /* HEADER-CSS:OVR-START */ or /* HEADER-CSS:BASE-START */
  for (let i = startIdx + 1; i < lines.length; i++) {
    const t = lines[i].replace(/\r$/, '').trim();
    if (t === '/* HEADER-CSS:OVR-START */' ||
        t === '/* HEADER-CSS:BASE-START */') {
      endIdx = i - 1; // last line before HEADER-CSS marker
      break;
    }
  }
  if (endIdx < 0) return { file: lang + page, skipped: true, reason: 'HEADER-CSS marker not found' };

  // Insert TOKENS-CSS:START at startIdx, TOKENS-CSS:END at endIdx+1
  const out = [...lines];
  out.splice(endIdx + 1, 0, MARK_END);
  out.splice(startIdx, 0, MARK_START);

  if (APPLY) {
    fs.writeFileSync(fp, out.join('\n'), 'utf8');
  }
  return { file: lang + page, skipped: false, region: `${startIdx + 1}-${endIdx + 1}` };
}

console.log('━━━ Phase 4c TOKENS-CSS marker insertion ' + (APPLY ? '(APPLY)' : '(DRY-RUN)') + ' ━━━');
let success = 0;
const issues = [];
LANGS.forEach(lang => PAGES.forEach(page => {
  const r = processFile(lang, page);
  if (r.skipped) {
    console.log(`= ${r.file} (${r.reason})`);
    if (r.reason !== 'already marked' && r.reason !== 'not found') issues.push(r);
  } else {
    console.log(`${APPLY ? '✓' : '?'} ${r.file} (${r.region})`);
    success++;
  }
}));
console.log('───────────────────────────────────────────');
console.log(`${APPLY ? 'Applied' : 'Would apply'}: ${success} · Issues: ${issues.length}`);
if (issues.length) issues.forEach(r => console.log(`  ${r.file}: ${r.reason}`));
