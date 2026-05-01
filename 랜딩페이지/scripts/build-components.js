#!/usr/bin/env node
/**
 * Wellness HealthCare — Component Build Script v1.0
 *
 * 사용법:
 *   node scripts/build-components.js
 *
 * 동작:
 *   1. components/header.{ko,en,zh}.html 템플릿을 읽어
 *      각 페이지의 <!-- ===== SHARED: HEADER ... ===== --> ~ <!-- ===== /SHARED: HEADER ===== --> 사이를 치환
 *   2. components/footer.{ko,en,zh}.html 동일 패턴
 *   3. components/scripts.html 동일 패턴
 *   4. <head> 안에 styles/header.css · styles/footer.css <link> 태그가 없으면 추가
 *
 * 멱등성: 여러 번 실행해도 결과 동일.
 *
 * 절대 규칙: components/, styles/, scripts/ 만 수정.
 *           24개 HTML의 다른 영역은 건드리지 않음.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// Phase 4d: pages.js 데이터 로드 (페이지별 breadcrumb + locale + PAGE-META)
const { DOMAIN, PAGE_DATA, HREFLANG_MAP, LANG_DIR_MAP } = require(path.join(ROOT, 'data', 'pages.js'));

// ─── 파일 매니페스트 ─────────────────────────────────────────
// 8 페이지 × 3 언어 = 24 파일. 페이지명은 lang-switch URL 채움용.
const PAGES = [
  'index.html',
  'company.html',
  'business.html',
  'patents.html',
  'managers.html',
  'gluco-solution.html',
  'vcgm.html',
  'daily-organic.html',
  '3balance.html',
  'contact.html',
];

const LANGS = [
  { code: 'ko', dir: '',     assetPrefix: ''     },
  { code: 'en', dir: 'en/',  assetPrefix: '../'  },
  { code: 'zh', dir: 'zh/',  assetPrefix: '../'  },
  { code: 'jp', dir: 'jp/',  assetPrefix: '../'  },
];

// ─── 템플릿 로드 ─────────────────────────────────────────
function loadTpl(name) {
  return fs.readFileSync(path.join(ROOT, 'components', name), 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
}

const tplHeader = {
  ko: loadTpl('header.ko.html'),
  en: loadTpl('header.en.html'),
  zh: loadTpl('header.zh.html'),
  jp: loadTpl('header.jp.html'),
};
const tplFooter = {
  ko: loadTpl('footer.ko.html'),
  en: loadTpl('footer.en.html'),
  zh: loadTpl('footer.zh.html'),
  jp: loadTpl('footer.jp.html'),
};
const tplScripts = loadTpl('scripts.html');
const tplHeadMeta = {
  ko: loadTpl('head-meta.ko.html'),
  en: loadTpl('head-meta.en.html'),
  zh: loadTpl('head-meta.zh.html'),
  jp: loadTpl('head-meta.jp.html'),
};
const tplHeadJsonldOrg = {
  ko: loadTpl('head-jsonld-org.ko.html'),
  en: loadTpl('head-jsonld-org.en.html'),
  zh: loadTpl('head-jsonld-org.zh.html'),
  jp: loadTpl('head-jsonld-org.jp.html'),
};

// ─── 유틸 ─────────────────────────────────────────────────
function fillPlaceholders(tpl, vars) {
  return Object.keys(vars).reduce(
    (s, k) => s.split(`{{${k}}}`).join(vars[k]),
    tpl
  );
}

// 두 마커 사이의 콘텐츠를 치환. 마커는 보존하되, 표준화 옵션 적용.
// HEADER/FOOTER/JS 마커는 CLAUDE.md spec상 lang 태그 미사용 → 통일 형태로 재작성.
function replaceBetween(src, startRe, endRe, newContent, normalizedStart, normalizedEnd) {
  const startM = src.match(startRe);
  if (!startM) return { ok: false, reason: 'start marker not found', src };
  const startIdx = startM.index;
  const startLen = startM[0].length;

  const afterStart = src.slice(startIdx + startLen);
  const endM = afterStart.match(endRe);
  if (!endM) return { ok: false, reason: 'end marker not found', src };
  const endIdx = startIdx + startLen + endM.index;
  const endLen = endM[0].length;

  const before = src.slice(0, startIdx);
  const after = src.slice(endIdx + endLen);
  const startTag = normalizedStart || startM[0];
  const endTag = normalizedEnd || endM[0];
  return {
    ok: true,
    src: before + startTag + '\n' + newContent + '\n' + endTag + after,
  };
}

// <head> 안에 <link> 태그가 없으면 추가. 멱등.
// </style> 직후, 기존 <link rel="stylesheet" href="styles/...> 그룹 뒤,
// <!-- ===== /SHARED: HEAD ===== --> 직전에 삽입.
function ensureLink(src, href) {
  const escaped = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const linkRe = new RegExp(`<link[^>]+href=["']${escaped}["']`);
  if (linkRe.test(src)) return src;

  const linkTag = `<link rel="stylesheet" href="${href}">`;

  // </style>(공백)((<link styles/X.css>(공백))*) (/SHARED: HEAD 마커) 패턴
  // → 마지막 styles 링크 뒤에 새 링크 추가
  const insertRe = /(<\/style>\s*(?:<link[^>]+href=["'][^"']*styles\/[^"']+["'][^>]*>\s*)*)(<!--\s*=+\s*\/SHARED:\s*HEAD\s*=+\s*-->)/;
  if (insertRe.test(src)) {
    return src.replace(insertRe, `$1${linkTag}\n$2`);
  }

  // 폴백: </head> 바로 앞에 삽입 (마커 미존재 파일 대응)
  if (src.includes('</head>')) {
    return src.replace('</head>', `${linkTag}\n</head>`);
  }

  console.warn(`  [warn] could not insert <link href="${href}">`);
  return src;
}

// ─── 메인 빌드 ─────────────────────────────────────────────
const HEADER_START_RE = /<!--\s*=+\s*SHARED:\s*HEADER\s*v1\.0(?:\s*\([^)]*\))?\s*=+\s*-->/;
const HEADER_END_RE   = /<!--\s*=+\s*\/SHARED:\s*HEADER\s*=+\s*-->/;
const FOOTER_START_RE = /<!--\s*=+\s*SHARED:\s*FOOTER\s*v1\.0(?:\s*\([^)]*\))?\s*=+\s*-->/;
const FOOTER_END_RE   = /<!--\s*=+\s*\/SHARED:\s*FOOTER\s*=+\s*-->/;
const JS_START_RE     = /<!--\s*=+\s*SHARED:\s*JS\s*v1\.0(?:\s*\([^)]*\))?\s*=+\s*-->/;
const JS_END_RE       = /<!--\s*=+\s*\/SHARED:\s*JS\s*=+\s*-->/;

// Phase 4d: BreadcrumbList JSON-LD 마커
const BREADCRUMB_START_RE = /<!--\s*BREADCRUMB-JSONLD:START\s*-->/;
const BREADCRUMB_END_RE   = /<!--\s*BREADCRUMB-JSONLD:END\s*-->/;

// 페이지·언어별 BreadcrumbList JSON-LD 생성
function buildBreadcrumbJsonLd(langCode, page) {
  const data = PAGE_DATA[page];
  if (!data || !data[langCode]) return '';
  const { crumb } = data[langCode];
  // index.html: 단일 항목 (Home) — 자기자신
  // 기타: Home → Page 2단
  const langDir = (langCode === 'ko') ? '' : (langCode + '/');
  const homeUrl = (langCode === 'ko') ? `${DOMAIN}/` : `${DOMAIN}/${langDir}index.html`;
  const homeName = PAGE_DATA['index.html'][langCode].crumb;
  const items = [];
  if (page === 'index.html') {
    items.push(`{"@type":"ListItem","position":1,"name":"${homeName}","item":"${homeUrl}"}`);
  } else {
    items.push(`{"@type":"ListItem","position":1,"name":"${homeName}","item":"${homeUrl}"}`);
    items.push(`{"@type":"ListItem","position":2,"name":"${crumb}","item":"${DOMAIN}/${langDir}${page}"}`);
  }
  return `<!-- JSON-LD: BreadcrumbList -->
<script type="application/ld+json">
{
  "@context":"https://schema.org",
  "@type":"BreadcrumbList",
  "itemListElement":[
    ${items.join(',\n    ')}
  ]
}
</script>`;
}

// Phase 4: HEAD 영역 마커
const HEAD_META_START_RE = /<!--\s*HEAD-META:START\s*-->/;
const HEAD_META_END_RE   = /<!--\s*HEAD-META:END\s*-->/;
const HEAD_JSONLD_ORG_START_RE = /<!--\s*HEAD-JSONLD-ORG:START\s*-->/;
const HEAD_JSONLD_ORG_END_RE   = /<!--\s*HEAD-JSONLD-ORG:END\s*-->/;

// Phase 4d 확장: PAGE-META 마커 (title/description/keywords/og:*/canonical/hreflang)
const PAGE_META_START_RE = /<!--\s*PAGE-META:START\s*-->/;
const PAGE_META_END_RE   = /<!--\s*PAGE-META:END\s*-->/;

// 특정 언어에 페이지 파일이 실제 존재하는지 — build-sitemap.js 와 동일 로직
function pageExistsLang(langCode, page) {
  const dir = LANG_DIR_MAP[langCode];
  return fs.existsSync(path.join(ROOT, dir, page));
}

// canonical/og:url 산출 — KO+index.html 만 root /, 나머지는 DOMAIN/langDir/page
function buildCanonical(langCode, page) {
  const dir = LANG_DIR_MAP[langCode];
  if (page === 'index.html' && langCode === 'ko') return `${DOMAIN}/`;
  return `${DOMAIN}/${dir}${page}`;
}

// hreflang 자동 — 파일이 존재하는 모든 언어 + x-default(→KO)
function buildAlternateLinks(page) {
  const lines = [];
  Object.keys(LANG_DIR_MAP).forEach(lc => {
    if (!pageExistsLang(lc, page)) return;
    const hl = HREFLANG_MAP[lc];
    const dir = LANG_DIR_MAP[lc];
    const href = (page === 'index.html' && lc === 'ko')
      ? `${DOMAIN}/`
      : `${DOMAIN}/${dir}${page}`;
    lines.push(`<link rel="alternate" hreflang="${hl}" href="${href}">`);
  });
  // x-default → KO (KO 페이지는 항상 존재한다고 가정)
  const xd = (page === 'index.html')
    ? `${DOMAIN}/`
    : `${DOMAIN}/${page}`;
  lines.push(`<link rel="alternate" hreflang="x-default" href="${xd}">`);
  return lines;
}

// PAGE-META 블록 본문 생성 — 마커 사이에 들어갈 멀티라인 텍스트
function buildPageMetaBlock(lang, page) {
  const data = PAGE_DATA[page] && PAGE_DATA[page][lang.code];
  if (!data) return '';
  const canonical = buildCanonical(lang.code, page);
  // og:image — 소셜 플랫폼 호환성을 위해 절대 URL 사용
  const ogImage = `${DOMAIN}/${data.ogImage}`;
  const lines = [];
  lines.push(`<title>${data.title}</title>`);
  lines.push(`<meta name="description" content="${data.description}">`);
  lines.push(`<meta name="keywords" content="${data.keywords}">`);
  lines.push(`<meta property="og:type" content="website">`);
  lines.push(`<meta property="og:title" content="${data.ogTitle}">`);
  lines.push(`<meta property="og:description" content="${data.ogDescription}">`);
  lines.push(`<meta property="og:image" content="${ogImage}">`);
  lines.push(`<meta property="og:url" content="${canonical}">`);
  lines.push(`<meta property="og:locale" content="${data.locale}">`);
  lines.push(`<link rel="canonical" href="${canonical}">`);
  lines.push(...buildAlternateLinks(page));
  return lines.join('\n');
}

// Phase 4c: TOKENS-CSS 영역 마커 (디자인 토큰 + utility + auto-elevation 외부화)
const CSS_TOKENS_START_RE = /\/\*\s*TOKENS-CSS:START\s*\*\//;
const CSS_TOKENS_END_RE   = /\/\*\s*TOKENS-CSS:END\s*\*\//;

// Phase 2: 인라인 CSS 영역 마커 (CSS 코멘트라 / 시작 / 끝 모두 슬래시-별)
const CSS_HDR_OVR_START_RE = /\/\*\s*HEADER-CSS:OVR-START\s*\*\//;
const CSS_HDR_OVR_END_RE   = /\/\*\s*HEADER-CSS:OVR-END\s*\*\//;
const CSS_HDR_BASE_START_RE = /\/\*\s*HEADER-CSS:BASE-START\s*\*\//;
const CSS_HDR_BASE_END_RE   = /\/\*\s*HEADER-CSS:BASE-END\s*\*\//;
const CSS_FTR_START_RE = /\/\*\s*FOOTER-CSS:START\s*\*\//;
const CSS_FTR_END_RE   = /\/\*\s*FOOTER-CSS:END\s*\*\//;

// 인라인 CSS 영역 비우기. 마커 보존, 마커 사이는 placeholder 한 줄로 치환.
function clearCssRegion(src, startRe, endRe, label) {
  const startM = src.match(startRe);
  if (!startM) return src;
  const startIdx = startM.index + startM[0].length;
  const afterStart = src.slice(startIdx);
  const endM = afterStart.match(endRe);
  if (!endM) return src;
  const endIdx = startIdx + endM.index;
  const placeholder = `\n/* ${label} — see styles/header.css or styles/footer.css */\n`;
  return src.slice(0, startIdx) + placeholder + src.slice(endIdx);
}

let processed = 0;
let skipped = 0;
const errors = [];

function processFile(lang, page) {
  const filePath = path.join(ROOT, lang.dir, page);
  if (!fs.existsSync(filePath)) {
    console.warn(`[skip] ${lang.dir}${page} (file not found)`);
    skipped++;
    return;
  }

  let src = fs.readFileSync(filePath, 'utf8');
  const orig = src;

  // 0a) HEAD-META 치환 (Phase 4a)
  let r0 = replaceBetween(src, HEAD_META_START_RE, HEAD_META_END_RE, tplHeadMeta[lang.code]);
  if (!r0.ok) { errors.push(`${lang.dir}${page}: HEAD-META ${r0.reason}`); return; }
  src = r0.src;

  // 0b) HEAD-JSONLD-ORG 치환 (Phase 4b)
  r0 = replaceBetween(src, HEAD_JSONLD_ORG_START_RE, HEAD_JSONLD_ORG_END_RE, tplHeadJsonldOrg[lang.code]);
  if (!r0.ok) { errors.push(`${lang.dir}${page}: HEAD-JSONLD-ORG ${r0.reason}`); return; }
  src = r0.src;

  // 0c) BREADCRUMB-JSONLD 치환 (Phase 4d) — pages.js 데이터 기반 자동 생성
  const bcContent = buildBreadcrumbJsonLd(lang.code, page);
  if (bcContent) {
    r0 = replaceBetween(src, BREADCRUMB_START_RE, BREADCRUMB_END_RE, bcContent);
    if (!r0.ok) { errors.push(`${lang.dir}${page}: BREADCRUMB-JSONLD ${r0.reason}`); return; }
    src = r0.src;
  }

  // 0d) PAGE-META 치환 (Phase 4d 확장)
  //     title / description / keywords / og:* / canonical / hreflang 자동 주입
  const pmContent = buildPageMetaBlock(lang, page);
  if (pmContent) {
    r0 = replaceBetween(src, PAGE_META_START_RE, PAGE_META_END_RE, pmContent);
    if (!r0.ok) { errors.push(`${lang.dir}${page}: PAGE-META ${r0.reason}`); return; }
    src = r0.src;
  }

  // 1) HEADER 치환 + 마커 라벨 통일 (lang 접미사 제거)
  const filledHeader = fillPlaceholders(tplHeader[lang.code], { PAGE_FILE: page });
  let r = replaceBetween(src, HEADER_START_RE, HEADER_END_RE, filledHeader,
    '<!-- ===== SHARED: HEADER v1.0 ===== -->',
    '<!-- ===== /SHARED: HEADER ===== -->');
  if (!r.ok) { errors.push(`${lang.dir}${page}: HEADER ${r.reason}`); return; }
  src = r.src;

  // 2) FOOTER 치환 + 마커 라벨 통일
  r = replaceBetween(src, FOOTER_START_RE, FOOTER_END_RE, tplFooter[lang.code],
    '<!-- ===== SHARED: FOOTER v1.0 ===== -->',
    '<!-- ===== /SHARED: FOOTER ===== -->');
  if (!r.ok) { errors.push(`${lang.dir}${page}: FOOTER ${r.reason}`); return; }
  src = r.src;

  // 3) JS 치환 + 마커 라벨 통일
  r = replaceBetween(src, JS_START_RE, JS_END_RE, tplScripts,
    '<!-- ===== SHARED: JS v1.0 ===== -->',
    '<!-- ===== /SHARED: JS ===== -->');
  if (!r.ok) { errors.push(`${lang.dir}${page}: JS ${r.reason}`); return; }
  src = r.src;

  // 4) <link> 태그 멱등 삽입
  src = ensureLink(src, lang.assetPrefix + 'styles/tokens.css');
  src = ensureLink(src, lang.assetPrefix + 'styles/header.css');
  src = ensureLink(src, lang.assetPrefix + 'styles/footer.css');

  // 5) Phase 2: 인라인 CSS 영역 비우기 (마커 보존, 콘텐츠만 placeholder로 치환)
  src = clearCssRegion(src, CSS_HDR_OVR_START_RE, CSS_HDR_OVR_END_RE, 'extracted: header v3 override');
  src = clearCssRegion(src, CSS_HDR_BASE_START_RE, CSS_HDR_BASE_END_RE, 'extracted: header base CSS');
  src = clearCssRegion(src, CSS_FTR_START_RE, CSS_FTR_END_RE, 'extracted: footer CSS');

  // 6) Phase 4c: TOKENS-CSS 영역 비우기 (:root + utility + auto-elevation)
  src = clearCssRegion(src, CSS_TOKENS_START_RE, CSS_TOKENS_END_RE, 'extracted: design tokens + typography utilities — see styles/tokens.css');

  if (src !== orig) {
    fs.writeFileSync(filePath, src, 'utf8');
    console.log(`✓ ${lang.dir}${page}`);
  } else {
    console.log(`= ${lang.dir}${page} (no change)`);
  }
  processed++;
}

console.log('━━━ Wellness HealthCare component build ━━━');
LANGS.forEach(lang => PAGES.forEach(page => processFile(lang, page)));
console.log('───────────────────────────────────────────');
console.log(`Processed: ${processed} · Skipped: ${skipped} · Errors: ${errors.length}`);
if (errors.length) {
  console.log('\nErrors:');
  errors.forEach(e => console.log('  ' + e));
  process.exit(1);
}
