#!/usr/bin/env node
/**
 * Wellness HealthCare — Email link redirect (one-shot)
 *
 * 모든 HTML 파일에서 Gmail compose 링크를 contact.html 모달 자동 오픈으로 교체.
 *   - info@wellness-hc.com  → contact.html#open-general
 *   - official@wellness-hc.com → contact.html#open-business
 *
 * 함께 처리:
 *   - href 변경된 anchor의 target="_blank" / rel="noopener" 제거 (같은 탭에서 모달 오픈)
 *
 * 멱등: 이미 변경된 링크는 패턴 비매칭으로 스킵.
 *
 * 실행: node scripts/redirect-email-to-modal.js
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

// Gmail compose URL 패턴 (info@ / official@ 분기)
const RE_INFO     = /href="https:\/\/mail\.google\.com\/mail\/\?view=cm&to=info@wellness-hc\.com&[^"]*"/g;
const RE_OFFICIAL = /href="https:\/\/mail\.google\.com\/mail\/\?view=cm&to=official@wellness-hc\.com&[^"]*"/g;

// href만 contact.html#open-... 으로 변경된 직후, 같은 anchor에 target="_blank" / rel="noopener"가
// 남아있으면 제거. 패턴: 시작 <a ... href="contact.html#open-(general|business)" 부터 닫는 > 까지
// 안에서 target / rel 속성을 빼냄.
function cleanAnchorAttrs(src) {
  const reAnchor = /<a\b([^>]*?href="contact\.html#open-(?:general|business)"[^>]*?)>/g;
  return src.replace(reAnchor, function(m, attrs) {
    let out = attrs
      .replace(/\s+target="_blank"/g, '')
      .replace(/\s+rel="noopener"/g, '')
      .replace(/\s+rel="noopener noreferrer"/g, '');
    return '<a' + out + '>';
  });
}

let changed = 0, skipped = 0, totalReplacements = 0;

for (const dir of LANG_DIRS) {
  for (const page of PAGES) {
    const fp = path.join(ROOT, dir, page);
    if (!fs.existsSync(fp)) continue;
    const orig = fs.readFileSync(fp, 'utf8');

    let src = orig;
    let pageReplacements = 0;

    src = src.replace(RE_INFO, function() {
      pageReplacements++;
      return 'href="contact.html#open-general"';
    });
    src = src.replace(RE_OFFICIAL, function() {
      pageReplacements++;
      return 'href="contact.html#open-business"';
    });

    if (pageReplacements > 0) {
      src = cleanAnchorAttrs(src);
    }

    if (src !== orig) {
      fs.writeFileSync(fp, src, 'utf8');
      console.log(`✓ ${dir}${page}  (${pageReplacements} replacements)`);
      changed++;
      totalReplacements += pageReplacements;
    } else {
      skipped++;
    }
  }
}

console.log(`\nFiles changed: ${changed}  Skipped: ${skipped}  Total link replacements: ${totalReplacements}`);
