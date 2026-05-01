#!/usr/bin/env node
/**
 * Wellness HealthCare — pages.js Generator (one-shot, Phase 4d)
 *
 * pages.meta.extracted.json + 기존 pages.js의 crumb 필드를 합쳐
 * 새로운 data/pages.js (PAGE_DATA 확장판)를 생성한다.
 *
 * 자동화 정책:
 *   - title / description / keywords / ogTitle / ogDescription : 추출 그대로
 *   - ogImage : KO 버전 경로(접두사 없음) 저장 → build-components.js가 lang.assetPrefix 부착
 *   - locale : 기존 pages.js의 locale 값 유지
 *   - crumb  : 기존 pages.js의 crumb 값 유지
 *   - canonical / og:url / og:type / alternates : pages.js에 저장하지 않음 → build에서 룰로 자동 생성
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const meta = require(path.join(ROOT, 'data', 'pages.meta.extracted.json'));
const { PAGE_DATA: existingPD, DOMAIN } = require(path.join(ROOT, 'data', 'pages.js'));

const PAGES = [
  'index.html', 'company.html', 'business.html', 'gluco-solution.html',
  'vcgm.html', 'daily-organic.html', '3balance.html', 'contact.html',
];

const LANG_CODES = ['ko', 'en', 'zh', 'jp'];

function escapeForJs(s) {
  if (s == null) return '';
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

// ogImage 정규화: KO 버전 (접두사 없음) → 그대로, 비-KO (../로 시작) → 접두사 제거
function normalizeOgImage(p) {
  if (!p) return '';
  return p.replace(/^\.\.\//, '');
}

const lines = [];
lines.push('/**');
lines.push(' * Wellness HealthCare — Page Data (Phase 4d) v2.0');
lines.push(' *');
lines.push(' * 32 페이지의 페이지·언어별 BreadcrumbList + 메타(title/description/keywords/og:*) 정의.');
lines.push(' * build-components.js가 이 데이터로 BreadcrumbList JSON-LD + PAGE-META 블록을 자동 생성.');
lines.push(' *');
lines.push(' * 자동 생성 (build-components.js):');
lines.push(' *   - canonical / og:url        : DOMAIN + langDir + page  (KO+index만 root /)');
lines.push(' *   - og:type                   : 항상 "website"');
lines.push(' *   - og:locale                 : 데이터의 locale 그대로');
lines.push(' *   - og:image                  : data.ogImage 에 lang.assetPrefix(../) 부착');
lines.push(' *   - hreflang alternates       : LANGS×PAGES 파일 존재 매트릭스 + x-default→KO');
lines.push(' */');
lines.push('');
lines.push("'use strict';");
lines.push('');
lines.push("const DOMAIN = 'https://wellness-hc.com';");
lines.push('');
lines.push('// 8 페이지 × 4 언어 = 32 entries.');
lines.push('// 각 entry: { crumb, locale, title, description, keywords, ogTitle, ogDescription, ogImage }');
lines.push('// ogImage 는 KO 루트 기준 상대경로(예: img/logo.png). build가 ../ 부착.');
lines.push('const PAGE_DATA = {');

for (const page of PAGES) {
  lines.push(`  '${page}': {`);
  for (const lc of LANG_CODES) {
    const m = meta[page][lc];
    const e = existingPD[page][lc]; // crumb / locale
    const ogImage = normalizeOgImage(m.ogImage);
    lines.push(`    ${lc}: {`);
    lines.push(`      crumb:          '${escapeForJs(e.crumb)}',`);
    lines.push(`      locale:         '${escapeForJs(e.locale)}',`);
    lines.push(`      title:          '${escapeForJs(m.title)}',`);
    lines.push(`      description:    '${escapeForJs(m.description)}',`);
    lines.push(`      keywords:       '${escapeForJs(m.keywords)}',`);
    lines.push(`      ogTitle:        '${escapeForJs(m.ogTitle)}',`);
    lines.push(`      ogDescription:  '${escapeForJs(m.ogDescription)}',`);
    lines.push(`      ogImage:        '${escapeForJs(ogImage)}',`);
    lines.push(`    },`);
  }
  lines.push(`  },`);
}

lines.push('};');
lines.push('');
lines.push('// 언어 코드 ↔ hreflang 매핑');
lines.push('//   ko → ko, en → en, zh → zh-CN, jp → ja');
lines.push("const HREFLANG_MAP = { ko: 'ko', en: 'en', zh: 'zh-CN', jp: 'ja' };");
lines.push('');
lines.push('// 언어 디렉토리 매핑 (build-components.js LANGS와 동일 규칙)');
lines.push("const LANG_DIR_MAP = { ko: '', en: 'en/', zh: 'zh/', jp: 'jp/' };");
lines.push('');
lines.push('module.exports = { DOMAIN, PAGE_DATA, HREFLANG_MAP, LANG_DIR_MAP };');
lines.push('');

const out = lines.join('\n');
const outPath = path.join(ROOT, 'data', 'pages.js');
fs.writeFileSync(outPath, out, 'utf8');
console.log(`✓ Wrote ${outPath}  (${out.split('\n').length} lines)`);
