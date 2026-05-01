#!/usr/bin/env node
/**
 * Phase 4d — 1회성 BREADCRUMB-JSONLD 마커 삽입.
 *
 * 32파일에서 기존 BreadcrumbList JSON-LD 블록을 찾아
 * BREADCRUMB-JSONLD:START / END 마커 쌍으로 교체.
 * 이후 build-components.js가 data/pages.js 기반으로 자동 생성.
 *
 * 사용법:
 *   node scripts/mark-breadcrumb.js          # dry-run
 *   node scripts/mark-breadcrumb.js --apply  # 실제 적용
 *
 * 멱등성: 마커 이미 있으면 skip.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const APPLY = process.argv.includes('--apply');

const PAGES = ['index.html','company.html','business.html','gluco-solution.html','vcgm.html','daily-organic.html','3balance.html','contact.html'];
const LANGS = ['', 'en/', 'zh/', 'jp/'];

const MARK_START = '<!-- BREADCRUMB-JSONLD:START -->';
const MARK_END = '<!-- BREADCRUMB-JSONLD:END -->';

// BreadcrumbList JSON-LD 블록 매칭. 모든 ld+json script를 순회하며 BreadcrumbList 포함 블록만 선택.
// 정규식 방식은 script 블록 경계를 넘어 매칭할 위험 있어, 명시적 순회로 대체.
function findBreadcrumb(content) {
  const scriptRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = scriptRe.exec(content)) !== null) {
    if (m[1].includes('"@type":"BreadcrumbList"') || m[1].includes('"@type": "BreadcrumbList"')) {
      const startIdx = m.index;
      const endIdx = startIdx + m[0].length;

      // 직전 라인의 코멘트 (<!-- JSON-LD: Breadcrumb... -->)도 함께 제거 시도
      // 단, START/END 마커(HEAD-META, HEAD-JSONLD-ORG 등)는 절대 건드리지 않도록 주의
      const before = content.slice(0, startIdx);
      const lastNL = before.lastIndexOf('\n');
      const prevLine = before.slice(before.lastIndexOf('\n', lastNL - 1) + 1, lastNL);
      const prevTrim = prevLine.trim();
      if (/^<!-- JSON-LD: Breadcrumb/.test(prevTrim) && !/-CSS:|HEAD-|BREADCRUMB-/.test(prevTrim)) {
        // 직전 라인이 BreadcrumbList 코멘트면 함께 제거
        const commentStart = before.lastIndexOf('\n', lastNL - 1) + 1;
        return { startIdx: commentStart, length: endIdx - commentStart };
      }
      return { startIdx, length: m[0].length };
    }
  }
  return null;
}

function processFile(lang, page) {
  const fp = path.join(ROOT, lang, page);
  if (!fs.existsSync(fp)) return { file: lang + page, skipped: true, reason: 'not found' };
  let s = fs.readFileSync(fp, 'utf8');
  if (s.includes(MARK_START)) return { file: lang + page, skipped: true, reason: 'already marked' };

  const info = findBreadcrumb(s);
  if (!info) return { file: lang + page, skipped: true, reason: 'BreadcrumbList not found' };

  // Replace block with marker pair (content removed; build-components.js will fill)
  const before = s.slice(0, info.startIdx);
  const after = s.slice(info.startIdx + info.length);
  const replacement = MARK_START + '\n<!-- placeholder — will be filled by build-components.js -->\n' + MARK_END;
  const out = before + replacement + after;

  if (APPLY) fs.writeFileSync(fp, out, 'utf8');
  return { file: lang + page, skipped: false };
}

console.log('━━━ Phase 4d BREADCRUMB-JSONLD marker insertion ' + (APPLY ? '(APPLY)' : '(DRY-RUN)') + ' ━━━');
let success = 0;
const issues = [];
LANGS.forEach(lang => PAGES.forEach(page => {
  const r = processFile(lang, page);
  if (r.skipped) {
    console.log(`= ${r.file} (${r.reason})`);
    if (r.reason !== 'already marked' && r.reason !== 'not found') issues.push(r);
  } else {
    console.log(`${APPLY ? '✓' : '?'} ${r.file}`);
    success++;
  }
}));
console.log('───────────────────────────────────────────');
console.log(`${APPLY ? 'Applied' : 'Would apply'}: ${success} · Issues: ${issues.length}`);
if (issues.length) issues.forEach(r => console.log(`  ${r.file}: ${r.reason}`));
