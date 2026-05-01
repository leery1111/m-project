#!/usr/bin/env node
/**
 * Wellness HealthCare — Sitemap Build Script v1.0
 *
 * 사용법:
 *   node scripts/build-sitemap.js               # 갱신 후 sitemap.xml 덮어쓰기
 *   node scripts/build-sitemap.js --dry-run     # stdout 출력만, 파일 수정 X
 *   node scripts/build-sitemap.js --check       # 기존 sitemap.xml과 diff
 *
 * 산출물: sitemap.xml (25 URL, hreflang 4종 양방향)
 *
 * 우선순위 정책:
 *   /             1.0 weekly   (도메인 루트)
 *   /index.html   KO 1.0 / EN·ZH 0.9   (메인 페이지)
 *   /contact.html KO 0.8 / EN·ZH 0.7   (문의)
 *   /business.html KO 0.8 / EN·ZH 0.8  (사업영역)
 *   기타 제품 페이지 KO 0.9 / EN·ZH 0.8 (company/gluco/vcgm/organic/3balance)
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://www.wellness-hc.com';

const PAGES = [
  'index.html', 'company.html', 'business.html', 'patents.html', 'managers.html', 'gluco-solution.html',
  'vcgm.html', 'daily-organic.html', '3balance.html', 'contact.html',
];

const LANGS = [
  { code: 'ko',    dir: '',     hreflang: 'ko'    },
  { code: 'en',    dir: 'en/',  hreflang: 'en'    },
  { code: 'zh-CN', dir: 'zh/',  hreflang: 'zh-CN' },
  { code: 'ja',    dir: 'jp/',  hreflang: 'ja'    },
];

// ─── 우선순위 정책 ─────────────────────────────────────────────
function getPriority(langCode, page) {
  // 0.7 — 비-KO contact (낮은 우선순위)
  // 0.8 — 비-KO 제품 페이지, KO contact/business
  // 0.9 — KO 제품 페이지, 비-KO index
  // 1.0 — KO index (메인)
  // KO 외 모든 언어(en/zh-CN/ja)를 동일한 우선순위 정책으로 취급
  const isKo = langCode === 'ko';
  if (page === 'index.html') return isKo ? '1.0' : '0.9';
  if (page === 'contact.html') return isKo ? '0.8' : '0.7';
  if (page === 'business.html') return '0.8';
  // company, gluco-solution, vcgm, daily-organic, 3balance
  return isKo ? '0.9' : '0.8';
}

function getChangefreq(langCode, page) {
  // index.html 만 weekly. 나머지 monthly
  return (langCode === 'ko' && page === 'index.html') ? 'weekly' : 'monthly';
}

// ─── 빌드 ─────────────────────────────────────────────────────
function todayISO() {
  // YYYY-MM-DD UTC
  return new Date().toISOString().slice(0, 10);
}

// 특정 언어에 해당 페이지 파일이 실제 존재하는지 확인
function pageExists(langDir, page) {
  return fs.existsSync(path.join(ROOT, langDir, page));
}

function alternateLinks(page, currentLangCode) {
  // 모든 URL은 ko/en/zh-CN/[ja]/x-default alternate 보유.
  // 특정 언어에 해당 페이지가 없으면 그 언어의 hreflang은 생략 (Google 정책: 상이 콘텐츠 매핑 방지).
  // 특수 케이스: index.html 의 ko alternate는 도메인 루트 `/` (KO canonical과 일치).
  const lines = [];
  LANGS.forEach(l => {
    if (!pageExists(l.dir, page)) return; // 파일 없으면 hreflang 생략
    let href;
    if (page === 'index.html' && l.code === 'ko' && currentLangCode !== 'ko') {
      href = `${DOMAIN}/`;
    } else {
      href = `${DOMAIN}/${l.dir}${page}`;
    }
    lines.push(`    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${href}"/>`);
  });
  // x-default = KO 버전과 일치 (KO 버전은 항상 존재한다고 가정)
  let xDefault;
  if (page === 'index.html' && currentLangCode !== 'ko') {
    xDefault = `${DOMAIN}/`;
  } else {
    xDefault = `${DOMAIN}/${LANGS[0].dir}${page}`;
  }
  lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefault}"/>`);
  return lines.join('\n');
}

function urlBlock(loc, priority, changefreq, alternates, lastmod) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`;
}

function buildSitemap() {
  const lastmod = todayISO();
  const blocks = [];

  // 루트 (도메인 자체) — KO canonical은 `/` (index.html이 아님). EN/ZH alternate는 각자 index.html.
  blocks.push(urlBlock(
    `${DOMAIN}/`,
    '1.0',
    'weekly',
    `    <xhtml:link rel="alternate" hreflang="ko" href="${DOMAIN}/"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="en" href="${DOMAIN}/en/index.html"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${DOMAIN}/zh/index.html"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${DOMAIN}/"/>`,
    lastmod
  ));

  // 8 페이지 × N 언어. 실제 존재하는 파일만 sitemap에 포함 (JP는 점진 확장 예정)
  LANGS.forEach(lang => PAGES.forEach(page => {
    if (!pageExists(lang.dir, page)) return;
    const loc = `${DOMAIN}/${lang.dir}${page}`;
    blocks.push(urlBlock(
      loc,
      getPriority(lang.code, page),
      getChangefreq(lang.code, page),
      alternateLinks(page, lang.code),
      lastmod
    ));
  }));

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <!-- ============================================================
       Wellness HealthCare sitemap (auto-generated)
       Source: scripts/build-sitemap.js
       URLs: ${1 + PAGES.length * LANGS.length} (root + KO ${PAGES.length} + EN ${PAGES.length} + ZH ${PAGES.length})
       hreflang: ko / en / zh-CN / x-default 양방향 전수
       Last build: ${lastmod}
       ⚠️ DO NOT edit by hand. Run: node scripts/build-sitemap.js
       ============================================================ -->

${blocks.join('\n\n')}

</urlset>
`;
}

// ─── 실행 ─────────────────────────────────────────────────────
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const isCheck = args.includes('--check');

const sitemap = buildSitemap();
const target = path.join(ROOT, 'sitemap.xml');

if (isDryRun) {
  process.stdout.write(sitemap);
  process.exit(0);
}

if (isCheck) {
  const existing = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
  const same = existing === sitemap;
  if (same) {
    console.log('✓ sitemap.xml is up to date.');
    process.exit(0);
  }
  console.log('⚠ sitemap.xml differs from build output. Run without --check to apply.');
  process.exit(1);
}

fs.writeFileSync(target, sitemap, 'utf8');
const urls = (sitemap.match(/<url>/g) || []).length;
console.log(`✓ sitemap.xml updated. ${urls} URLs.`);
