#!/usr/bin/env node
/**
 * Phase 2 — 1회성 마커 삽입 스크립트.
 *
 * 24파일의 인라인 헤더/푸터 CSS 영역에 명시적 마커 쌍을 삽입.
 * 마커가 삽입되면 build-components.js가 안전하게 영역을 비워줄 수 있음.
 *
 * 사용법:
 *   node scripts/mark-inline-css.js          # dry-run (변경 없음)
 *   node scripts/mark-inline-css.js --apply  # 실제 적용
 *
 * 감지 휴리스틱:
 *   HEADER-OVR:  Header v3 override 코멘트부터 다음 글로벌 셀렉터(*, html, body) 또는 섹션 코멘트 직전까지
 *   HEADER-BASE: SHARED HEADER 또는 Header shared copy 또는 Header wide IR style v3 또는
 *                Header identical structure 코멘트부터 다음 섹션 코멘트 직전까지
 *   FOOTER:      SHARED FOOTER 또는 Footer 코멘트부터 다음 섹션 코멘트 또는 style close 직전까지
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
const LANGS = ['', 'en/', 'zh/'];

// ─── boundary 감지 정규식 ─────────────────────────────────────
const HDR_OVR_START_RE = /^\/\* === Header v3 override/;
const HDR_BASE_START_RE = /^\/\* (============== SHARED: HEADER|Header \(shared copy|Header — wide IR style v3|Header — identical structure|Header \*\/)/;
const FTR_START_RE = /^\/\* (============== SHARED: FOOTER|Footer \*\/)/;

// "다음 섹션 코멘트" 패턴 — uppercase 시작 단어, 또는 === / ============== 마커
const NEXT_SECTION_RE = /^\/\* (===|==============) /;
const SECTION_KEYWORDS = [
  'Section base', 'Hero', 'Story', 'Mission', 'History', 'CEO', 'ESG', 'Channel',
  'Areas', 'Customer Matrix', 'Collaboration', 'CTA', 'Subhero', 'Process',
  'FAQ', 'Disclaimer', 'Disclosure', 'Auto-elevation', 'Typography',
  'Page-specific', 'Loop', 'Pillar', 'Practices', 'Roadmap', 'Cinematic',
  'Philosophy', 'Five Practices', 'Motion', 'Video',
  'Program Structure', 'Glossary', 'Premium', 'Daily Organic',
  'Step', 'Pkg', 'Buy', 'Channels',
];
const SECTION_KEYWORD_RE = new RegExp(
  '^/\\* (' + SECTION_KEYWORDS.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')'
);

// 글로벌 셀렉터 패턴 (OVR 블록의 끝 신호)
const GLOBAL_SELECTOR_RE = /^(\*\{|html\b|body\{|html,body)/;

// FOOTER 끝 신호: .reveal{ (Motion CSS의 첫 룰, /* Motion */ 코멘트 누락 파일 대비)
const FTR_END_FALLBACK_RE = /^\.reveal\{/;

// ─── 영역 감지 ─────────────────────────────────────────────────
function detectRegion(lines, startIdx, endHeuristic) {
  // startIdx: 시작 라인 인덱스 (0-based)
  // endHeuristic: (line, idx) => boolean — true면 그 라인 직전이 region end
  for (let i = startIdx + 1; i < lines.length; i++) {
    if (endHeuristic(lines[i], i)) {
      return { startIdx, endIdx: i - 1 };
    }
  }
  return null;
}

function isMarked(content) {
  return content.includes('HEADER-CSS:OVR-START') ||
         content.includes('HEADER-CSS:BASE-START') ||
         content.includes('FOOTER-CSS:START');
}

// ─── 파일 처리 ─────────────────────────────────────────────────
function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  if (isMarked(content)) {
    return { file: filePath, skipped: true, reason: 'already marked' };
  }

  const lines = content.split('\n');
  let ovrStart = -1, ovrEnd = -1;
  let baseStart = -1, baseEnd = -1;
  let ftrStart = -1, ftrEnd = -1;

  // OVR 영역 찾기
  for (let i = 0; i < lines.length; i++) {
    if (HDR_OVR_START_RE.test(lines[i])) {
      ovrStart = i;
      // OVR end: 글로벌 셀렉터 직전 OR 다음 섹션 코멘트 직전
      const r = detectRegion(lines, i, (line) =>
        GLOBAL_SELECTOR_RE.test(line) ||
        (NEXT_SECTION_RE.test(line) && !line.includes('Header v3 override')) ||
        SECTION_KEYWORD_RE.test(line) ||
        HDR_BASE_START_RE.test(line)
      );
      if (r) ovrEnd = r.endIdx;
      break;
    }
  }

  // BASE 영역 찾기 (OVR 이후부터)
  const baseSearchFrom = ovrEnd >= 0 ? ovrEnd + 1 : 0;
  for (let i = baseSearchFrom; i < lines.length; i++) {
    if (HDR_BASE_START_RE.test(lines[i])) {
      baseStart = i;
      const r = detectRegion(lines, i, (line) =>
        NEXT_SECTION_RE.test(line) ||
        SECTION_KEYWORD_RE.test(line)
      );
      if (r) baseEnd = r.endIdx;
      break;
    }
  }

  // FOOTER 영역 찾기
  for (let i = 0; i < lines.length; i++) {
    if (FTR_START_RE.test(lines[i])) {
      ftrStart = i;
      const r = detectRegion(lines, i, (line) =>
        NEXT_SECTION_RE.test(line) ||
        SECTION_KEYWORD_RE.test(line) ||
        FTR_END_FALLBACK_RE.test(line) ||
        line.trim() === '</style>'
      );
      if (r) ftrEnd = r.endIdx;
      break;
    }
  }

  return {
    file: filePath,
    skipped: false,
    ovr: ovrStart >= 0 ? { start: ovrStart + 1, end: ovrEnd + 1 } : null,
    base: baseStart >= 0 ? { start: baseStart + 1, end: baseEnd + 1 } : null,
    ftr: ftrStart >= 0 ? { start: ftrStart + 1, end: ftrEnd + 1 } : null,
    lines, ovrStart, ovrEnd, baseStart, baseEnd, ftrStart, ftrEnd,
  };
}

function applyMarkers(info) {
  const { lines } = info;
  const out = [...lines];

  // 뒤에서부터 삽입(인덱스 안 밀리도록)
  const inserts = [];
  if (info.ftrStart >= 0 && info.ftrEnd >= 0) {
    inserts.push({ idx: info.ftrEnd + 1, text: '/* FOOTER-CSS:END */' });
    inserts.push({ idx: info.ftrStart, text: '/* FOOTER-CSS:START */' });
  }
  if (info.baseStart >= 0 && info.baseEnd >= 0) {
    inserts.push({ idx: info.baseEnd + 1, text: '/* HEADER-CSS:BASE-END */' });
    inserts.push({ idx: info.baseStart, text: '/* HEADER-CSS:BASE-START */' });
  }
  if (info.ovrStart >= 0 && info.ovrEnd >= 0) {
    inserts.push({ idx: info.ovrEnd + 1, text: '/* HEADER-CSS:OVR-END */' });
    inserts.push({ idx: info.ovrStart, text: '/* HEADER-CSS:OVR-START */' });
  }
  inserts.sort((a, b) => b.idx - a.idx);
  inserts.forEach(({ idx, text }) => out.splice(idx, 0, text));
  return out.join('\n');
}

// ─── main ─────────────────────────────────────────────────────
console.log('━━━ Phase 2 marker insertion ' + (APPLY ? '(APPLY)' : '(DRY-RUN)') + ' ━━━');

const reports = [];
LANGS.forEach(lang => PAGES.forEach(page => {
  const fp = path.join(ROOT, lang, page);
  const info = processFile(fp);
  if (info.skipped) {
    console.log(`= ${lang}${page} (${info.reason})`);
    return;
  }
  const ovr = info.ovr ? `${info.ovr.start}-${info.ovr.end}` : 'none';
  const base = info.base ? `${info.base.start}-${info.base.end}` : 'none';
  const ftr = info.ftr ? `${info.ftr.start}-${info.ftr.end}` : 'none';
  console.log(`${APPLY ? '✓' : '?'} ${lang}${page}  OVR:${ovr}  BASE:${ftr === 'none' && base === 'none' ? 'NONE!' : base}  FTR:${ftr}`);

  reports.push({ file: lang + page, ovr: info.ovr, base: info.base, ftr: info.ftr });

  if (APPLY) {
    const newContent = applyMarkers(info);
    fs.writeFileSync(fp, newContent, 'utf8');
  }
}));

console.log('───────────────────────────────────────────');
const issues = reports.filter(r => !r.ovr || !r.base || !r.ftr);
if (issues.length) {
  console.log(`⚠ ${issues.length} files have missing regions:`);
  issues.forEach(r => console.log(`  ${r.file}: OVR=${!!r.ovr} BASE=${!!r.base} FTR=${!!r.ftr}`));
} else {
  console.log('✓ All 24 files have OVR + BASE + FTR detected.');
}
