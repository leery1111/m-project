# Wellness HealthCare — Shared Components v2.7

32 HTML 파일(KO 8 + EN 8 + ZH 8 + JP 8)의 공통 HEAD·헤더·푸터·JS·CSS 토큰·BreadcrumbList JSON-LD·Org JSON-LD·sitemap을 단일 진실 원본으로 관리하는 컴포넌트 시스템.

> **2026-04-27 v2.0** — 빌드타임 인클루드 (HTML/JS 동기화).
> **2026-04-27 v2.1** — 인라인 CSS 제거 + 마커 라벨 통일.
> **2026-04-28 v2.2** — lang-switch 드롭다운 + sitemap.xml 자동 생성.
> **2026-04-28 v2.3** — HEAD 공통 메타 + Organization JSON-LD 컴포넌트화.
> **2026-04-28 v2.4** — 일본어 4번째 언어 추가 (jp/index.html).
> **2026-04-28 v2.5** — JP 7페이지 확장 (32 파일).
> **2026-04-28 v2.6** — JP 본문 디테일 번역.
> **2026-04-28 v2.7** — Phase 4c (CSS 토큰 외부화 `styles/tokens.css`) + Phase 4d (BreadcrumbList 자동 `data/pages.js`).

---

## 디렉터리

```
랜딩페이지/
├── components/           ← 마크업 단일 진실 원본
│   ├── header.ko.html        한국어 헤더 (드롭다운 lang-switch)
│   ├── header.en.html        영문 헤더 (평면 lang-switch)
│   ├── header.zh.html        중문 헤더 (평면 lang-switch)
│   ├── footer.ko.html        한국어 푸터
│   ├── footer.en.html        영문 푸터
│   ├── footer.zh.html        중문 푸터
│   ├── scripts.html          공통 JS (3언어 동일)
│   └── README.md             이 파일
├── styles/
│   ├── header.css            헤더 CSS (3언어 공통, business.html v3 캐노니컬)
│   └── footer.css            푸터 CSS (3언어 공통)
├── scripts/
│   └── build-components.js   빌드 스크립트 (Node, 의존성 0)
└── *.html × 24               빌드 산출물
```

---

## 작업 흐름

### 1. 헤더/푸터/JS 수정

`components/header.{ko,en,zh}.html` 또는 `footer.{ko,en,zh}.html` 또는 `scripts.html` 직접 편집.

### 2. CSS 수정

`styles/header.css` 또는 `styles/footer.css` 직접 편집.

### 3. 빌드 실행

```bash
cd 랜딩페이지
node scripts/build-components.js
```

**1초 이내 24파일 자동 동기화**. npm 의존성 0, 외부 패키지 없음.

### 4. 검증

```bash
# 모든 24파일 헤더 마크업이 언어별 단일 해시인지 확인
for lang in "" "en/" "zh/"; do
  for f in index.html company.html business.html gluco-solution.html vcgm.html daily-organic.html 3balance.html contact.html; do
    s=$(grep -n "SHARED: HEADER v1.0" "${lang}${f}" | head -1 | cut -d: -f1)
    e=$(grep -n "/SHARED: HEADER" "${lang}${f}" | head -1 | cut -d: -f1)
    sed -n "$((s+1)),$((e-1))p" "${lang}${f}" | sed 's|href="[^"]*\.html"|href="X"|g' | md5sum | cut -d' ' -f1
  done
done | sort | uniq -c
# → 정상: 정확히 3개 라인 (각 8) 출력. 4개 이상이면 분기 발생
```

---

## 동작 원리

### 마커 기반 치환

24개 HTML 파일은 다음 4쌍의 마커를 보유 (CLAUDE.md v1.0 spec 그대로):

```html
<!-- ===== SHARED: HEAD v1.0 ===== -->     ← (이 컴포넌트는 미관리, 차후 v2)
<!-- ===== /SHARED: HEAD ===== -->

<!-- ===== SHARED: HEADER v1.0 ===== -->   ← 이 사이를 header.{lang}.html로 치환
<!-- ===== /SHARED: HEADER ===== -->

<!-- ===== SHARED: FOOTER v1.0 ===== -->   ← 이 사이를 footer.{lang}.html로 치환
<!-- ===== /SHARED: FOOTER ===== -->

<!-- ===== SHARED: JS v1.0 ===== -->       ← 이 사이를 scripts.html로 치환
<!-- ===== /SHARED: JS ===== -->
```

빌드 스크립트는 **마커 자체는 보존**, 마커 사이 콘텐츠만 교체.

### 페이지별 변수 주입

헤더 템플릿의 `{{PAGE_FILE}}` 플레이스홀더는 빌드 시 페이지 파일명으로 치환:

| 페이지 | KO 헤더 lang-switch | EN 헤더 lang-switch | ZH 헤더 lang-switch |
|---|---|---|---|
| `business.html` | `href="business.html"` (active) / `en/business.html` / `zh/business.html` | `../business.html` / `business.html` (active) / `../zh/business.html` | `../business.html` / `../en/business.html` / `business.html` (active) |

### 활성 메뉴 표시

`<body data-page="X">` 어트리뷰트와 `scripts.html` 내부의 JS가 자동 처리:

```js
var map={home:null,company:'company',business:'company',gluco:'gluco',vcgm:'gluco',organic:'organic','3balance':'3balance'};
```

따라서 빌드 시 active 클래스를 HTML에 미리 박을 필요 없음.

### 외부 CSS 자동 연결

빌드 스크립트가 각 HTML의 `<head>` 안에 `<link rel="stylesheet" href="…/styles/{header,footer}.css">`를 멱등 삽입.

- KO 루트: `styles/header.css`
- EN/ZH (`en/`, `zh/` 하위): `../styles/header.css`

기존 인라인 `<style>` 블록은 그대로 잔존하며, `<link>`가 후행 적용되어 외부 CSS가 우선합니다 (override). Phase 2 작업으로 인라인 헤더/푸터 CSS 제거 예정.

---

## 주의사항

### ⚠️ 직접 편집 금지

- 24개 HTML 파일의 `<!-- ===== SHARED: HEADER v1.0 ===== -->` ~ `<!-- ===== /SHARED: HEADER ===== -->` 사이를 **수동 편집하지 말 것**. 다음 빌드 시 덮어쓰기됨.
- 헤더 변경은 항상 `components/header.{lang}.html` → `node scripts/build-components.js` 순서로.

### CLAUDE.md "24파일 동기화" 규칙 자동화

이전 규칙 ("24파일 동시 수정 필수")는 빌드 스크립트로 자동화됨. 이제는:

> **`components/`만 수정 → 빌드 스크립트 실행 → 24파일 자동 동기**

### Phase 2 완료 (v2.1)

- ✅ 인라인 `<style>` 안의 헤더/푸터 CSS 영역 제거 — 24파일 마커 사이 placeholder로 대체
- ✅ HEADER/FOOTER/JS 마커 라벨 통일 — `(EN)` `(ZH-CN)` 접미사 제거 (HEAD 마커는 spec 그대로 보존)

### Phase 3 완료 (v2.2)

- ✅ EN/ZH lang-switch 평면 토글 → KO 드롭다운으로 통일. 24/24 파일 동일 마크업
- ✅ sitemap.xml 자동 생성 — `scripts/build-sitemap.js`. 25 URL, hreflang ko/en/zh-CN/x-default 양방향 자동, 우선순위/changefreq 정책 함수화

### Phase 4 (4a + 4b) 완료 (v2.3)

- ✅ **공통 메타 컴포넌트화** — `components/head-meta.{ko,en,zh}.html`. charset/viewport/robots/twitter:card/favicon/preconnect×2/font CSS link (ZH는 + Baidu meta + 추가 폰트). 24파일 통일
- ✅ **Organization JSON-LD 컴포넌트화** — `components/head-jsonld-org.{ko,en,zh}.html`. 공식 한 줄 문장(description) + 회사 정보. 24파일 통일
- ✅ **drift 자동 정정 부수효과**: foundingDate `2012` → `2026-03` (KO 7건, EN 6건, ZH 6건), en/zh business.html의 streetAddress 변형, zh/business.html 폰트 family 순서 — 모두 캐노니컬로 통일
- ✅ 신규 1회성 스크립트 `scripts/mark-head-blocks.js` — 24파일 SHARED:HEAD 영역에 `<!-- HEAD-META:* --> <!-- HEAD-JSONLD-ORG:* -->` 마커 쌍 삽입

### Phase 5/6 완료 (v2.4 → v2.5)

- ✅ **Phase 5 (v2.4)**: 일본어 4번째 언어 추가 — `jp/index.html` 단일 랜딩 + 인프라
- ✅ **Phase 6 (v2.5)**: JP 7페이지 확장 — company/business/gluco-solution/vcgm/daily-organic/3balance/contact. KO/EN/ZH와 완전 대칭 32파일
  - 메타·SEO 100% 일본어 (title, description, keywords, og:*, canonical, hreflang)
  - BreadcrumbList JSON-LD 일본어
  - Hero h1/lead 일본어
  - skip link / mobile-cta / back-to-top 일본어
- ✅ 헤더/푸터/HEAD-META/Org JSON-LD 32파일 동시 자동 동기

### Phase 4c / 4d 완료 (v2.7)

- ✅ **Phase 4c. CSS 토큰 외부화** — `styles/tokens.css` 신규. :root 디자인 토큰 + Typography utility (.t-display-xl 등 10종) + Auto-elevation. 언어별 폰트 폴백을 `html[lang="zh-CN"]:root` / `html[lang="ja"]:root` 셀렉터로 분기. 평균 -44~-68 라인/파일 절감
- ✅ **Phase 4d. BreadcrumbList JSON-LD 자동 생성** — `data/pages.js` 신규 (8 페이지 × 4 언어 = 32 entries 매트릭스). 빌드 시 페이지·언어별 BreadcrumbList JSON-LD 자동 생성. index.html은 단일 노드, 기타 페이지는 2단(Home → Page)
- ✅ JP vCGM phone mockup + watermark 일본어화

### Phase 4 잔여 (선택적 별도 스프린트)

- **4d 확장**: title / description / keywords / og:* / canonical / hreflang 까지 `data/pages.js`로 통합. 현재는 페이지별 자율 (carefully crafted text). 통합 시 메타 변경 시 1파일만 수정
- **그 외**: robots.txt 자동 갱신, 번체(zh-TW) 확장

### 새 페이지 추가 시

1. `components/header.{lang}.html`의 nav 메뉴에 항목 추가
2. `scripts/build-components.js`의 `PAGES` 배열에 파일명 추가
3. `scripts.html`의 `data-page → menu key` 매핑 갱신 (필요 시)
4. 새 HTML 파일에 4개 SHARED 마커 4쌍 삽입
5. `node scripts/build-components.js` 실행
