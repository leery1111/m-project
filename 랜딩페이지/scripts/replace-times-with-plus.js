#!/usr/bin/env node
/**
 * One-shot: 제품 × 앱 × 코칭 → 제품+앱+코칭 (4 언어)
 * 2-element 패턴(예: 产品 × App 血糖关怀)은 미수정 — 3-element만 매칭.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const PATTERNS = [
  { from: '제품 × 앱 × 코칭',                       to: '제품+앱+코칭' },
  { from: 'Product × App × Coaching',               to: 'Product+App+Coaching' },
  { from: '产品 × App × 教练',                       to: '产品+App+教练' },
  { from: 'プロダクト × アプリ × コーチング',         to: 'プロダクト+アプリ+コーチング' },
];

const PAGES = ['index.html','company.html','business.html','gluco-solution.html','vcgm.html','daily-organic.html','3balance.html','contact.html'];
const LANG_DIRS = ['', 'en/', 'zh/', 'jp/'];
const TARGETS = [];
LANG_DIRS.forEach(d => PAGES.forEach(p => TARGETS.push(path.join(ROOT, d, p))));
TARGETS.push(path.join(ROOT, 'components', 'header.ko.html'));
TARGETS.push(path.join(ROOT, 'components', 'header.en.html'));
TARGETS.push(path.join(ROOT, 'components', 'header.zh.html'));
TARGETS.push(path.join(ROOT, 'components', 'header.jp.html'));
TARGETS.push(path.join(ROOT, 'data', 'pages.js'));

let changed = 0, total = 0;
for (const fp of TARGETS) {
  if (!fs.existsSync(fp)) continue;
  const orig = fs.readFileSync(fp, 'utf8');
  let src = orig, n = 0;
  for (const {from, to} of PATTERNS) {
    const parts = src.split(from);
    if (parts.length > 1) {
      n += parts.length - 1;
      src = parts.join(to);
    }
  }
  if (src !== orig) {
    fs.writeFileSync(fp, src, 'utf8');
    console.log(`✓ ${path.relative(ROOT, fp)}  (${n} replacements)`);
    changed++; total += n;
  }
}
console.log(`\nFiles changed: ${changed}  Total replacements: ${total}`);
