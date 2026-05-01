#!/usr/bin/env node
/**
 * Wellness HealthCare — Page Meta Extractor (one-shot, Phase 4d)
 *
 * 32 HTML 파일에서 다음 메타를 자동 추출하여 pages.meta.extracted.json 으로 저장:
 *   - title
 *   - meta[name=description]
 *   - meta[name=keywords]
 *   - meta[property=og:type]
 *   - meta[property=og:title]
 *   - meta[property=og:description]
 *   - meta[property=og:image]
 *   - meta[property=og:url]
 *   - meta[property=og:locale]
 *   - link[rel=canonical]
 *   - link[rel=alternate][hreflang=*] (배열)
 *
 * 실행: node scripts/extract-page-meta.js
 *   → 출력: data/pages.meta.extracted.json
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const PAGES = [
  'index.html', 'company.html', 'business.html', 'gluco-solution.html',
  'vcgm.html', 'daily-organic.html', '3balance.html', 'contact.html',
];

const LANGS = [
  { code: 'ko', dir: '' },
  { code: 'en', dir: 'en/' },
  { code: 'zh', dir: 'zh/' },
  { code: 'jp', dir: 'jp/' },
];

function decodeEntities(s) {
  if (!s) return s;
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function matchOne(re, src) {
  const m = src.match(re);
  return m ? decodeEntities(m[1].trim()) : null;
}

function matchAll(re, src) {
  const out = [];
  let m;
  const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  while ((m = r.exec(src)) !== null) {
    out.push(m);
    if (m.index === r.lastIndex) r.lastIndex++;
  }
  return out;
}

function extract(src) {
  const r = {};
  r.title = matchOne(/<title>([\s\S]*?)<\/title>/i, src);
  r.description = matchOne(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.keywords = matchOne(/<meta\s+name=["']keywords["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.ogType = matchOne(/<meta\s+property=["']og:type["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.ogTitle = matchOne(/<meta\s+property=["']og:title["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.ogDescription = matchOne(/<meta\s+property=["']og:description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.ogImage = matchOne(/<meta\s+property=["']og:image["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.ogUrl = matchOne(/<meta\s+property=["']og:url["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.ogLocale = matchOne(/<meta\s+property=["']og:locale["']\s+content=["']([\s\S]*?)["']\s*\/?>/i, src);
  r.canonical = matchOne(/<link\s+rel=["']canonical["']\s+href=["']([\s\S]*?)["']\s*\/?>/i, src);

  const altMatches = matchAll(
    /<link\s+rel=["']alternate["']\s+hreflang=["']([^"']+)["']\s+href=["']([^"']+)["']\s*\/?>/gi,
    src
  );
  r.alternates = altMatches.map(m => ({ hreflang: m[1], href: m[2] }));
  return r;
}

const result = {};
let okCount = 0, missCount = 0;

for (const lang of LANGS) {
  for (const page of PAGES) {
    const fp = path.join(ROOT, lang.dir, page);
    if (!fs.existsSync(fp)) {
      console.warn(`[skip] ${lang.dir}${page}`);
      missCount++;
      continue;
    }
    const src = fs.readFileSync(fp, 'utf8');
    const meta = extract(src);
    if (!result[page]) result[page] = {};
    result[page][lang.code] = meta;
    okCount++;
    console.log(`✓ ${lang.dir}${page}  title=${(meta.title||'').slice(0,40)}…`);
  }
}

const outPath = path.join(ROOT, 'data', 'pages.meta.extracted.json');
fs.writeFileSync(outPath, JSON.stringify(result, null, 2), 'utf8');
console.log(`\nWrote ${outPath}`);
console.log(`OK: ${okCount}  Skip: ${missCount}`);
