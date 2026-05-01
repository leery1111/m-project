#!/usr/bin/env node
/**
 * Phase 4 — 1회성 HEAD 마커 삽입 스크립트.
 *
 * 24파일의 공통 메타 태그 + Org JSON-LD를 마커 사이로 이동.
 * 마커가 삽입되면 build-components.js가 매 빌드 시 영역 콘텐츠 동기화.
 *
 * 사용법:
 *   node scripts/mark-head-blocks.js          # dry-run
 *   node scripts/mark-head-blocks.js --apply  # 실제 적용
 *
 * 동작:
 *   1. 공통 메타 8~9 라인 식별 (charset/viewport/robots/twitter/icon/preconnect×2/font/[baidu])
 *      → 원래 위치에서 삭제
 *      → SHARED:HEAD 시작 마커 직후에 HEAD-META:START/END 마커 + 콘텐츠 삽입
 *   2. Org JSON-LD 블록 식별 (script type=application/ld+json containing "Organization")
 *      → 원래 위치에서 삭제 (앞 코멘트 라인 포함)
 *      → HEAD-META:END 마커 직후에 HEAD-JSONLD-ORG:START/END 마커 + 콘텐츠 삽입
 *
 * 멱등성: 마커가 이미 있으면 skip.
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
const LANGS = [
  { code: 'ko', dir: '' },
  { code: 'en', dir: 'en/' },
  { code: 'zh', dir: 'zh/' },
];

// ─── 공통 메타 라인 시그니처 (이 라인들을 원위치에서 제거) ───────
const META_LINE_RES = [
  /^<meta charset="utf-8">$/,
  /^<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">$/,
  /^<meta name="robots" content="index, follow">$/,
  /^<meta name="twitter:card" content="summary_large_image">$/,
  /^<meta name="baidu-site-verification" content="placeholder">$/,
  /^<link rel="icon" href="(\.\.\/)?img\/logo\.png">$/,
  /^<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">$/,
  /^<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>$/,
  /^<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]+" rel="stylesheet">$/,
];

// SHARED:HEAD 시작 마커
const HEAD_START_RE = /<!--\s*=+\s*SHARED:\s*HEAD\s*v1\.0(?:\s*\([^)]*\))?\s*=+\s*-->/;

// 공통 메타 마커
const HEAD_META_START = '<!-- HEAD-META:START -->';
const HEAD_META_END = '<!-- HEAD-META:END -->';
const HEAD_JSONLD_ORG_START = '<!-- HEAD-JSONLD-ORG:START -->';
const HEAD_JSONLD_ORG_END = '<!-- HEAD-JSONLD-ORG:END -->';

// ─── Org JSON-LD 블록 매칭 ─────────────────────────────────────
// "@type": "Organization" 을 포함하는 <script type="application/ld+json">...</script> 블록.
// 직전 라인이 "<!-- JSON-LD: Organization -->" 코멘트면 그것도 함께 제거.
function findOrgJsonLd(content) {
  // 다중 라인 매칭. \r\n과 \n 모두 고려.
  const re = /(<!-- JSON-LD: Organization -->\s*\n)?<script type="application\/ld\+json">[\s\S]*?"@type":\s*"Organization"[\s\S]*?<\/script>/;
  const m = content.match(re);
  if (!m) return null;
  return { startIdx: m.index, length: m[0].length };
}

// ─── 라인 단위 메타 제거 ───────────────────────────────────────
function stripCommonMetaLines(content) {
  const lines = content.split('\n');
  const out = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (META_LINE_RES.some(re => re.test(trimmed))) continue;
    out.push(line);
  }
  return out.join('\n');
}

// ─── 처리 ─────────────────────────────────────────────────────
function processFile(lang, page) {
  const fp = path.join(ROOT, lang.dir, page);
  if (!fs.existsSync(fp)) {
    return { file: lang.dir + page, skipped: true, reason: 'not found' };
  }
  let src = fs.readFileSync(fp, 'utf8');

  // 멱등성: 이미 마커가 있으면 skip
  if (src.includes(HEAD_META_START) || src.includes(HEAD_JSONLD_ORG_START)) {
    return { file: lang.dir + page, skipped: true, reason: 'already marked' };
  }

  // 1. Org JSON-LD 블록 제거
  const orgInfo = findOrgJsonLd(src);
  if (!orgInfo) {
    return { file: lang.dir + page, skipped: true, reason: 'Org JSON-LD not found' };
  }
  src = src.slice(0, orgInfo.startIdx) + src.slice(orgInfo.startIdx + orgInfo.length);

  // 2. 공통 메타 라인 제거
  src = stripCommonMetaLines(src);

  // 3. SHARED:HEAD 시작 마커 직후에 HEAD-META + HEAD-JSONLD-ORG 마커 쌍 삽입
  const startM = src.match(HEAD_START_RE);
  if (!startM) {
    return { file: lang.dir + page, skipped: true, reason: 'SHARED:HEAD start not found' };
  }
  const insertIdx = startM.index + startM[0].length;
  const insert =
    '\n' + HEAD_META_START + '\n' +
    '<!-- placeholder — will be filled by build-components.js -->\n' +
    HEAD_META_END + '\n' +
    HEAD_JSONLD_ORG_START + '\n' +
    '<!-- placeholder — will be filled by build-components.js -->\n' +
    HEAD_JSONLD_ORG_END;
  src = src.slice(0, insertIdx) + insert + src.slice(insertIdx);

  if (APPLY) {
    fs.writeFileSync(fp, src, 'utf8');
  }
  return { file: lang.dir + page, skipped: false };
}

// ─── main ─────────────────────────────────────────────────────
console.log('━━━ Phase 4 HEAD marker insertion ' + (APPLY ? '(APPLY)' : '(DRY-RUN)') + ' ━━━');
let success = 0;
const issues = [];
LANGS.forEach(lang => PAGES.forEach(page => {
  const r = processFile(lang, page);
  if (r.skipped) {
    console.log(`= ${r.file} (${r.reason})`);
    if (r.reason !== 'already marked') issues.push(r);
  } else {
    console.log(`${APPLY ? '✓' : '?'} ${r.file}`);
    success++;
  }
}));
console.log('───────────────────────────────────────────');
console.log(`${APPLY ? 'Applied' : 'Would apply'}: ${success} · Issues: ${issues.length}`);
if (issues.length) {
  issues.forEach(r => console.log(`  ${r.file}: ${r.reason}`));
  process.exit(1);
}
