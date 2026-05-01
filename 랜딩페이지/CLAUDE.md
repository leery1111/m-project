# 웰니스헬스케어 랜딩페이지 — Claude Code 프로젝트 컨텍스트

> 웰니스헬스케어 공식 홈페이지 (**한국어 8 + 영문 8 + 중문 8 + 일본어 8 = 총 32파일. KO/EN/ZH/JP 완전 대칭 4언어 구조**)
> 디지털 헬스케어 + 메디컬푸드 두 기둥을 전면에 세우는 랜딩
> 한국어 파일: `index.html` (메인) · `company.html` · `business.html` · `gluco-solution.html` · `vcgm.html` · `daily-organic.html` · `3balance.html` · `contact.html`
> 영문 파일: `en/index.html` · `en/company.html` · `en/business.html` · `en/gluco-solution.html` · `en/vcgm.html` · `en/daily-organic.html` · `en/3balance.html` · `en/contact.html` *(해외 바이어·파트너 B2B 톤)*
> 중문 파일: `zh/index.html` · `zh/company.html` · `zh/business.html` · `zh/gluco-solution.html` · `zh/vcgm.html` · `zh/daily-organic.html` · `zh/3balance.html` · `zh/contact.html` *(중국 본토 B2B 톤 — 간체 zh-CN, Noto Sans SC/Noto Serif SC 폰트, Baidu `baidu-site-verification` placeholder 준비)*
> 일본 파일 (Phase 5 도입, Phase 6 8페이지 확장, Phase 7 본문 번역 완료 2026-04-28): `jp/index.html` · `jp/company.html` · `jp/business.html` · `jp/gluco-solution.html` · `jp/vcgm.html` · `jp/daily-organic.html` · `jp/3balance.html` · `jp/contact.html` *(일본 시장 B2B 톤, lang=ja, og:locale=ja_JP, Noto Sans JP/Noto Serif JP 폰트. KO/EN/ZH와 완전 대칭 8페이지 — 헤더/푸터/메타/Org JSON-LD 컴포넌트 + 메타·BreadcrumbList·Hero·본문 디테일(Mission/Vision, 3 Areas, How it works, Process, FAQ, CTA 등) 모두 일본어 번역 완료)*
> **vCGM 앱 프로젝트(`../CLAUDE.md`)와 분리된 독립 컨텍스트**
> 공통 컴포넌트 v2.8 (2026-04-28): **+ Phase 4d 확장 (PAGE-META 자동 생성)** — 32 HTML파일 + sitemap.xml 33 URLs. `data/pages.js` 단일 매트릭스(8×4)에 BreadcrumbList + title/description/keywords/og:* 데이터 통합. canonical/og:url/og:type/hreflang은 룰 기반 자동 생성 (DOMAIN + LANG_DIR_MAP + pageExists). 32파일 모든 PAGE-META 영역이 빌드 시 자동 동기화 → 페이지명/메타카피 변경 시 1파일만 수정. 자세한 워크플로우: `components/README.md`
> **기준 파일**: 모든 문서·하위 페이지는 `index.html`(한국어 메인)을 단일 진실 원본(Source of Truth)으로 간주한다. 영문판/중문판은 한국어판 구조를 그대로 복제한 뒤 본문만 번역하는 방식을 원칙으로 한다.

---

## 🎬 다음 대화 시작 가이드 (2026-04-28 핸드오프, v2.8 완료 시점)

**현재 상태**: 32 HTML 파일 (KO 8 + EN 8 + ZH 8 + JP 8) 4언어 완전 대칭, sitemap 33 URLs.
컴포넌트 시스템 v2.8 완료 — `components/` (18 파일) + `styles/` (3 파일: tokens/header/footer) + `data/pages.js` (메타 통합 v2.0) + `scripts/` (8 빌드 스크립트). 빌드: `node scripts/build-components.js && node scripts/build-sitemap.js`로 32파일 + sitemap 자동 동기화. 멱등 32/32 ✅

### Phase 4d 확장 (메타 통합) 완료 — 즉시 이어갈 후속 작업

`data/pages.js` 단일 매트릭스(8×4)에 **title / description / keywords / ogTitle / ogDescription / ogImage** 데이터 통합 완료. **canonical / og:url / og:type / og:locale / hreflang**은 빌드 시 룰 기반으로 자동 생성. 32파일 PAGE-META 영역이 빌드 멱등.

**부가 효과 (정합성 정정)**:
- 이전: 32파일 hreflang 알터네이트가 페이지마다 2~5개로 불일치 (KO/EN 하위는 ko/en 만, JP만 5종 등)
- 이후: 모든 32파일이 ko/en/zh-CN/ja/x-default 5종으로 통일 (build-sitemap.js의 pageExists 로직 재사용)
- 결과: SEO crawler에 일관된 다국어 매핑 노출 + sitemap.xml 과 PAGE-META 알터네이트 완전 일치

**다음 후보 작업**:
1. **메타 카피 SEO 튜닝** — 현재는 추출본 그대로. 페이지별 title 60자 이하·description 160자 이하 가이드 점검
2. **twitter:title/description 추가** — 현재 `twitter:card`만 HEAD-META에 공통. 페이지별 트위터 메타가 필요하면 PAGE-META에 슬롯 추가
3. **데이터 검증 스크립트** — `scripts/validate-pages.js` (title 60자, description 160자, keywords 누락 검출 등)
4. **`pages.meta.extracted.json` 정리** — Phase 4d 마이그레이션 완료 후 산출물. 보관 기간 결정 (1주 후 삭제 권장)
5. **CSS 토큰 다음 그룹 추출** — Phase 4c 후속. 현재 외부화: 디자인 토큰. 다음 후보: 카드/버튼/탭 컴포넌트 클래스

### 새 대화 첫 메시지 예시
```
c:\Users\SAMSUNG\Desktop\앱개발\글루코\랜딩페이지\ 작업 이어갑니다.
CLAUDE.md "다음 대화 시작 가이드" 정독 후 [원하는 작업] 진행해주세요.
```

### 현재 마커 인벤토리 (참고)

각 HTML 파일에 박혀 있는 빌드 시스템 마커 (총 10쌍):

| 마커 쌍 | 위치 | 콘텐츠 소스 |
|---|---|---|
| `<!-- ===== SHARED: HEAD v1.0 ===== -->` | `<head>` 영역 전체 | 외부 (마커 + 컴포넌트) |
| `<!-- HEAD-META:START/END -->` | head 내 공통 메타 | `components/head-meta.{lang}.html` |
| `<!-- HEAD-JSONLD-ORG:START/END -->` | Organization JSON-LD | `components/head-jsonld-org.{lang}.html` |
| `<!-- BREADCRUMB-JSONLD:START/END -->` | BreadcrumbList JSON-LD | `data/pages.js` (자동 생성) |
| `<!-- PAGE-META:START/END -->` | title/description/keywords/og:*/canonical/hreflang | `data/pages.js` (자동 생성, Phase 4d 확장) |
| `/* TOKENS-CSS:START/END */` | 인라인 `<style>` 내 | `styles/tokens.css` (link로 후행 적용) |
| `/* HEADER-CSS:OVR-START/END */` | 인라인 `<style>` 내 | `styles/header.css` (link로 후행 적용) |
| `/* HEADER-CSS:BASE-START/END */` | 인라인 `<style>` 내 | `styles/header.css` (link로 후행 적용) |
| `/* FOOTER-CSS:START/END */` | 인라인 `<style>` 내 | `styles/footer.css` (link로 후행 적용) |
| `<!-- ===== SHARED: HEADER v1.0 ===== -->` | body 헤더 | `components/header.{lang}.html` |
| `<!-- ===== SHARED: FOOTER v1.0 ===== -->` | body 푸터 | `components/footer.{lang}.html` |
| `<!-- ===== SHARED: JS v1.0 ===== -->` | body 끝 JS | `components/scripts.html` |

**Phase 4d 확장 완료 (2026-04-28)**: `<!-- PAGE-META:START/END -->` 추가됨. 32파일 모두 자동 주입 멱등 검증.

### 검증 명령 (현재 상태 재확인용)

```bash
cd 랜딩페이지

# 빌드 멱등성 (32/32 변경 없음)
node scripts/build-components.js
node scripts/build-components.js | grep -c "no change"

# sitemap 일관성
node scripts/build-sitemap.js --check

# 마커 카운트 (jp/business.html 기준 ~20)
grep -c "TOKENS-CSS:\|HEAD-META:\|HEAD-JSONLD-ORG:\|BREADCRUMB-JSONLD:\|HEADER-CSS:\|FOOTER-CSS:\|SHARED:" jp/business.html

# 32파일 BreadcrumbList 자동 생성 검증 (페이지명 + 언어 매칭)
sed -n '/BREADCRUMB-JSONLD:START/,/BREADCRUMB-JSONLD:END/p' jp/vcgm.html
```

---

## 🎯 이 페이지의 목적

1. **AI 검색 최적화**: 챗봇/검색엔진이 "웰니스헬스케어"를 정확히 인식하도록 공식 정보원 제공
2. **정체성 일원화**: 제품만 파는 회사가 아니라 **디지털 헬스케어·메디컬푸드 회사**임을 고정
3. **디지털 헬스케어 + 메디컬푸드 부각**: 개별 제품 소개보다 두 기둥(Pillar) 전략이 더 크게 노출
4. **중장년층 친화**: 쉬운 말, 큰 글씨, 짧은 문장

---

## 🧭 지휘체계 (이 프로젝트 작업 시)

- **최종 지휘**: 사용자
- **서브 지휘**: Claude (메인 에이전트)
- **하부 조직 파이프라인**: planner → 시장조사 → 실행자(generator) → 디자인 → 평가자 → CX
- 각 단계는 필요 시 서브에이전트로 위임, 결과는 사용자에게 중간 보고

---

## 🔒 절대 규칙 (RULES)

### 🚨 index.html 수정 금지 (업데이트 마무리 작업 중)
- `index.html`은 **현재 동결 상태**. 직접 편집·재작성·포맷 변경 모두 금지.
- 하위 페이지(`company`/`gluco-solution`/`vcgm`/`daily-organic`/`3balance`/`contact`)나 `CLAUDE.md`·`sitemap.xml`·`robots.txt`만 수정 허용.
- 하위 페이지 작업 시 index.html의 헤더/푸터/공식 한 줄 문장/JSON-LD 형식을 **그대로 복제**하여 정합성 유지.

### 공통 컴포넌트 시스템 (v2.0 — 2026-04-27 빌드타임 인클루드 도입)

**기존 (v1.x, 2026-04-09 ~ 2026-04-26)**: 24파일에 HEAD/HEADER/FOOTER/JS 4블록 복붙, 수동 동기화. **결과**: KO 4 / EN 2 / ZH 8 = 14/24 헤더 분기 발생 → 사용자가 `business.html`만 수정되고 `index.html` 누락 보고

**현재 (v2.0)**: 빌드타임 인클루드 (Node 스크립트, 의존성 0). 단일 진실 원본은 `components/`. 24파일은 빌드 산출물.

```
랜딩페이지/
├── components/                      ← ★ 단일 진실 원본 (헤더/푸터/JS 마크업)
│   ├── header.ko.html / .en.html / .zh.html      (lang-switch URL은 {{PAGE_FILE}} 플레이스홀더)
│   ├── footer.ko.html / .en.html / .zh.html
│   ├── scripts.html                              (3언어 동일 JS)
│   └── README.md                                 (워크플로우 문서)
├── styles/                          ← ★ 단일 진실 원본 (헤더/푸터 CSS)
│   ├── header.css                                (business.html v3 캐노니컬, 75줄)
│   └── footer.css                                (13줄)
└── scripts/
    └── build-components.js                       (Node 빌드 스크립트, npm 의존성 0)
```

**워크플로우**:
1. `components/header.{lang}.html` (또는 footer/scripts) 또는 `styles/header.css` 편집
2. `node scripts/build-components.js` 실행 (1초 이내)
3. 24파일이 마커 사이만 자동 치환됨. 멱등 (여러 번 실행해도 동일)

**기존 마커 4쌍 그대로 보존** (CLAUDE.md v1.0 spec과 호환):
- `<!-- ===== SHARED: HEAD v1.0 ===== -->` — 미관리 (페이지별 메타·JSON-LD 차이로 차후 v3에서 컴포넌트화 검토)
- `<!-- ===== SHARED: HEADER v1.0 ===== -->` ~ `<!-- ===== /SHARED: HEADER ===== -->` ← **자동 동기**
- `<!-- ===== SHARED: FOOTER v1.0 ===== -->` ~ `<!-- ===== /SHARED: FOOTER ===== -->` ← **자동 동기**
- `<!-- ===== SHARED: JS v1.0 ===== -->` ~ `<!-- ===== /SHARED: JS ===== -->` ← **자동 동기**

**외부 CSS 자동 연결**: 빌드 스크립트가 `<head>` 안 `</style>` 직후, `<!-- ===== /SHARED: HEAD ===== -->` 직전에 `<link rel="stylesheet" href="…/styles/{header,footer}.css">` 멱등 삽입. KO=`styles/...`, EN/ZH=`../styles/...`. 기존 인라인 `<style>` 헤더/푸터 CSS는 잔존하나 `<link>`가 후행 적용되어 외부 CSS 우선 (Phase 2에서 인라인 정리 예정).

**검증 명령**:
```bash
# 24파일 헤더 마크업이 언어별 단일 해시인지 (정상: 정확히 3종)
for lang in "" "en/" "zh/"; do
  for f in index.html company.html business.html gluco-solution.html vcgm.html daily-organic.html 3balance.html contact.html; do
    s=$(grep -n "SHARED: HEADER v1.0" "${lang}${f}" | head -1 | cut -d: -f1)
    e=$(grep -n "/SHARED: HEADER" "${lang}${f}" | head -1 | cut -d: -f1)
    sed -n "$((s+1)),$((e-1))p" "${lang}${f}" | sed 's|href="[^"]*\.html"|href="X"|g' | md5sum | cut -d' ' -f1
  done
done | sort | uniq -c
# → 3 라인 (각 8회), 4 이상이면 분기 발생

# 언어 스위처 검증 (변동 없음): grep -c ">中<" 모든 HTML에서 1
# 중문판 내부 ../en/* 잔존 검증 (변동 없음): 각 zh/*.html 당 정확히 1
```

**규칙 변경**:
- ❌ 이전: "24파일 동시 수정 필수"
- ✅ 현재: **`components/`만 수정 → 빌드 스크립트 1회 실행**. 24파일 직접 편집 금지 (마커 사이는 빌드가 덮어씀)
- 신규 페이지 추가 시: `scripts/build-components.js`의 `PAGES` 배열에 파일명 추가 + 4개 마커 4쌍을 신규 HTML에 삽입

### 중문판(`/zh/*`) 작업 규칙
- **범위**: **8페이지 완전 구축 완료** (index / company / gluco-solution / vcgm / daily-organic / 3balance / contact). KO/EN과 완전 대칭
- **타깃**: 중국 본토 B2B (OEM · 代理经销 · 跨境合作). 간체(zh-CN / zh-Hans), 본토 B2B 톤
- **내부 링크 규칙**: zh 8페이지는 서로 로컬 경로로 연결(`company.html` 등). 각 zh 파일당 `../en/*` 링크는 **언어 스위처 EN 버튼 1건만** 잔존 (정상)
- **상대 경로**: `../img/*` · `../home-img/*` · `../product-img/*` (영문판과 동일 규칙)
- **언어 스위처**: `KO → ../index.html` / `EN → ../en/index.html` / `中 → index.html (active)`
- **회사명 영문 우선**: `Wellness HealthCare` 그대로 유지, 첫 등장 시 `（韩国健康保健）` 병기. 한국어 `웰니스헬스케어`는 주소/푸터/병기 4곳 이내 유지(병기 표기 의도적 잔존)
- **대표명**: `Soyeong Choo（추소영 · 康复设计师 Anna）` — 본인 확인된 한자 이름이 있으면 秋素英 형태로 교체
- **공식 한 줄 문장 v2** (3곳 동일 반복 — Hero / Footer-brand / JSON-LD Organization `description`. meta `description`은 페이지별 자율):
  > Wellness HealthCare（韩国健康保健 · 웰니스헬스케어）将数字健康与零添加医疗食品相连，把饮食、血糖、生活记录与 AI 教练融为一个系统。
- **CTA**: `合作咨询`(Partnership Inquiry) + `发送邮件`(Email). 메일 subject에 `(ZH)` 태그 포함 (`Inquiry (ZH) from Wellness HealthCare website`)
- **폰트**: Noto Sans SC + Noto Serif SC 구글폰트 추가 로드. body `font-family`에 `'Noto Sans SC'` + `'PingFang SC','Microsoft YaHei'` 폴백 삽입. `.num-display`에 `'Noto Serif SC'` 추가
- **Baidu SEO**: `<meta name="baidu-site-verification" content="placeholder">` — 실제 Baidu Zhanzhang 등록 시 교체
- **OG locale**: `og:locale=zh_CN` + alternate `ko_KR` · `en_US` 2개
- **JSON-LD**: Organization / Product+SoftwareApplication / BreadcrumbList 3종 간체로 재작성. SoftwareApplication `inLanguage:["ko","en","zh-CN"]` 필수
- **hreflang 규칙 (중요)**: `zh/index.html` HEAD에는 ko/en/zh-CN/x-default 4종 모두 선언. **그러나 KO/EN의 하위 페이지(company.html 등)에는 `hreflang="zh-CN"`을 넣지 않는다** — 중국어 대응 페이지가 없어 Google이 상이 콘텐츠 매핑으로 판단할 수 있음. 언어 스위처는 UX 장치라서 문제없음

### 영문판(`/en/*`) 작업 규칙
- **상대 경로**: 영문판 HTML에서 상위 자산 참조 시 `../img/logo.png` · `../home-img/*` · `../product-img/*` 형식 (HTML에서 한글 폴더 직접 참조는 피하고 영문 경로만 사용)
- **언어 스위처**: 각 영문 페이지의 `.lang-switch`는 `KO → ../{파일명}.html` / `EN → {파일명}.html (active)` 양방향 링크
- **영문 내부 링크 승격**: 영문판이 존재하는 대응 페이지의 헤더·푸터·본문 링크는 `../xxx.html` → `xxx.html`로 승격. 영문판 없는 외부 한국어 채널(Naver Cafe / 한국어 YouTube / 자사몰)에만 `<em style="font-style:normal;opacity:.6">· KR</em>` 표시 유지
- **영문 병기 원칙**: 회사명·주소·고유명사(제품 공식 한글명)는 영문 표기 뒤 한글 괄호 병기. 예) `Wellness HealthCare (웰니스헬스케어)`, `Premium Glucose Solution (프리미엄 혈당솔루션)`, `Soyeong Choo (Recovery Designer Anna)`
- **JSON-LD**: 영문판은 Organization/BreadcrumbList/Product+SoftwareApplication/FAQPage 4종을 영문으로 재작성. `inLanguage:["ko","en"]` SoftwareApplication에 필수
- **Founder 명 영문화**: "Soyeong Choo (Recovery Designer Anna)" — "명랑할매 추쌤"은 영문판에서 제외
- **이미지 내 한글 텍스트**: HTML/CSS로 번역 불가한 PNG는 언어별 별도 파일 제작으로 대응. 네이밍 규칙: `{파일명}.png` = KO (한글 라벨) / `{파일명}-en.png` = EN (영문 라벨) / `{파일명}-zh.png` = ZH-CN (간체 라벨). 예: `organic-veggies-18.png` / `organic-veggies-18-en.png` / `organic-veggies-18-zh.png` 3종 보유

### 건드리면 안 되는 것
- **공식 한 줄 문장 v3 (2026-05-01 갱신)** — 아래 문장은 Hero·Footer-brand·JSON-LD(Organization `description`) **3곳에 완전히 동일하게 반복**되어야 함. meta `description`/og:description의 메인(index.html)도 통일. 하위 페이지 meta `description`은 v3 prefix + 페이지 specific 카피 결합 패턴(KO만):
  - **KO**: "디지털 헬스케어와 첨가물 제로 메디컬푸드를 연결하는 웰니스헬스케어는 디바이스 기반 혈당 관리, 식사, 생활기록, AI 코칭을 하나로 묶어 개인 맞춤 건강관리 솔루션을 만들어갑니다."
  - **EN**: "Wellness HealthCare (웰니스헬스케어) connects Digital Healthcare with additive-free Medical Food, bringing device-based glucose management, meals, life logs, and AI coaching together into a personalized health management solution."
  - **ZH**: "Wellness HealthCare（韩国健康保健 · 웰니스헬스케어）将数字健康与零添加医疗食品相连，把基于设备的血糖管理、饮食、生活记录与 AI 教练整合为一体，打造个性化健康管理解决方案。"
  - **변경 사유**: 기존 v1은 "혈당 관리/생활습관 개선/제품-앱-데이터-코칭" 표현. v2는 "첨가물 제로 메디컬푸드" 차별화 키워드, "AI 코칭" 트렌드 키워드, "생활기록"(life logs) 데이터 차원 추가
- **JSON-LD 3종** (Organization / Product+SoftwareApplication / BreadcrumbList) — 삭제·구조 변경 금지, 내용 업데이트만 허용. *(FAQPage는 `contact.html#faq`로 이전됨)*
- **Pillar 순서**: Digital Healthcare → Medical Food 순서 고정. 실천 카드(Five Practices) 및 메뉴 드롭다운 모두 동일 순서 유지
- **의학적 면책**: "의료기기 아님 — 참고용" 문구는 vCGM·글루코솔루션 페이지와 관련 FAQ에 항상 유지

### 카피 원칙
- **쉬운 말**: 전문 용어 사용 시 즉시 설명 병기 (예: "CGM(연속혈당측정기)")
- **짧은 문장**: 한 문장 한 뜻
- **생활 말**: "식후 졸음이 줄었다", "아침이 편해졌다" 같은 실제 체감 표현 우선
- **핵심 메시지 반복**: "제품만 파는 회사가 아닙니다 / 식사·혈당·생활을 같이 봅니다 / 제품·앱·코칭을 연결합니다 / 중장년층도 쉽게"

### 디자인 원칙 (미니멀 메디컬 화이트)
- 배경 기본 `#FFFFFF` / 교차 섹션 `#F8FAFC` / 카드 보조 `#FAFBFC`
- 브랜드 컬러 `--brand:#0B6E4F` (의료 딥 그린), 서브 `--brand-2:#10B981` (에메랄드), 액센트 `--accent:#0369A1` (메디컬 블루), 경고 `--warn:#B45309`
- 섹션 간 넉넉한 여백 (desktop 100px / mobile 64px)
- 그림자는 은은하게 (`--shadow-sm`, `--shadow`, `--shadow-float`) — 네온·글로우 금지
- 폰트: **Pretendard** (본문) · **Noto Serif KR** (`.num-display` 숫자·blockquote 드롭캡)
- 타이포 스케일: 본문 16px / lead 20px(mobile 18px) / h1 `clamp(32–56px)` / h2 `clamp(26–40px)` / h3 22px
- `word-break:keep-all` 한글 가독성 / `:focus-visible` 전역 적용

---

## 🏗️ 파일 구조

```
랜딩페이지/
├── index.html                        ← 메인 (data-page="home", 83KB · 1561줄)
├── company.html                         ← 회사소개 허브 (data-page="company", 732줄)
├── business.html                           ← 사업 영역 허브 (data-page="business", 917줄, 3 영역: Pet/CKM/B2B)
├── gluco-solution.html                  ← 글루코솔루션 카테고리 (data-page="gluco", 1263줄)
├── vcgm.html                            ← vCGM 앱 상세 (data-page="vcgm", 1124줄)
├── daily-organic.html                   ← 데일리 오가닉 상세 (data-page="organic", 1164줄)
├── 3balance.html                        ← 3발란스 다이어트 상세 (data-page="3balance", 1109줄)
├── contact.html                         ← 문의·FAQ 허브 (data-page="contact", 556줄)
├── en/                                  ← **영문판 8파일** (해외 바이어·파트너 B2B 톤)
│   ├── index.html                         ← EN main (`lang="en"`, canonical /en/index.html)
│   ├── company.html                       ← About Us
│   ├── business.html                      ← Business Areas (Pet/CKM/B2B)
│   ├── gluco-solution.html                ← Glucose Solutions Overview
│   ├── vcgm.html                          ← vCGM App detail
│   ├── daily-organic.html                 ← Medical Food (Daily Organic + Premium Glucose Solution)
│   ├── 3balance.html                      ← 3balance Diet (8-week program)
│   └── contact.html                       ← Contact · FAQ
├── zh/                                  ← **중문판 8파일** (중국 본토 B2B · 간체 zh-CN, KO/EN과 완전 대칭)
│   ├── index.html                         ← ZH main (`lang="zh-CN"`, canonical /zh/index.html)
│   ├── company.html                       ← 公司介绍 (About Us)
│   ├── business.html                      ← 业务领域 (Business Areas — 宠物健康/CKM/vCGM B2B)
│   ├── gluco-solution.html                ← 血糖解决方案 Overview
│   ├── vcgm.html                          ← vCGM 应用 detail
│   ├── daily-organic.html                 ← 医疗食品 (每日有机优选 + 优质血糖解决方案)
│   ├── 3balance.html                      ← 3balance 饮食 (8 周项目)
│   └── contact.html                       ← 联系我们 · FAQ
├── CLAUDE.md                            ← 이 파일
├── robots.txt                           ← AI 크롤러 허용 (GPTBot/ClaudeBot/PerplexityBot 등)
├── sitemap.xml                          ← **현재 25 URL** (루트 + KO 8 + EN 8 + ZH 8) · hreflang ko/en/zh-CN/x-default 양방향 전수
├── 홈페이지제작시 참조.docx              ← 사용자 요구사항 원본
├── 20260209_웰니스헬스케어 회사소개서.pdf ← 회사 정보 원본
├── 웰니스헬스케어_detail.html           ← 참고(구버전)
├── img/
│   ├── logo.png, ceo.png, factory.png
│   ├── ingredients.png, product1~2.png
│   └── organic1~3.png, bloodsugar1.png
├── product-img/                        ← 하위 페이지용 제품 이미지 (영문판도 `../product-img/`로 공용)
├── home-img/                           ← 메인 Hero/Philosophy 이미지 (KakaoTalk_* 등)
├── 홈이미지/                            ← 원본 카카오톡 이미지 풀 (선별용)
├── 제품사진/                            ← 원본 제품 사진 풀
└── 3발란스/                             ← 3balance 콘텐츠 소스 원문 (txt 3종 + 참고 폴더)
    ├── 3balda_user_pasted_content.txt
    ├── KakaoTalk_Longtxt_20260324_1019_58_286.txt
    ├── KakaoTalk_하트코칭.txt
    └── 헬스케어앱참고/
```

**이미지 경로 주의**: HTML에서 한글 폴더명/파일명을 그대로 참조함 (`제품사진/데일리오가닉프리미엄대표.png`, `home-img/KakaoTalk_20260409_211024069.jpg`). 브라우저는 UTF-8로 처리하지만 일부 정적 서버 설정에서 문제가 될 수 있으니 배포 시 확인 필요.

---

## 📐 index.html 섹션 구조 (현재 · 단일 진실 원본)

```
┌─ Header (sticky, height:68px)
│  └─ 로고 · 드롭다운 5메뉴 (회사소개/글루코솔루션/메디컬푸드/3발란스/브랜드 채널)
│    + CTA 2개 (앱 체험 · 문의하기) · 모바일 햄버거
│
├─ Cinematic Intro  (#cinematic-intro)
│  └─ 브랜드 인트로 — "숫자 하나에 멈추지 않습니다. 생활 전체를 봅니다."
│     + 배경 비디오(home-img/hero-intro.* · poster) + 앵커 "더 알아보기 ↓"
│
├─ Hero  (Split Layout — Left 55% cream / Right 45% image)
│  ├─ 워터마크 "WELLNESS" / "LIFESTYLE" (장식)
│  ├─ h1 "사람과 사랑, 신뢰를 바탕으로 웰니스 라이프의 가치를 만들어 갑니다."
│  ├─ 공식 한 줄 문장 (.lead)
│  └─ Value Cards 4종
│      ① 글루코 솔루션 & vCGM — 혈당 케어 제품 · 예측 앱
│      ② 메디컬푸드 — 100% 국내산 유기농 원료
│      ③ 3발란스 다이어트 — 뇌·감정·습관을 함께 보는 8주
│      ④ 안나 파운데이션 — 건강한 나눔과 상생
│
├─ Philosophy  (#about)
│  └─ 4대 가치 카드 (Split: 좌 4번호 리스트 / 우 이미지)
│      01 자연 그대로 · 02 데이터와 해석 · 03 생활 맥락 · 04 연결된 솔루션
│
├─ Five Practices  (#practices)  — One Philosophy, Five Practices
│  └─ 5개 실천 카드 (각 카드가 하위 페이지로 링크)
│      • Digital Healthcare · 글루코솔루션         → gluco-solution.html
│      • Medical Food · 데일리 오가닉 프리미엄      → daily-organic.html
│      • Medical Food · 프리미엄 혈당솔루션         → gluco-solution.html#premium
│      • Digital + Coaching · 3발란스 다이어트      → 3balance.html
│      • Social Impact · 안나 파운데이션            → company.html#esg
│
├─ Roadmap  (#roadmap)  — Vision · Roadmap
│  └─ 타임라인 5노드 (node.future = 예정 뱃지)
│      2025.01 설립 · 2026 혈당솔루션+vCGM 베타
│      2026+ Connected Wellness · 2027+ 내분비계 플랫폼 · 2027+ Pet Healthcare
│
├─ CTA Band  (#contact)
│  └─ "함께 시작해 보시겠어요?" + 네이버 카페 / 전화 / 이메일
│
└─ Footer  (4열)
   ├─ Brand: 로고 + 공식 한 줄 문장
   ├─ 제품: 프리미엄 혈당솔루션 / 데일리 오가닉 / vCGM 앱 / 3발란스 다이어트
   ├─ 회사: 회사 소개 / 대표 소개 / FAQ (→ contact.html#faq)
   └─ 공식 채널: 네이버 카페 / 유튜브 회복연구소 앤 / 웰니스몰 / 일반 문의(info@) / 비즈니스 문의(official@)
```

**제거된 섹션**: 이전 버전의 Pillar 01/02, Products, CEO Story, FAQ 섹션은 index.html에서 빠지고 각각 아래 하위 페이지로 이전됨:
- Pillar 01 (Digital Healthcare) → `vcgm.html` 및 `gluco-solution.html`
- Pillar 02 (Medical Food) → `daily-organic.html` 및 `gluco-solution.html#premium`
- Products → 하위 페이지 개별 상세
- CEO Story → `company.html#ceo`
- FAQ → `contact.html#faq`

---

## 🎨 디자인 토큰 (index.html :root 실값)

```css
/* 색상 */
--ink:#0F172A          /* 본문 텍스트 */
--ink-2:#334155        /* 보조 텍스트 */
--muted:#64748B        /* 캡션 */
--line:#E5E7EB         /* 테두리 */
--line-2:#F1F5F9       /* 얕은 구분선 */
--bg:#FFFFFF           /* 기본 배경 */
--bg-2:#FAFBFC         /* 카드 보조 */
--bg-3:#F8FAFC         /* 교차 섹션 배경 */
--brand:#0B6E4F        /* 딥 그린 (메인 액센트) */
--brand-2:#10B981      /* 에메랄드 (서브) */
--accent:#0369A1       /* 메디컬 블루 */
--warn:#B45309         /* 경고·메디컬푸드 앰버 */

/* 레이아웃 */
--maxw:1180px
--hdr-h:68px
--radius:14px
--radius-lg:22px

/* 타이포 스케일 */
--fs-body:16px
--fs-lead:18px
--fs-h1:clamp(32px,5vw,56px)
--fs-h2:clamp(26px,3.4vw,40px)
--fs-h3:22px

/* 섀도우 */
--shadow-sm  :0 1px 2px rgba(15,23,42,.04), 0 1px 1px rgba(15,23,42,.03)
--shadow     :0 6px 24px -12px rgba(15,23,42,.12), 0 2px 6px -2px rgba(15,23,42,.06)
--shadow-float:0 20px 50px -20px rgba(15,23,42,.18), 0 6px 16px -8px rgba(15,23,42,.08)
```

### 타이포 규칙
- 본문: `Pretendard` → 시스템폰트 폴백
- 숫자 전용 `.num-display`: `Noto Serif KR`, `font-variant-numeric:tabular-nums`
- `blockquote::before`: Noto Serif KR 드롭캡 "C" (brand 그린, opacity .18)
- `h1 em / h2 em / h3 em`: 브랜드 그린 (`color:var(--brand)`)
- `p strong / li strong / dd strong`: 브랜드 그린 강조 (전역 룰)
- `.eyebrow`: uppercase 12.5px · `letter-spacing:.16em` · 좌측 24×2 라인 마커

---

## ✅ 완료

### 초기 구축 (2026-04-09)
- [x] 단일 HTML 파일 구조로 랜딩 제작
- [x] 공식 한 줄 문장 4곳 반복 (Hero / Footer-brand / JSON-LD Organization / meta description)
- [x] JSON-LD 3종: Organization, Product(3종)+SoftwareApplication(2종), BreadcrumbList
- [x] OG 태그 / Twitter Card / canonical / meta description
- [x] Scroll reveal 애니메이션 (IntersectionObserver, prefers-reduced-motion 가드)
- [x] 반응형 (1040px / 900px / 560px 브레이크포인트)
- [x] 미니멀 메디컬 화이트 팔레트
- [x] 회사소개서 PDF 핵심 인용 전면 배치 (철학·CEO 스토리)
- [x] `robots.txt` 제작 (11개 AI 크롤러 허용)
- [x] `sitemap.xml` 생성

### 확장 (2026-04-23)
- [x] **하위 페이지 2종 신규 추가**: `3balance.html` (1109줄) · `contact.html` (556줄)
- [x] **index.html 리디자인**: Pillar/Products/CEO/FAQ 제거 → Cinematic Intro · Five Practices · Roadmap 신설
- [x] **헤더 리패키징**: 드롭다운 5메뉴(회사소개/글루코솔루션/메디컬푸드/3발란스/브랜드 채널) + CTA 2개
- [x] **타이포 고도화**: `Noto Serif KR` 숫자·드롭캡, `.eyebrow` 강화, `.lead` 스케일
- [x] **이메일 확정**: `official@wellness-hc.com` (Gmail 작성창 프리필 링크) ※ 2026-04-26 이메일 채널 2분기로 확장: `info@`(일반) + `official@`(비즈니스). Sinocare 참조
- [x] **자사몰 URL 확정**: `https://wellness-hc.com/`
- [x] **네이버 카페 URL 확정**: `https://cafe.naver.com/wellnesshealthcare`
- [x] **유튜브 URL 확정**: 회복연구소 앤 대표 영상 링크
- [x] **Hero 오른쪽 이미지 교체**: `home-img/hero-right-box.png` (827×1406, 홈새페이지 컨셉)
- [x] **전화 문의 버튼 → 이메일 문의 버튼** 교체 (CTA Band)

### 영문판 구축 (2026-04-23)
해외 바이어·파트너 B2B 타깃. `/en/` 하위 폴더 구조, hreflang 양방향, Partnership Inquiry CTA 일관 배치.

- [x] **`/en/` 폴더 + 영문 8페이지 일괄 구축**: `en/index.html` → `en/company.html` → `en/gluco-solution.html` → `en/daily-organic.html` → `en/3balance.html` → `en/vcgm.html` + `en/contact.html` (6회 스프린트로 순차 완성)
- [x] **언어 스위처 (`.lang-switch`)**: 한국어 8파일 + 영문 8파일 전체 헤더에 `KO / EN` 토글 CSS + HTML 삽입. 각 페이지가 자신의 언어 쌍 파일을 상호 링크 (예: `3balance.html ↔ en/3balance.html`)
- [x] **hreflang 양방향 태그**: 한국어 8파일 + 영문 8파일 HEAD에 `<link rel="alternate" hreflang="ko|en|x-default">` 추가. `sitemap.xml`에도 xhtml:link alternate 삽입
- [x] **JSON-LD 영문화**: 7개 영문판 전부 Organization / BreadcrumbList / Product+SoftwareApplication / FAQPage 영문 재작성. `inLanguage:["ko","en"]` 추가, founder → "Soyeong Choo (Recovery Designer Anna)"
- [x] **이미지 경로 상대화**: 영문판 전부 `../img/logo.png` · `../home-img/*` · `../product-img/*` 프리픽스 적용
- [x] **헤더 네비 영문 라벨**: Company / Glucose Solutions / Medical Food / 3balance / Channels. 드롭다운 서브 항목 전부 영문화 (영문판 존재 섹션은 내부 링크, 나머지는 `../` + `· KR` 표시)
- [x] **본문 영문 재작성**: 한국어 공식 한 줄 문장 → 영문 `"Wellness HealthCare (웰니스헬스케어) is a Korean Digital Healthcare & Medical Food company, connecting products, apps, data, and coaching around blood-sugar management and lifestyle change."` 4곳(Hero / Footer-brand / JSON-LD description / meta description) 반복
- [x] **B2B 톤 전용 카피**: 모든 영문 CTA를 `Partnership Inquiry` + `Email Us`로 통일. 각 페이지 FAQ에 **OEM/distribution 질문** 1개 추가
- [x] **sitemap.xml 확장**: 7 URL → **15 URL** (루트 + KO 7 + EN 7). 모든 URL에 xhtml:link alternate 양방향 지정

### 사업 영역 페이지 신설 (2026-04-25)
3개 사업 영역(Pet Healthcare · CKM · vCGM B2B) 노출용 신규 허브 페이지. KO/EN/ZH 3언어 동시 신설.

- [x] **`business.html` 신규 작성 (3언어)**: KO 917줄 + EN 917줄 + ZH 920줄. `data-page="business"`, JSON-LD 4종(Organization / BreadcrumbList / ItemList(Service×3, B2B/B2C audience) / FAQPage 4문항). 헤더·푸터·언어 스위처는 v1.0 표준 그대로 복제
- [x] **3 사업 영역 카드** (`.area-card[data-tone="pet|ckm|b2b"]`): 그린/앰버/블루 컬러 분기, 단계 뱃지(Pilot/R&D/Pilot), area-meta sticky + area-body grid, 시장 → 솔루션 → 고객(B2B/B2C 칩) → 면책 4블록 일관 구조
- [x] **CKM 노란 경고박스** (`.warn-box`): 면책 강도 B 적용. gradient 배경 + 좌측 4px bar + 원형 ! 아이콘. "DKA 진단 대체 불가 / 응급실 내원 / 주치의 상담" 명시
- [x] **24파일 헤더+푸터 일괄 동기화**: KO 7파일 + EN 7파일 + ZH 7파일 모든 페이지의 회사소개 드롭다운 + 푸터 회사 컬럼에 "사업 영역 / Business Areas / 业务领域" 1줄 추가. 전체 24/24 진입점 검증 완료
- [x] **sitemap.xml 22 → 25 URL 확장**: KO/EN/ZH 각 business.html URL 추가, hreflang ko/en/zh-CN/x-default 4종 양방향 지정
- [x] **공개 가능 콘텐츠 룰 준수**: 파트너사명/임상 수치/출시 시기/가격 0건 노출. 모든 영역 "의료기기 아님 / 참고용" 명시 (CKM은 강조 박스로 상향)
- [x] **B2B/B2C 매트릭스**: 3 카드로 각 영역의 B2B/B2C 칩 동시 노출. Pet/CKM은 동물병원·의료기관·CRO 등 B2B 다중 + B2C(반려인·다이어터·환자), B2B는 보험·기업·동물병원·CRO 등 B2B 4종 + B2C(가족 플랜)
- [x] **Pet Healthcare 솔루션 라인업**: 사용자 요청으로 vCGM 삭제, **반려동물용 CGM** + **펫 프리미엄 혈당솔루션** 추가. 사람용 vCGM(예측)과 다른 노선 — 펫은 실측 CGM + 메디컬푸드 결합 포지셔닝

### 공식 한 줄 문장 v2 갱신 + 룰 완화 (2026-04-26)
SEO/AI 검색 최적화 + 카피 차별화. "첨가물 제로 메디컬푸드", "AI 코칭", "생활기록" 키워드 도입. 룰을 4곳 → 3곳으로 완화하여 meta description 페이지별 자율 부여.

- [x] **Five Practices → Four Practices**: KO/EN/ZH index.html 모두 안나 파운데이션 카드 제거, 메디컬 푸드 두 카드 동일 앰버(`#B45309` / bg `#FEF3C7`)로 통일. CSS grid `repeat(5,1fr)` → `repeat(4,1fr)`, 1100px 브레이크 `repeat(3,1fr)` → `repeat(2,1fr)`로 4-2-1 정연 배치 보장. 안나 파운데이션은 헤더 ESG 메뉴/푸터/`company.html#esg`에 잔존
- [x] **Cinematic Intro 카피 확장**: "데이터와 코칭으로" → "데이터, 코칭 그리고 메디컬 푸드 솔루션을 통해" (KO/EN/ZH 동기). 디지털 헬스케어와 메디컬푸드 두 기둥 동시 노출
- [x] **공식 한 줄 문장 v2 채택 (24파일)**:
  - KO: "웰니스헬스케어는 디지털 헬스케어와 첨가물 제로 메디컬푸드를 연결해 식사, 혈당, 생활기록, AI 코칭을 하나의 시스템으로 만듭니다."
  - EN: "Wellness HealthCare (웰니스헬스케어) connects Digital Healthcare and additive-free Medical Food, weaving meals, glucose, life logs, and AI coaching into one system."
  - ZH: "Wellness HealthCare（韩国健康保健 · 웰니스헬스케어）将数字健康与零添加医疗食品相连，把饮食、血糖、生活记录与 AI 教练融为一个系统。"
- [x] **Option D 룰 완화 적용 범위**: Hero(.lead) + Footer(brand 열) + JSON-LD Organization `description` 3곳만 통일. meta `description` / og:description / FAQ 답변 / company.html Hero(Lipogen Bio 서사) / company.html Mission 카드는 페이지별 자율 텍스트로 잔존 허용
- [x] **24파일 적용 결과**: KO 8 / EN 8 / ZH 8 모두 Hero·Footer·JSON-LD 3곳 v2 신문장 동기화 완료. 검증 grep — KO 새 문장 34건 / EN 새 문장 16건+ / ZH 새 문장 19건 검출, JSON-LD 영역 옛 문장 0건. 페이지별 자율 영역(meta/og/FAQ)은 의도적 잔존

### 브랜드 라벨 정정 + 이메일 채널 분리 (2026-04-26)
사용자 요청 — 브랜드 표기 일원화 3건 + 시노케어(Sinocare) 참조 이메일 채널 분리.

- [x] **3 밸런스 다이어트 표기 통일**: `3발란스 다이어트` → `3 밸런스 다이어트` (공백 추가 + 발란스→밸런스). KO 8파일 + EN 2파일(en/index, en/3balance — 한글 병기 부분) + ZH 2파일(zh/index, zh/3balance — 한글 병기 부분) 총 14파일 replace_all. 폴더명 `3balance.html` 파일명 자체는 유지(URL 안정성), 라벨/제목/JSON-LD itemListElement name만 변경
- [x] **자사몰 브랜드 통일**: `유기농나라 자사몰` → `웰니스몰` (KO 8) / `Yugi-Nong-Nara Store` → `Wellness Mall` (EN 7) / `Wellness-HC Store` → `Wellness Mall` (en/business 1) / `有机农乐园官方商城`/`有机农乐园商城`/`Wellness-HC 商城` → `Wellness 商城` (ZH 8). 24파일 헤더 드롭다운 + 푸터 + 채널 카드 전수 동기화
- [x] **이메일 채널 분리 (Sinocare 참조)**:
  - **일반 문의**: `info@wellness-hc.com` — 제품/앱 베타/코칭/일반 문의 / General Inquiry / 一般咨询
  - **비즈니스 문의**: `official@wellness-hc.com` — OEM/파트너십/투자/B2B / Business Inquiry / 商务合作
  - 24파일 푸터 "공식 채널" 컬럼: `이메일/Email/发送邮件/邮箱` 단일 링크 → 2 링크(일반 문의 / 비즈니스 문의) 분리
  - KO/EN/ZH index.html CTA Band: 단일 "이메일 문의/Email Us/发送邮件" 버튼 → 2 버튼(일반 / 비즈니스) + 듀얼 이메일 안내 라인
  - KO/EN/ZH contact.html Card A(일반 문의): href `official@` → `info@` 전환. Card B(비즈니스 제안)는 `official@` 유지
  - zh/index.html `mobile-cta-bar` 모바일 sticky 버튼: `발送邮件 → 一般咨询`(`info@`)로 전환 — 모바일 사용자 일반 문의 우선
  - 메일 subject 표준화: `일반%20문의` / `General%20Inquiry%20from%20Wellness%20HealthCare%20website` / `General%20Inquiry%20(ZH)%20from%20Wellness%20HealthCare%20website` (일반) · `비즈니스%20문의` / `Business%20Inquiry%20from%20Wellness%20HealthCare%20website` / `Business%20Inquiry%20(ZH)%20-%20Wellness%20HealthCare` (비즈니스)
  - **운영 전제**: `info@` 담당자 사전 지정 완료(사용자 확인). 상품 페이지(gluco/vcgm/daily/3balance/company) 본문 CTA 버튼은 기존 `official@` 그대로 유지(상품 문의는 비즈니스 톤이라 적합) — 추가 분리 필요 시 별도 스프린트
- [x] **검증 grep**: `to=info@wellness-hc.com` 24파일 전수 검출(34건), `>이메일</a></li>`/`>Email</a></li>`/`>发送邮件</a></li>`/`>邮箱</a></li>` 단일 링크 0건 잔존

### CEO 섹션 카피·가독성 개선 (2026-04-26, KO 단독)
사용자 + 디자이너(@유지연) 합동 피드백. 기존 lead가 다소 추상적이고 다크 배경 위 brand-2(에메랄드) 텍스트 가독성 미달이었던 점 해소. **EN/ZH 동기화는 사용자 결정으로 보류** (KO 단독 버전).

- [x] **`(회복디자이너 안나)` 인라인 서브타이틀 제거**: `<h2>추소영 <span style="color:var(--brand-2)">(회복디자이너 안나)</span></h2>` → `<h2>추소영</h2>`. 정체성은 본문에 흡수
- [x] **Lead 본문 전면 교체** (line 549) — 더 구체적·진정성 ↑:
  - Old: "암 투병 이후, 오직 채소와 과일만으로 건강을 되찾은 회복 경험에서 웰니스헬스케어를 시작했습니다. 웰니스 라이프 코치로 활동하며 식사·혈당·생활을 함께 보는 코칭 프로그램을 운영합니다."
  - New: "유방암 투병 이후, 아침 채소과일 식사와 식단에서 자연음식 비율을 높이며 건강을 되찾은 경험을 바탕으로 더 많은 사람들이 건강하고 가치 있는 삶을 살 수 있도록 웰니스 라이프를 선도합니다. 회복디자이너 안나로 활동하며 유튜브·SNS와 강의·커뮤니티에서 건강을 지키는 실천을 함께하고 있으며, 특히 식사와 혈당을 함께 보는 관점에 집중합니다."
  - 변경 사유: ① "유방암" 명시(진정성·검색 유입), ② "자연음식 비율" 키워드(데일리 오가닉 제품 연결), ③ "유튜브·SNS와 강의·커뮤니티" 묶음 표현(원문 5개 채널 정보 압축), ④ "식사와 혈당을 함께 보는 관점" 마무리(vCGM/글루코솔루션 연결고리 보존)
- [x] **가독성 색상 토큰 조정** (디자이너 @유지연 white+yellow 제안 반영):
  - `.ceo-sec .eyebrow{color:var(--brand-2)}` (#10B981 에메랄드, 다크 그린 배경에 묻힘) → `.ceo-sec .eyebrow{color:#FCD34D}` (warm yellow, `#0B1410` 배경 대비 ~13:1)
  - `.ceo-sec .lead{color:rgba(255,255,255,.75)}` → `.ceo-sec .lead{color:rgba(255,255,255,.88);line-height:1.65}` (대비 +13%, 줄간격 추가로 가독성 ↑)
- [x] **EN/ZH 동기화 (2026-04-26 추가)**: 사용자 추가 요청으로 `en/company.html`·`zh/company.html` 동시 적용 완료
  - **EN h2**: `Soyeong Choo (Recovery Designer Anna · 추소영)` → `Soyeong Choo (추소영)` (Recovery Designer Anna는 본문 흡수, 한글 병기 유지)
  - **EN lead**: "After recovering from breast cancer through morning vegetable-and-fruit meals and a higher share of natural foods in her diet, our founder leads a wellness life so more people can live healthier, more meaningful lives. Working as Recovery Designer Anna, she shares everyday health practices through YouTube and social media, lectures, and community programs — with a particular focus on viewing meals and blood sugar together."
  - **ZH h2**: `Soyeong Choo（康复设计师 Anna · 추소영）` → `Soyeong Choo（추소영）` (康复设计师 Anna는 본문 흡수, 한글 병기 유지)
  - **ZH lead**: "创始人在乳腺癌康复之后，以晨间蔬果饮食与提高自然食材比例的方式重新找回健康，并以这段亲身经历为基础，引领更多人过上更健康、更有价值的生活。她以康复设计师 Anna 的身份，活跃于 YouTube 与社交媒体、线下讲座与社群活动，特别强调把饮食与血糖放在同一个视角中观察。"
  - **EN/ZH 색상 토큰**: `.ceo-sec .eyebrow` brand-2 → `#FCD34D` warm yellow / `.ceo-sec .lead` 75% → 88% + line-height 1.65 (KO와 동일)
  - **인라인 한글 병기 색상**: 기존 `var(--brand-2)` 에메랄드 → `rgba(255,255,255,.65)` 소프트 화이트 (시각 위계: 노랑 eyebrow > 흰색 h2 > 소프트 화이트 한글 병기)
  - **이미지 alt**: `Recovery Designer Anna` / `康复设计师 Anna` 표기는 alt 그대로 유지 (접근성/SEO 목적)

### daily-organic.html "공식 구매 채널" 카드 재구성 (2026-04-27, 3언어 동시)
사용자 결정 — 자사몰(웰니스몰) 우선 노출 + 3rd party 플랫폼에 정품 판매자 식별 라벨 추가.

- [x] **카드 순서 변경**: 쿠팡 → 네이버 → 웰니스몰 → **웰니스몰 → 쿠팡 → 네이버**로 재배치 (자사몰 first, D2C 표준 패턴)
- [x] **자사몰 시각 강조** (Q2 B):
  - `.ccard.ccard-official` 신규 modifier — `border:2px solid var(--brand)` + 그린 그림자 + hover 강화
  - `.ccard-badge` 신규 — "공식 자사몰" / "Official store" / "官方商城" 그린 솔리드 칩 (h3 위)
- [x] **3rd party 플랫폼 정품 판매자 라벨** (Q1 B):
  - `.ccard .seller-tag` 신규 — h3 아래 작은 그린 텍스트 (font-size:13px, weight:600, brand 컬러)
  - KO: "판매자: 웰니스헬스케어" / EN: "Seller: Wellness HealthCare" / ZH: "卖家：Wellness HealthCare"
  - 위조품·유사품 방지 효과 (의료/건강기능식품 카테고리 신뢰감 ↑)
- [x] **3언어 동시 적용**: KO `daily-organic.html` + EN `en/daily-organic.html` + ZH `zh/daily-organic.html`
- [x] **CSS 신규 4건 (3파일 동일)**: `.ccard.ccard-official` / `.ccard.ccard-official:hover` / `.ccard-badge` / `.ccard .seller-tag`
- [x] **URL 무손상**: 쿠팡·네이버 스마트스토어·자사몰 URL 모두 그대로 유지

### 사업분야 2층 구조 + 법인설립일자 2026.03 통일 (2026-04-26, KO 단독)
사용자 결정 — 회사 정보 카드의 사업분야 칩 4개를 "현재 운영 + 추진 영역" 2층 구조로 재편 + 법인설립일자를 2026년 3월로 단일 통일.

- [x] **사업분야 칩 2층 구조** (`company.html#info`):
  - **현재 운영** (4칩): 디지털 헬스케어 / 메디컬푸드 / 웰니스 코칭 / B2B·OEM (기존 "유기농 프리미엄 식품"은 메디컬푸드에 흡수, "B2B·OEM" 신규 추가)
  - **추진 영역 · Pilot · R&D** (3칩, 앰버 톤): Pet Healthcare / CKM / vCGM B2B + `business.html` "자세히 보기 →" 링크
  - 신규 CSS: `.info-tags-stack` (column gap 14px) / `.info-tags-line` (label+chips+link) / `.info-tags-mini-label` (uppercase 11.5px muted) / `.info-tags-future span` (앰버 배경+border 분기) / `.info-tags-more` (그린 텍스트 + hover underline)
  - 변경 의도: ① B2B·OEM 영역 명시화로 사업자등록 8/9/15/16번(수출입업) 정합성 ↑, ② business.html 3 사업영역과 cross-link으로 24파일 컨셉 동기화, ③ "유기농 프리미엄 식품" 제거로 카테고리 차원 통일 (제품 라인은 daily-organic.html 하위 페이지에서 노출)
- [x] **법인설립일자 단일 통일 (2012 → 2026.03)** — KO 단독:
  - **회사 정보 dl**: "2012년 (리포젠바이오)" → "2026년 3월"
  - **JSON-LD `foundingDate`**: `"2012"` → `"2026-03"` (ISO 형식)
  - **meta description**: "2012년 리포젠바이오로 시작한 브랜드 스토리..." → "2026년 3월 출범한 브랜드 스토리..."
  - **meta keywords**: `리포젠바이오, 연혁` 제거, `2026년 출범` 추가
  - **og:description**: "2012년 리포젠바이오로 시작한..." → "2026년 3월 출범한 웰니스헬스케어의..."
  - ABOUT US Hero (line 542)는 이미 "2026년 3월"이라 변경 불필요
  - **EN/ZH 동기화 (2026-04-27 추가)**: 사용자 추가 요청으로 EN/ZH도 2026.03 통일 + 2층 사업분야 칩 동시 적용 완료
    - **EN `en/company.html`**: 설립 dl `2012 (as Lipogen Bio)` → `March 2026` / JSON-LD `foundingDate:"2012"` → `"2026-03"` / meta description·og·keywords에서 "Lipogen Bio" 제거 후 "established in March 2026" 추가 / Hero lead "Our brand story goes back to Lipogen Bio, founded in 2012" → "Our brand launched in March 2026" / 사업분야 dl 2층 구조 (Now operating 4칩 + In development · Pilot · R&D 3칩 + "Learn more →" `business.html` 링크)
    - **ZH `zh/company.html`**: 成立时间 dl `2012 年（前身 Lipogen Bio）` → `2026 年 3 月` / JSON-LD `foundingDate:"2012"` → `"2026-03"` / meta description·og·keywords에서 "Lipogen Bio" 제거 후 "成立于 2026 年 3 月" 추가 / Hero lead "可追溯至 2012 年成立的 Lipogen Bio" → "品牌于 2026 年 3 月正式启动" / 业务领域 dl 2층 구조 (正在运营 4칩 + 推进领域 · 试点 · 研发 3칩 + "了解更多 →" `business.html` 링크)
    - **CSS 동일 적용**: `.info-tags-stack` / `.info-tags-line` / `.info-tags-mini-label` / `.info-tags-future span` / `.info-tags-more` 5종 CSS 신규 (KO와 동일 토큰값)
    - **3언어 사업분야 칩 매핑**:
      - 현재 운영 / Now operating / 正在运营: 디지털 헬스케어 · 메디컬푸드 · 웰니스 코칭 · B2B·OEM
      - 추진 영역 / In development / 推进领域: Pet Healthcare · CKM · vCGM B2B (앰버 톤)
- [x] **CLAUDE.md 회사 핵심 정보 갱신**: "설립: 2012년 (리포젠바이오로 시작)" → "설립: 2026년 3월"

### 프리미엄 혈당솔루션 섹션 → gluco-solution.html 환원 시도 후 롤백 (2026-04-26 시도 → 2026-04-27 롤백)
사용자 결정으로 옵션 A 적용 후 다시 원상복귀. 결과적으로 섹션은 `daily-organic.html`에 그대로 잔존, 모든 링크는 `daily-organic.html#product`로 정렬. 클릭 시 메디컬푸드 페이지(`daily-organic.html#product`)로 이동하는 방식 유지.

### vcgm.html "How it works" 3 step 카드 영문 제목 도입 + 아이콘 우측 배치 (2026-04-27, KO 단독)
사용자 추가 피드백 — 외부 참조 디자인(Plant Forward·Animal Welfare 4카드)과 같은 톤 요청. 옵션 B 채택(영감 적용, 카드 배경 유지).

- [x] **CSS 구조 재정렬**:
  - `.step .ico`: 좌측 상단 → **우측 상단 absolute 배치** (`position:absolute;right:30px;top:36px`), 58px → 52px 미세 조정
  - `.step h3` 역할 변경: 메인 제목(28px 그린 굵게) → **서브타이틀(17px ink-2 weight 600)** 로 격하
  - 신규 `.step-title-en` 클래스: 30px Pretendard 800 + `letter-spacing:-0.02em` + `padding-right:64px` (이모티콘 겹침 방지)
  - 신규 `.step-title-en .accent`: 첫 글자 그린 강조 (`color:var(--brand)`)
  - 모바일 미디어쿼리 추가: `font-size:25px;padding-right:48px` + 이모티콘 42px/우측 24px
- [x] **HTML 구조 변경**:
  - 영문 제목 div 추가: `<div class="step-title-en"><span class="accent">I</span>nput</div>` 등
  - STEP 01 = `<span class="accent">I</span>nput` + h3 "입력"
  - STEP 02 = `<span class="accent">L</span>earning` + h3 "학습"
  - STEP 03 = `<span class="accent">P</span>rediction` + h3 "예측"
- [x] **시각 위계**: STEP 01 (eyebrow brand) > Input (30px ink + 첫 글자 brand) > 입력 (17px ink-2 서브) > 본문 (15px ink-2)
- [x] **이모티콘 그대로 유지**: 📝 / 🧠 / 📈 (사용자 결정, 라인 SVG로 교체 안 함)
- [x] **EN/ZH 미적용**: 사용자 결정 KO 단독

### vcgm.html "How it works" 3 step 카드 카피·디자인 강화 (2026-04-27, KO 단독)
디자이너 정진영 피드백 — 이모티콘/제목 작아 보임 + 문장 정리 필요(명사형 종결).

- [x] **CSS 디자인 강화 4건** (`.step` 컴포넌트):
  - 카드 패딩: `32px 26px` → `36px 30px` (숨 쉬는 공간 ↑)
  - 이모티콘 `.step .ico`: `font-size:38px` → `58px` + `line-height:1` 추가 (큰 시각 무게)
  - 제목 `.step h3`: `font-size:19px` → `28px` + `font-weight:800` + `color:var(--brand)` + `letter-spacing:-0.02em` (그린 강조)
  - 설명 `.step p`: `font-size:14.5px;color:var(--muted)` → `15px;color:var(--ink-2)` (가독성 ↑)
- [x] **카피 명사형 종결 (Option B 격조 유지)**:
  - STEP 01 입력: "식사와 운동을 간단히 기록합니다. 메뉴를 고르거나 사진을 찍으면 끝. 대기 시간도 없이 즉시 반영됩니다." → "**메뉴 선택 또는 사진 한 장. 대기 없이 즉시 반영.**"
  - STEP 02 학습: "베이지안 엔진이 당신을 배웁니다. 30회 기록이면 1차 개인화, 60회면 안정화. 쓸수록 정확해집니다." → "**AI 엔진이 당신을 학습. 30회 1차 개인화, 60회 안정화. 쓸수록 더 정확.**"
  - STEP 03 예측: "오늘의 혈당 곡선을 그립니다. 식후 2시간 예측 + 저혈당·고혈당 경고 + 운동 처방까지 한 번에." → "**오늘의 혈당 곡선 한 장. 2시간 예측 · 저혈당·고혈당 경고 · 운동 처방까지 한 번에.**"
  - 톤 정책: "끝!" 같은 캐주얼 감탄 대신 명사형/비대칭 구두점으로 격조 유지 (의료 컨텍스트 적합)
- [x] **이모티콘 그대로**: 📝 / 🧠 / 📈 유지 (사용자 결정 — 시멘틱 이미 명확)
- [x] **EN/ZH 미적용**: 사용자 결정으로 KO 단독. 향후 동기화 시 동일 CSS + 카피 톤 번역 권장

### vcgm.html "매일의 혈당" → "오늘의 혈당" 통일 (2026-04-27, 3언어 동시)
디자이너 정진영 피드백 — "매일의 혈당" 표현 어색. 같은 페이지 Lead가 이미 "오늘의 혈당" 사용 중인데 Hero h1·How it works에서만 "매일의 혈당" 혼재 → 일관성 회복.

- [x] **KO `vcgm.html`** (2건):
  - Hero h1: "CGM 없이, **매일의 혈당**을 예측합니다." → "CGM 없이, **오늘의 혈당**을 예측합니다."
  - How it works 서브타이틀: "세 번의 단계로, **매일의 혈당** 곡선이 그려집니다." → "세 번의 단계로, **오늘의 혈당** 곡선이 그려집니다."
- [x] **EN `en/vcgm.html`** (1건):
  - Hero h1: "No CGM, just **daily** glucose prediction." → "No CGM, just **today's** glucose prediction."
  - How it works 서브타이틀은 이미 "Three steps, and **today's** blood-sugar curve is drawn." → 변경 불필요
- [x] **ZH `zh/vcgm.html`** (1건):
  - Hero h1: "无需 CGM，**每日**血糖预测。" → "无需 CGM，**当天**血糖预测。"
  - How it works 서브타이틀은 이미 "只需三步，就能绘制出**当天的**血糖曲线。" → 변경 불필요
- [x] **잔존 "매일의" 3건 의도적 유지 (사용자 결정)**: ① `company.html:575` "매일의 생활" (everyday life 관용구) / ② `gluco-solution.html:922` "매일의 생활 안에서" (관용구) / ③ `gluco-solution.html:976` "매일의 입력이 다음 한 끼, 다음 산책, 다음 계절의 습관을 바꿉니다" (시간 누적 의미). 위 3건은 "오늘"로 바꾸면 의미·뉘앙스 손실
- [x] **부사적 "매일" 사용처 유지**: KO `vcgm.html:939`("매일 관리"), 996("매일 식사·운동을 기록"), EN `en/vcgm.html:934`("each day"), ZH `zh/vcgm.html:940`("每天") 등은 부사적 사용(every day) → 그대로

### gluco-solution.html `#structure` 섹션 4건 개선 (2026-04-27, KO 단독)
사용자 피드백 — "먹는 쪽 / 보는 쪽" 비유적 표현이 와닿지 않음 + `×` 기호가 시너지 의미 약함.

- [x] **A. 제목 기호 변경**: `제품 × 앱 — 혈당을 함께 보는 두 축` → `제품 + 앱 — 혈당을 함께 보는 두 축`. h2 안의 `+` 는 `<span style="color:var(--brand);font-weight:800">` 처리. (의료 컨텍스트에서 `×`는 곱셈/카테고리 분리 의미, `+`는 더하기/시너지 — Apple Health·Mayo Clinic 등 의료 사이트 표준)
- [x] **B. 서브타이틀 변경**: "먹는 쪽(제품)과 보는 쪽(앱)이 한 고리 안에서 움직입니다." → "**제품과 앱이 한 고리 안에서 움직여 변화를 만듭니다.**" (구체적 결과(변화) 명시)
- [x] **C. 카드 라벨 결과형 재작성**:
  - 메디컬푸드: `먹는 쪽의 접근.` → `**식후 스파이크를 완화합니다.**`
  - vCGM: `보는 쪽의 접근.` → `**혈당 변화를 예측합니다.**`
- [x] **D. `+` 기호 강조**: 카드 사이 `.gs-2in1-plus` `font-size:38px` → `76px` (2배) + `font-weight:800` 추가. 모바일 미디어쿼리 `28px → 56px` 동기화. 색상은 `var(--brand)` 유지
- [x] **E. 시각 등식 결과 박스 신규** (Q4 A): `.gs-2in1-equation` 신규 컴포넌트 추가 — `[제품] + [앱] = [📉 혈당 스파이크 완화]` 시각 수식, 그린 알약 칩 + 그린 그라데이션 결과 박스 + 캡션 "함께 쓰면 식후 혈당 상승이 더 완만해집니다." 신규 CSS 7건 추가 (eq-step / eq-op / eq-result / eq-result-icon / equation-cap + 모바일 반응형)
- [x] **EN/ZH 동기화 (2026-04-27 추가)**: 사용자 추가 요청으로 동시 적용 완료
  - **EN h2**: "Product × App — two axes that see glucose together" → "Product **+** App — two axes that see glucose together" (+ 그린 굵게)
  - **EN lead**: "The 'eating' side (product) and the 'seeing' side (app) move inside one care loop." → "**Product and app move together inside one care loop, creating real change.**"
  - **EN 카드 라벨**: `The "eating" approach.` → `**Smooths post-meal spikes.**` / `The "seeing" approach.` → `**Predicts glucose changes.**`
  - **EN 시각 등식**: `[Product] + [App] = [📉 Spike reduction]` + 캡션 "Used together, post-meal glucose rises become more gradual."
  - **ZH h2**: "产品 × App — 两条同时关照血糖的轴线" → "产品 **+** App — 两条同时关照血糖的轴线"
  - **ZH lead**: ""吃"的那一侧（产品）与"看"的那一侧（App）在同一个关怀循环中协同运作。" → "**产品与 App 在同一个循环中协同运作，引领真实的变化。**"
  - **ZH 카드 라벨**: `"吃"的方案。` → `**缓和餐后血糖飙升。**` / `"看"的方案。` → `**预测血糖变化。**`
  - **ZH 시각 등식**: `[产品] + [App] = [📉 缓和血糖飙升]` + 캡션 "搭配使用时，餐后血糖上升更为平缓。"
  - **CSS 동일 적용**: `.gs-2in1-equation` 외 7건 + `.gs-2in1-plus` 76px/56px 미디어쿼리 동기화

### 공통 컴포넌트 v2.7 — JP 디자인 영문 정리 + Phase 4c CSS 토큰 외부화 + Phase 4d BreadcrumbList 자동 생성 (2026-04-28)
v2.6 본문 번역 후 후속 정리 4건 일괄 진행. 디자인 요소 일본어화 + CSS 토큰 외부화 + 페이지별 메타데이터 통합.

- [x] **A. JP vCGM phone mockup 일본어화**: jp/vcgm.html + jp/gluco-solution.html 의 phone screen UI mockup 텍스트 13건씩 번역. `Today's average → 本日の平均` / `Live prediction → リアルタイム予測` / `TIR · Time in Range → TIR · 目標範囲時間` / `Predicted glucose now → 現在の予測血糖` / `Logs → 記録` / `Home → ホーム` / `▾ -8 vs. yesterday → ▾ -8 昨日比` / `Recommended · 23-min moderate walk → 推奨 · 中程度の歩行 23 分` / `Bayesian learning → ベイジアン学習` / `Personalized in ~30 entries → 約 30 回でパーソナライズ` 등
- [x] **B. JP watermark 일본어화**: jp/index.html 의 hero-watermark `WELLNESS → ウェルネス` / `LIFESTYLE → ライフスタイル` (가타카나 표기, 디자인 요소)

- [x] **C. Phase 4c — CSS 토큰 + 공통 타이포 외부화** (32파일 동시):
  - 신규 `styles/tokens.css` — 모든 페이지 공통 디자인 토큰 + Typography utility (.t-display-xl, .t-h1, .t-lead, .t-metric 등 10종) + Auto-elevation 셀렉터. **언어별 폰트 폴백을 `html[lang="zh-CN"]:root` / `html[lang="ja"]:root` 셀렉터로 분기** — 단일 파일로 4 언어 모두 처리
  - 신규 1회성 스크립트 `scripts/mark-tokens-css.js` — 32파일에서 `:root{` 시작부터 `/* HEADER-CSS:OVR-START */` (또는 `/* HEADER-CSS:BASE-START */`) 직전까지 영역에 `/* TOKENS-CSS:START */` ~ `/* TOKENS-CSS:END */` 마커 쌍 삽입. CRLF 라인 종결 처리 포함
  - `scripts/build-components.js` 확장 — TOKENS-CSS 영역 placeholder 치환 + tokens.css `<link>` 태그 멱등 삽입
  - 라인 수 절감: 평균 -44~-68 라인/파일 (총 약 -1,500 라인 인라인 중복 제거)

- [x] **D. Phase 4d — BreadcrumbList JSON-LD 자동 생성** (32파일 동시):
  - 신규 `data/pages.js` — 페이지·언어 매트릭스 (8 페이지 × 4 언어 = 32 entries). 각 entry: `{ crumb, locale }`. `index.html` (홈/Home/首页/ホーム), `business.html` (사업 영역/Business Areas/业务领域/事業領域), 등 모든 페이지·언어 breadcrumb 이름 정의
  - 신규 1회성 스크립트 `scripts/mark-breadcrumb.js` — 32파일에서 기존 BreadcrumbList JSON-LD 블록을 찾아 `<!-- BREADCRUMB-JSONLD:START --> ... <!-- BREADCRUMB-JSONLD:END -->` 마커 쌍으로 교체. **명시적 script 블록 순회로 정규식 욕심 방지** (이전 시도에서 정규식이 HEAD-JSONLD-ORG 영역까지 매칭하는 사고 발생 → 수정)
  - `scripts/build-components.js` 확장 — 빌드 시 `data/pages.js` 로드 + 페이지·언어별 BreadcrumbList JSON-LD 자동 생성. index.html은 단일 노드 (Home), 기타 페이지는 2단 (Home → Page)
  - 효과: 페이지명 변경 시 `data/pages.js` 1파일만 수정 → 32파일 BreadcrumbList 자동 동기. 4 언어 동시 정합성 보장

**검증 결과**:
- 빌드: 32 processed / 0 errors / 멱등 32/32 ✅
- sitemap: 33 URLs `--check` 통과 ✅
- 모든 마커 6쌍 공존: HEAD-META · HEAD-JSONLD-ORG · BREADCRUMB-JSONLD · SHARED:HEADER · SHARED:FOOTER · SHARED:JS · TOKENS-CSS · HEADER-CSS:OVR · HEADER-CSS:BASE · FOOTER-CSS — 충돌 0
- BreadcrumbList sample 검증: KO `홈 → 회사소개` / EN `Home → Medical Food` / ZH `首页 → 3balance 饮食` / JP `ホーム → vCGM アプリ` 모두 정상

**잔여 4d (선택적 확장)**:
- title / description / keywords 페이지별 데이터 통합 (현재 페이지별 자율 — 32 페이지 × carefully crafted text)
- og:title / og:description / og:image 자동 주입
- canonical / hreflang 자동 생성 (현재는 수동 관리)
- 위 작업들은 현재의 "수동 관리되는 페이지별 자율 영역"을 데이터 모델로 표준화. 별도 스프린트 권장

### 공통 컴포넌트 v2.8 — Phase 4d 확장 (PAGE-META 자동 생성) (2026-04-28)
v2.7 BreadcrumbList 자동화의 후속. `data/pages.js` 단일 매트릭스(8×4)에 페이지별 SEO 메타까지 통합 → 32파일 인라인 메타 블록을 빌드 시 자동 주입.

**자동화 범위**:
- **데이터로 저장 (pages.js)**: title, description, keywords, ogTitle, ogDescription, ogImage (KO 루트 기준 상대경로)
- **빌드 시 자동 생성 (룰 기반)**:
  - `canonical / og:url`: `${DOMAIN}/${langDir}${page}` (KO+index만 root `/`)
  - `og:type`: 항상 `"website"`
  - `og:locale`: `data.locale` 그대로 (ko_KR / en_US / zh_CN / ja_JP)
  - `og:image`: `lang.assetPrefix + data.ogImage` (KO 빈 prefix, 비-KO는 `../`)
  - `hreflang alternates`: pageExists 매트릭스 기반 + x-default → KO. 4언어 모두 존재 시 5종 (ko/en/zh-CN/ja/x-default)

**산출물**:
- `data/pages.js` v2.0 — 32 entries × 8 키 = 256 데이터 항목, +HREFLANG_MAP, LANG_DIR_MAP 익스포트
- `scripts/extract-page-meta.js` — 32파일 메타 추출 → `data/pages.meta.extracted.json` (마이그레이션 forensic, 차후 삭제 예정)
- `scripts/gen-pages-js.js` — 추출 JSON + 기존 crumb/locale 합쳐 pages.js 자동 생성
- `scripts/mark-page-meta.js` — 32파일 HEAD-JSONLD-ORG:END ↔ BREADCRUMB-JSONLD:START 사이를 PAGE-META 마커로 감쌈 (멱등)
- `scripts/build-components.js` 확장 — 0d 단계로 PAGE-META 치환 추가, `pageExistsLang/buildCanonical/buildAlternateLinks/buildPageMetaBlock` 4개 헬퍼

**부가 효과 (정합성 정정)**:
- 이전 32파일 hreflang 알터네이트 매트릭스 inconsistency: KO business.html은 `[ko, en]`, EN은 `[ko, en, x-default]`, ZH는 `[ko, en, zh-CN, x-default]`, JP는 `[ko, en, ja, x-default]` 등 페이지·언어마다 4종 불일치
- 이후 32파일 모두 `[ko, en, zh-CN, ja, x-default]` 5종으로 통일 — sitemap.xml 의 alternateLinks 와 PAGE-META alternates 가 같은 pageExists 룰을 공유
- SEO 효과: Google/Bing crawler 가 4언어 변종을 누락 없이 인식, 다국어 SERP 매핑 정확도 ↑

**검증**:
- 빌드 1회차: 32 processed / 0 errors
- 빌드 2회차 (멱등): 32 no change / 0 errors
- 마커 감사: 32파일 모두 `PAGE-META:START` 1개 + `END` 1개, `<title>` 1개, `rel="canonical"` 1개
- sitemap: `node scripts/build-sitemap.js --check` ✓ up to date

**잔여 (다음 스프린트 후보)**:
- twitter:title/description 슬롯 추가 (현재 twitter:card만 HEAD-META 공통)
- title/description 길이 가이드 (60자/160자) 자동 검출 스크립트
- `data/pages.meta.extracted.json` 삭제 (마이그레이션 forensic 보관 1주 후)

### 공통 컴포넌트 v2.6 — Phase 7 일본어 본문 디테일 번역 완료 (2026-04-28)
v2.5 8페이지 인프라 확장 후 본문 디테일 번역. KO/EN/ZH/JP 4언어 완전 대칭 + JP 8페이지 본문까지 일본어 번역 완료.

- [x] **jp/contact.html** — FAQ 7항목 (회사·제품·앱·파트너십), 직접 연락 카드 2종(General Inquiry / Partnership), Channels Bar 일본어 번역
- [x] **jp/vcgm.html** — How it works 3 STEP (記録/学習/予測), 6 Core Features (血糖予測/食事記録/運動処方/パーソナライズ学習/薬剤モデリング/睡眠ストレス), Who it's for (P1/P2/P3), Personalization 진행도, Medical Disclaimer (1형 당뇨/임신성/소아 경고), FAQ 4항목, Beta program CTA 일본어 번역
- [x] **jp/business.html** — 3 Focus Areas (Pet Healthcare / CKM / vCGM B2B 각각 Market Context / Solution / Target / Note), CKM Medical Disclaimer warn-box (DKA 응급실 안내), Customer Matrix (B2B/B2C 칩), 4 Collaboration models (OEM/Pilot/R&D/Distribution), FAQ 4항목, CTA 일본어 번역
- [x] **jp/3balance.html** — Brain·Emotion·Habit 3 axis 설명, Daily-life logging + Heart Coaching, 8주 프로그램 (W1~W8), Why 3balance 4 axes (Brain/Emotion/Habit/Heart Coaching), Program Structure 3 cards (메디컬푸드 2종+vCGM+코칭), Equation, Who 4 personas, Daily Flow 3 moments (朝/食事時/夜), FAQ 4항목, CTA 일본어 번역
- [x] **jp/company.html** — Founder·CEO 한 줄 요약, Mission·Vision·Slogan 3카드, ESG·Anna Foundation 4 활동 + ESG trio (Environment/Social/Governance), Channels 3카드, Company Info dl 정보, CTA 일본어 번역
- [x] **jp/gluco-solution.html** — Hero disclaimer (의료기기 아님), Why Gluco Solution 3 시나리오 (식후 졸음/공복 불안정/노화), 2-in-1 Structure (Product+App = Spike reduction), Connected Wellness Loop (4-node SVG 텍스트 일본어), Pillar 01 Digital Healthcare 카피, FAQ 7항목, CTA 일본어 번역
- [x] **jp/daily-organic.html** — Ingredients 18종 + 4 chips (한국산/유기농/동결건조/무첨가), Process 3 특징, 3 Packages (스틱 3g/12g, 보틀 360g), How to take 3 시간대, Community stats 4종, Where to buy 3 채널 (Wellness Mall/Coupang/Naver Smart Store with seller tag), FAQ 5항목, CTA 일본어 번역

- [x] **빌드 + sitemap 자동 동기**: 32 processed / 0 errors / 멱등 ✅. sitemap 33 URLs 변동 없음 (URL 구조는 Phase 6에서 이미 완성)

**번역 정책**:
- 회사명 `Wellness HealthCare` 그대로 유지, 제품명은 가타카나로 (`デイリーオーガニックプレミアム` / `プレミアム血糖ソリューション` / `vCGM アプリ` / `3 バランス ダイエット`)
- 의학적 면책 표현 명확화 (`医療機器ではありません — 参考用`, `1 型・妊娠糖尿・小児の方は必ず医師にご相談ください`)
- 메일 subject `(JA)` 태그 일관 적용
- 공식 채널의 한국어 콘텐츠 표시는 `· KR` 그대로 (브랜드 채널 정책 일관)
- B2B 톤 — 일본 시장 OEM·代理店 키워드 강조

**잔여 (선택적 보강)**:
- vcgm.html의 phone screen mockup 영문 텍스트 (`Today's average`, `Live prediction`, `TIR · Time in Range` 등) — 디자인 요소로 영어 유지 (UI 미니멀리즘 의도)
- gluco-solution.html의 Pillar 02 (Premium Glucose Solution 상세) — daily-organic.html#product 로 이전된 상태 (Pillar 01만 잔존, 이미 번역됨)
- watermark / 일부 디자인용 영문 단어 (Cinematic Intro의 "WELLNESS"/"LIFESTYLE" 등) — 디자인 의도로 영문 유지

### 공통 컴포넌트 v2.5 — Phase 6 일본어 7페이지 확장 (2026-04-28)
v2.4 단일 랜딩 후속. KO/EN/ZH와 완전 대칭이 되도록 JP 7페이지 추가 (company / business / gluco-solution / vcgm / daily-organic / 3balance / contact). 25 → 32 HTML 파일 체제.

- [x] **EN 7페이지 베이스 복제** — `cp en/{page}.html jp/{page}.html`
- [x] **빌드 1차 — 컴포넌트 자동 동기화**: 헤더/푸터/HEAD-META/Org JSON-LD 7페이지 일괄 일본어 적용
- [x] **페이지별 메타 일본어 갱신 (7×7=49항목)**:
  - `<html lang="en">` → `<html lang="ja">`
  - SHARED:HEAD 마커 라벨 (EN) → (JA)
  - canonical: `/en/{page}.html` → `/jp/{page}.html`
  - og:url: `/en/{page}.html` → `/jp/{page}.html`
  - og:locale: `en_US` → `ja_JP`
  - hreflang: ja 항목 추가 (en 항목 직후)
  - title / meta description / meta keywords / og:title / og:description 일본어 번역 (페이지별)
- [x] **BreadcrumbList JSON-LD 일본어** (7페이지): `Home → ホーム`, 각 페이지 name 일본어 (会社案内 / 事業領域 / グルコソリューション / vCGM アプリ / メディカルフード / 3 バランス ダイエット / お問い合わせ)
- [x] **공통 UI 일본어 번역** (모든 7페이지): Skip link "メインコンテンツへスキップ", mobile-cta "お問い合わせ", back-to-top "トップへ戻る"
- [x] **Hero h1/lead 일본어 번역** (7페이지 각 1쌍):
  - company: "回復から生まれた、新しい歩み。" + lead
  - business: "明日を、共に創る。" + lead
  - gluco-solution: "血糖は、一つの数値ではない。" + lead
  - vcgm: "CGM 不要、当日の血糖予測。" + lead
  - daily-organic: "自然そのままに、18 種のオーガニック原料。" + 프리미엄 혈당솔루션 카드 lead
  - 3balance: "ダイエットとは、バランスのこと。" + lead
  - contact: "お問い合わせ" + lead
- [x] **빌드 2차 + sitemap 자동 확장**: 32 processed / 0 errors / 멱등 ✅. sitemap 26 → **33 URLs** (jp/ 7페이지 자동 추가, 모든 KO/EN/ZH 동등 페이지의 ja hreflang 자동 부여)

**검증 결과**:
- HTML 구조: 32 파일 모두 무결성 유지
- sitemap: 33 URLs, 모든 KO/EN/ZH/JP 페어 페이지 ja hreflang 양방향 자동 정합
- 빌드 멱등성: 32/32 재실행 변경 없음

**잔여 작업 (Phase 6 → 7로 이월)**:
- **JP 7페이지 본문 디테일 섹션 번역** — Hero 외 모든 섹션 (Mission/Vision, Story, Process, Step, FAQ, Pkg, CTA Band 등). 각 페이지 ~500~1100라인 분량. 별도 스프린트 권장 (페이지당 2~3턴 분량)
- 현재 상태: 메타·SEO·헤더·푸터·Hero가 일본어로 노출되므로 일본 검색·소셜 공유 시 정상 인식. 본문은 영문/혼합 상태로 일본 사용자가 영어로 읽어야 하는 부분 잔존 (디테일 보강 권장)

**효과**: 24파일 → 32파일 4언어 완전 대칭 구조 도달. 일본 시장 SEO/소셜 공유 ready. JP 점진 확장(8페이지 본문) 외 추가 인프라 작업 0.

### 공통 컴포넌트 v2.4 — Phase 5 일본어 4번째 언어 추가 (2026-04-28)
v2.3 다음 단계. 일본 시장 B2B 진입을 위해 4번째 언어(JP) 인프라 + `jp/index.html` 단일 랜딩 추가. 24파일 → 25파일 체제로 확장.

- [x] **신규 컴포넌트 4종**:
  - `components/header.jp.html` — 일본어 메뉴 마크업 (会社案内 / グルコソリューション / メディカルフード / 3 バランス / ブランドチャンネル). lang-switch 4 항목 (한국어 / English / 中文 / 日本語 active)
  - `components/footer.jp.html` — 일본어 푸터 (製品 / 会社 / 公式チャンネル + 일본어 공식 한 줄 문장)
  - `components/head-meta.jp.html` — Noto Sans JP + Noto Serif JP + Pretendard + Inter 폰트 묶음
  - `components/head-jsonld-org.jp.html` — Organization JSON-LD 일본어 (description + 가타카나 alternateName "ウェルネスヘルスケア" + 가타카나 founder 이름 "チュ・ソヨン")

- [x] **KO/EN/ZH 24파일 헤더 lang-switch에 JP 항목 추가** — 4번째 언어 노출. `components/header.{ko,en,zh}.html` 1줄씩 수정 + 빌드로 24파일 자동 동기

- [x] **빌드 시스템 LANGS 배열 확장**:
  - `scripts/build-components.js` — `LANGS`에 `{code:'jp', dir:'jp/', assetPrefix:'../'}` 추가. 25개 파일 처리 (KO 8 + EN 8 + ZH 8 + JP 1, 나머지 7개 JP 페이지는 fs.existsSync 기반 자동 skip)
  - `scripts/build-sitemap.js` — `LANGS`에 `{code:'ja', dir:'jp/', hreflang:'ja'}` 추가. **`pageExists()` 헬퍼 신규** — 실제 존재하는 파일만 sitemap·alternates에 포함. JP가 점진 확장될 때마다 sitemap이 자동 정합 (수동 갱신 불필요). 25 → 26 URL

- [x] **`jp/index.html` 작성** (en/index.html 베이스로 일본어 번역):
  - `<html lang="ja">`, `og:locale=ja_JP` + alternate (ko_KR/en_US/zh_CN)
  - title/meta description/keywords 일본어 (B2B 톤, "OEM・パートナーシップ・代理店募集中" 등 일본 시장 키워드)
  - canonical `https://wellness-hc.com/jp/index.html`
  - hreflang ko/en/zh-CN/ja/x-default 5종 (KO main → root `/`)
  - Page-specific JSON-LD (Product×2 + SoftwareApplication×2 + BreadcrumbList) 일본어 번역 — `inLanguage:["ko","en","ja"]`
  - 본문 6 섹션 일본어 번역: Cinematic Intro, Hero (4 value cards), Philosophy (4 cards), One Philosophy/Four Practices, Roadmap (5 nodes), CTA Band
  - mobile-cta-bar / back-to-top aria-label 일본어

- [x] **검증**:
  - 빌드: 25 processed / 7 skipped(존재하지 않는 JP 7페이지) / 0 errors
  - 멱등성: 재빌드 시 25/25 변경 없음
  - sitemap: 26 URLs, jp/index.html 포함, 모든 KO/EN/ZH/JP index.html에 ja hreflang 자동 추가
  - 24/24 KO/EN/ZH 헤더 lang-switch에 `>日本語<` 자동 동기화
  - JP 페이지에서 4 언어 (한국어/English/中文/日本語) 모두 노출

- [x] **CLAUDE.md 통계 갱신**: 24파일 → 25파일 체제 (KO 8 + EN 8 + ZH 8 + JP 1)

**hreflang 정책 (4번째 언어 도입 후)**:
- `jp/index.html` HEAD: ko/en/zh-CN/ja/x-default 5종 모두 선언 (메인 페이지)
- `KO/EN/ZH index.html`: ja hreflang 자동 추가 (jp/index.html 존재하므로)
- `KO/EN/ZH 하위 페이지` (company.html 등): ja hreflang 미포함 (jp 대응 페이지 없음 — Google 정책 상이 콘텐츠 매핑 방지)
- 향후 jp/{page}.html 추가 시 sitemap이 자동으로 ja alternate 포함 (수동 갱신 0)

**JP 점진 확장 가이드**:
1. `jp/{page}.html` 신규 작성 시 KO/EN/ZH 베이스 복제 + 일본어 번역
2. SHARED:HEAD/HEADER/FOOTER/JS 마커 + HEAD-META/HEAD-JSONLD-ORG 마커가 모두 있어야 함 (베이스에 이미 포함)
3. `node scripts/build-components.js && node scripts/build-sitemap.js` 1회 실행
4. sitemap.xml + 모든 KO/EN/ZH 동등 페이지의 ja hreflang 자동 갱신

### 공통 컴포넌트 v2.3 — Phase 4 (4a + 4b) HEAD 공통 메타 + Org JSON-LD 컴포넌트화 (2026-04-28)
v2.2 다음 단계. 24파일 HEAD 블록 가장 큰 잔여 부채인 (1) 공통 메타 9~10라인 (charset/viewport/robots/twitter/icon/preconnect/font + ZH baidu) 과 (2) Organization JSON-LD 26라인 (3 언어 변형)을 컴포넌트화. **자연스러운 부수효과**: 24파일에서 발견된 Org JSON-LD drift (foundingDate `2012`/`2026-03` 혼재, en/business · zh/business의 streetAddress 변형) 자동 정정.

- [x] **사전 분석 결과 — drift 발견**:
  - KO Org JSON-LD: 7/8 동일, `company.html`만 `foundingDate: "2026-03"` (다른 7개 `"2012"`)
  - EN Org JSON-LD: 6/8 동일, `en/company.html`은 `2026-03`, `en/business.html`은 streetAddress 다름 (`Wonju-si` vs `Wonju`)
  - ZH Org JSON-LD: 6/8 동일, 동일 패턴 (company.html 정정값, business.html 변형 streetAddress)
  - ZH 폰트 CSS: 7/8 동일, `zh/business.html`만 폰트 family 순서 다름 (`Pretendard, Noto Sans SC, Noto Serif SC, Noto Serif KR, Inter` vs 다른 7개의 `Pretendard, Noto Serif KR, Noto Sans SC, Noto Serif SC, Inter`)
  - 결론: 컴포넌트화로 전부 캐노니컬 통일 (foundingDate **`2026-03`**, streetAddress, 폰트 순서)

- [x] **신규 컴포넌트 6개**:
  - `components/head-meta.{ko,en,zh}.html` — 공통 메타 8~9라인 (charset/viewport/robots/twitter/favicon/preconnect×2/font, ZH는 + Baidu meta + 추가 폰트)
  - `components/head-jsonld-org.{ko,en,zh}.html` — Organization JSON-LD 26라인 (언어별 description은 v2 공식 한 줄 문장 그대로)
  - 변경 시: 한 파일 편집 + `node scripts/build-components.js` → 24파일 자동 동기. 공식 한 줄 문장 변경 시 v3 한 번만 편집 (이전엔 24번 수정 필요)

- [x] **신규 1회성 스크립트 `scripts/mark-head-blocks.js`** (apply 모드 / dry-run 모드):
  - 24파일에서 공통 메타 9개 라인 시그니처 정규식 매칭 → 원위치 삭제
  - Org JSON-LD 블록 (`<script>` ... `"@type": "Organization"` ... `</script>`) 찾기 → 직전 코멘트(`<!-- JSON-LD: Organization -->`) 포함 삭제
  - SHARED:HEAD 시작 마커 직후에 `<!-- HEAD-META:START --> ... <!-- HEAD-META:END -->` + `<!-- HEAD-JSONLD-ORG:START --> ... <!-- HEAD-JSONLD-ORG:END -->` 마커 쌍 + placeholder 삽입
  - 멱등성: 마커 이미 있으면 skip
  - 24/24 적용 성공, 0 issues

- [x] **빌드 스크립트 `scripts/build-components.js` 확장** — `tplHeadMeta` / `tplHeadJsonldOrg` 로드 + 마커 사이 치환 로직 추가. 빌드 시 24파일 동시 동기화

- [x] **검증 (24파일 마커 사이 정규화 후 md5)**:
  - HEAD-META: 8 KO + 8 EN + 8 ZH = 각 언어 단일 해시 (총 3종) ✅
  - HEAD-JSONLD-ORG: 동일 패턴 ✅
  - 라인 수 변화: 평균 +5 라인/파일 (마커 4줄 + 정렬 1줄). 부채 해소 vs 라인 수 미세 증가는 의도된 트레이드오프
  - 멱등성: `node scripts/build-components.js` 재실행 시 24/24 변경 없음
  - HTML 구조 무결성: 모든 파일 `<html>=1, <head>=1, <body>=1, <style>=1` 균형 유지
  - 마커 6쌍 공존: HEAD-META · HEAD-JSONLD-ORG · SHARED:HEADER · SHARED:FOOTER · SHARED:JS · Phase2 CSS 영역 (3쌍) — 충돌 0

- [x] **drift 자동 정정 결과**:
  - foundingDate `2012` → `2026-03` (24파일 일괄 정정, CLAUDE.md "회사 핵심 정보 — 설립: 2026년 3월"과 일치)
  - en/business.html streetAddress 짧은 변형 → 풀 버전으로 통일
  - zh/business.html 폰트 family 순서 → 캐노니컬 순서로 통일

**Phase 4 잔여 (별도 스프린트)**:
- 4c: CSS 토큰 + 공통 타이포 외부화 (`styles/tokens.css`, `styles/typography.css`) — 약 3,600라인 부채. 인라인 `<style>` boundary 식별 필요 (Phase 2와 유사한 검토 필요)
- 4d: 페이지별 메타 데이터 정의 + 주입 (title/description/keywords/canonical/hreflang/og:*/twitter/page-specific JSON-LD) — 페이지별 데이터 모델 설계. 가장 큰 작업

**효과**: v2.0~v2.3 누적 결과 — 24파일 공통 영역 (HEAD 메타 + Org JSON-LD + HEADER + FOOTER + JS + CSS 인라인) 모두 단일 진실 원본화. 사용자가 시작점에서 보고한 "한쪽만 수정되고 다른 쪽 누락" 페인은 v2.0 이래 구조적으로 불가능 (마커 사이 직접 편집 시도해도 다음 빌드가 덮어씀).

### 공통 컴포넌트 v2.2 — Phase 3 lang-switch 드롭다운 통일 + sitemap 자동화 (2026-04-28)
v2.1 인라인 CSS 제거 다음 단계. EN/ZH 16파일 평면 lang-switch (KO/EN/中 가로 토글)를 KO 드롭다운 형태로 통일 + 25 URL sitemap.xml 수동 관리를 자동 생성으로 전환.

- [x] **A. EN/ZH lang-switch 드롭다운 통일 (16파일 동시)**
  - `components/header.en.html` 평면 토글 → 드롭다운 마크업 교체. `.lang-current` 라벨: `English`. 서브메뉴 항목: `한국어 / English (active) / 中文` + sub-desc (`Korean · KO`, `EN`, `简体 · ZH`)
  - `components/header.zh.html` 동일 패턴, `.lang-current` 라벨 `中文`, 활성 항목은 ZH
  - `styles/header.css`에서 평면 lang-switch dead code 8줄 제거 (`.lang-switch:not(.nav-item)` 룰 6개 + 모바일 미디어 쿼리 1개). v2.1까지 잠정 호환을 위해 잔존했으나 16파일 완전 통일로 불필요해짐
  - `node scripts/build-components.js` 1회 실행 → 24파일 일괄 동기화. 24/24 lang-switch가 `<div class="nav-item lang-switch">` 동일 마크업으로 정합
  - 시각 결과: 모든 언어에서 우측 헤더에 globe 아이콘 + 현재 언어명 + chev 화살표 버튼, 호버 시 드롭다운 펼쳐짐. 평면 텍스트 토글(`KO / EN / 中`) 형태는 사라짐. 데스크톱·모바일 동일 동작 (모바일 햄버거 메뉴 안에서도 정합)
  - 효과: KO ↔ EN ↔ ZH 언어 변경 UX 일관성 확보 + 4번째 언어 추가(JP 등) 시 헤더 마크업 변경 0줄 (서브메뉴에 항목 1줄만 추가)

- [x] **B. sitemap.xml 자동 생성 (25 URL)**
  - 신규 스크립트 `scripts/build-sitemap.js` (Node, 의존성 0). 사용법: `node scripts/build-sitemap.js` (생성), `--dry-run` (stdout 출력), `--check` (기존 파일과 diff)
  - 단일 진실 원본: `PAGES` 배열 (8 페이지) + `LANGS` 배열 (ko/en/zh-CN). 각 URL마다 ko/en/zh-CN/x-default 4종 alternate 자동 생성
  - 우선순위 정책 함수 `getPriority(langCode, page)`:
    - `1.0` — 도메인 루트 `/` + KO `/index.html`
    - `0.9` — KO 제품 페이지 (company/gluco/vcgm/organic/3balance) + 비-KO `/index.html`
    - `0.8` — KO contact/business + 비-KO 제품 페이지 + 비-KO business
    - `0.7` — 비-KO contact
  - changefreq 정책: KO `/`와 `/index.html`만 `weekly`, 나머지 `monthly`
  - lastmod: 빌드 시점 UTC 날짜 자동 (`new Date().toISOString().slice(0,10)`)
  - **버그 수정 1건**: 기존 sitemap.xml의 `/en/business.html` x-default가 self를 가리켰던 것을 다른 페이지들과 일관되게 `/business.html` (KO 버전)으로 정정. SEO 영향: minimal (Google은 hreflang 양방향만 매핑하면 OK)
  - 특수 케이스: `/en/index.html`, `/zh/index.html`의 ko alternate는 `/` (도메인 루트)을 가리킴. KO canonical이 `/index.html`이 아니라 `/`이기 때문 (index.html `<link rel=canonical href="https://wellness-hc.com/">` 일치)
  - 검증: 새 vs 기존 sitemap 의미 diff 결과 25/25 URL 모두 일치 (단일 x-default 버그 수정 1건 제외)

- [x] **CLAUDE.md "24파일 동기화" 규칙 v2.2 갱신**: PAGES 추가/삭제 시 `scripts/build-components.js`의 `PAGES` 배열 + `scripts/build-sitemap.js`의 `PAGES` 배열 모두 갱신. 두 스크립트가 같은 배열 데이터 구조 사용 (향후 공유 모듈로 통합 가능). HTML/JS/CSS/sitemap 모든 동기화 자동 — `node scripts/build-components.js && node scripts/build-sitemap.js`

**효과**: v2.0 (HTML/JS) + v2.1 (CSS) + v2.2 (lang-switch UX 일관 + sitemap 자동) = 컴포넌트/스타일/사이트맵 4개 부채 동시 정리. 향후 페이지 추가는 ① `PAGES` 배열 2곳 갱신 ② 신규 HTML에 4쌍 마커 삽입 ③ `node scripts/build-components.js && node scripts/build-sitemap.js` 1회 실행으로 끝.

### 공통 컴포넌트 v2.1 — Phase 2 인라인 CSS 제거 + 마커 라벨 통일 (2026-04-27, 24파일 동시)
v2.0 빌드 시스템 도입 직후 후속 작업. v2.0에서는 외부 CSS `<link>` 태그만 추가하고 인라인 헤더/푸터 CSS는 잔존 (외부가 후행 적용되어 우선) → v2.1에서 인라인 영역을 마커 사이 placeholder로 대체하여 CSS 단일 진실 원본도 확보.

- [x] **신규 1회성 스크립트 `scripts/mark-inline-css.js`**: 24파일의 인라인 CSS 영역 boundary 자동 감지 + 마커 쌍 삽입. 휴리스틱 — OVR end는 글로벌 셀렉터(`*{box-sizing}`, `html`, `body{`) 또는 다음 `/* === Section` 섹션 코멘트 직전, BASE end는 다음 섹션 코멘트 직전, FTR end는 `.reveal{` (Motion CSS 첫 룰) 또는 `</style>` 직전. dry-run + apply 모드 분리. 23/24 파일에서 OVR/BASE/FTR 3영역 감지, business.html 캐노니컬은 BASE/FTR 2영역 (override 블록 없음 — v3 통합본)
- [x] **삽입된 마커 (24파일 공통)**:
  - `/* HEADER-CSS:OVR-START */` ~ `/* HEADER-CSS:OVR-END */` (23파일)
  - `/* HEADER-CSS:BASE-START */` ~ `/* HEADER-CSS:BASE-END */` (24파일)
  - `/* FOOTER-CSS:START */` ~ `/* FOOTER-CSS:END */` (24파일)
- [x] **빌드 스크립트 `scripts/build-components.js` 확장**: 마커 사이 콘텐츠를 단일 placeholder 라인으로 치환 (`/* extracted: header v3 override — see styles/header.css or styles/footer.css */`). 마커는 보존 → 멱등 유지
- [x] **삭제된 인라인 CSS 영역 라인 수**: index.html -146 / en/index.html -127 / zh/index.html -127 / business.html -77 / en/3balance.html -124. 평균 -100 라인/파일. 총 -2,400 라인 인라인 중복 코드 제거
- [x] **마커 라벨 통일**: HEADER/FOOTER/JS 마커에서 `(EN)` / `(ZH-CN)` 접미사 제거 — CLAUDE.md spec상 lang 태그는 HEAD 마커에만 의도된 것. 빌드 스크립트가 매 빌드 시 plain 형태로 자동 정규화 (`<!-- ===== SHARED: HEADER v1.0 ===== -->`). HEAD 마커는 spec 그대로 보존
- [x] **시각 회귀 검증**:
  - 외부 `styles/header.css`에 헤더 룰 22개 셀렉터 모두 존재 (header.site, .hdr-inner, .brand, nav.main, .nav-item, .submenu, .cta-sm, .lang-switch.nav-item, .lang-switch:not(.nav-item), .menu-btn, .lang-submenu, 4개 미디어 쿼리 등)
  - `.submenu::before` (구 base의 brand-strip pseudo)는 외부 CSS에 없음 — v3 디자인이 `border-top:3px solid var(--brand)`로 직접 구현. 시각 등가
  - `sticky header anchor offset` 룰(`section[id]...{scroll-margin-top}`)은 OVR 영역 BAKK에 위치해 보존됨
  - HTML 구조 무결성: 24파일 모두 `<style>=1, </style>=1` 균형 유지
- [x] **검증 해시 (모든 24파일 마커 사이 정규화 후)**:
  - HEADER: KO 8 / EN 8 / ZH 8 — 각 언어 단일 해시 (총 3종)
  - FOOTER: 동일 패턴 (각 언어 단일 해시)
  - JS: 24파일 단일 해시 (`e8eef5d4...`)
  - 멱등성: 24/24 재실행 변경 없음
- [x] **CLAUDE.md "24파일 동기화" 규칙 v2.1 갱신**: HTML/JS/CSS 모두 `components/` + `styles/` 1회 편집 + `node scripts/build-components.js` 1회 실행으로 동기화 완료. 규칙 위반 가능성 0

**효과**: v2.0 (HTML/JS 동기화) + v2.1 (CSS 단일 진실 원본 + 마커 라벨 통일) = 사용자 보고된 핵심 페인 ("한쪽만 수정되고 다른 쪽 누락") 완전 해소. 향후 `business.html` v3 같은 헤더 격상 작업은 `styles/header.css` 1파일 편집 + `node scripts/build-components.js` 1회 실행만으로 24파일 자동 반영.

### 공통 컴포넌트 v2.0 — 빌드타임 인클루드 도입 (2026-04-27, 24파일 동시)
사용자 보고 — `business.html`만 헤더 v3 격상되고 `index.html` 등은 누락된 분기 사례 발견. 24파일 헤더 해시 정규화 비교 결과 **KO 4 / EN 2 / ZH 8 = 14/24 분기** 확인 → 빌드타임 인클루드 시스템 도입으로 단일 진실 원본 확보.

- [x] **신규 디렉터리 구조**:
  - `components/header.{ko,en,zh}.html` 6 파일 — 페이지별 lang-switch URL은 `{{PAGE_FILE}}` 플레이스홀더 (KO 드롭다운 / EN·ZH 평면 토글 — 기존 마크업 보존)
  - `components/footer.{ko,en,zh}.html` 3 파일 — 페이지별 변수 0
  - `components/scripts.html` 1 파일 — 3언어 동일 JS 블록 (scroll reveal / progress bar / nav toggle / 드롭다운 / 페이지 활성화 / mobile 메뉴)
  - `styles/header.css` 1 파일 — `business.html` v3 캐노니컬 (75줄) + 평면 lang-switch 호환 룰 (`.lang-switch:not(.nav-item)` 셀렉터 분기로 KO 드롭다운과 EN/ZH 평면 동시 지원)
  - `styles/footer.css` 1 파일 — 13줄
  - `scripts/build-components.js` 1 파일 — Node 빌드 스크립트, npm 의존성 0
  - `components/README.md` — 워크플로우 문서
- [x] **빌드 스크립트 동작**: ① 마커 보존, 마커 사이 콘텐츠만 치환 (`<!-- ===== SHARED: HEADER v1.0 ===== -->` ~ `<!-- ===== /SHARED: HEADER ===== -->` 등 4쌍). ② 플레이스홀더 `{{PAGE_FILE}}` 페이지 파일명 자동 주입 (예: `business.html` 빌드 시 `<a href="business.html" class="active">한국어</a>`). ③ `<head>` 안 `</style>` 직후, `<!-- ===== /SHARED: HEAD ===== -->` 직전에 외부 CSS `<link>` 태그 멱등 삽입 (KO=`styles/...`, EN/ZH=`../styles/...`)
- [x] **24파일 일괄 빌드 실행**: `node scripts/build-components.js` → 24/24 성공, 0 오류. 멱등성 검증 (재실행 시 0 변경 확인)
- [x] **분기 해소 검증**: 빌드 후 헤더 마크업 정규화 해시 — KO 8파일 모두 `68c7cbda...` / EN 8파일 모두 `bab02d75...` / ZH 8파일 모두 `fec475d0...`로 수렴. **14/24 분기 → 0/24 분기**. 푸터 동일 패턴(언어별 1해시), JS는 24파일 전체 1해시 (`e8eef5d4...`)
- [x] **`index.html` 동결 예외 1회 적용** (사용자 승인): SHARED:HEADER/FOOTER/JS 마커 사이 콘텐츠 자동 치환 + `<head>`에 `<link>` 2개 추가. 디자인·JSON-LD·메타·hero·practices·roadmap 등 본문 영향 0건. line 수 1660 → 1558 (헤더/JS 압축화로 -102, 본문 무손상)
- [x] **CLAUDE.md 규칙 업데이트**: 기존 "24파일 동시 수정 필수" → "**`components/`만 수정 → `node scripts/build-components.js`** 1회 실행". 신규 페이지 추가 시 `PAGES` 배열 갱신 + 4쌍 마커 삽입 절차 명문화
- [x] **인라인 CSS 잔존 (Phase 2 예정)**: 24파일 `<style>` 안의 헤더/푸터 CSS 영역은 그대로. 외부 CSS `<link>`가 후행 적용되어 외부가 우선 (CSS 캐스케이드 순서). Phase 2에서 인라인 CSS 영역 제거 + 마커 라벨 통일 (`(EN)` / `(ZH-CN)` 접미사) 예정

**효과**: 사용자 보고된 핵심 페인 ("한쪽만 수정되고 다른 쪽 누락") 직접 해소. 향후 헤더/푸터/네비 변경은 1회 편집 + 1회 빌드로 24파일 자동 반영.

### gluco-solution.html Hero CTA 1개 제거 (2026-04-27, 3언어 동시)
사용자 결정 — Hero CTA "제품 자세히 보기" / "See the product line" / "查看产品线" 모두 제거. 헤더 드롭다운·pillar 카드 등 대체 진입로 충분하다고 판단.

- [x] **KO `gluco-solution.html`**: `<a class="btn btn-primary" href="daily-organic.html#product">제품 자세히 보기</a>` 제거. 잔존 = `<a class="btn btn-ghost" href="vcgm.html">vCGM 앱 보기 →</a>` 단일
- [x] **EN `en/gluco-solution.html`**: `<a class="btn btn-primary" href="#structure">See the product line</a>` 제거. 잔존 = `<a class="btn btn-ghost" href="vcgm.html">View vCGM App →</a>` 단일
- [x] **ZH `zh/gluco-solution.html`**: `<a class="btn btn-primary" href="#structure">查看产品线</a>` 제거. 잔존 = `<a class="btn btn-ghost" href="vcgm.html">了解 vCGM 应用 · EN →</a>` 단일
- [x] **잔존 CTA 스타일 보존**: `btn-ghost` 그대로 유지 (사용자 명시 없어 primary promote 보류 — 필요 시 별도 결정)
- [x] **Hero 좌우 균형 조정 (CSS, 3언어 동시, 같은 날 적용)**: `.subhero .wrap` 컬럼 비율 `1.1fr .9fr` → `1.15fr .85fr` / `gap:60px` → `72px` / `.subhero-visual img` `max-height:540px` 캡 + `justify-content:center` + `display:block` 추가. 단일 CTA로 짧아진 텍스트 높이와 이미지 균형 회복

### [참고용 보존] 옵션 A 시도 기록 (2026-04-26, 3언어 동시)
사용자 버그 리포트 — KO `gluco-solution.html` Hero CTA "제품 자세히 보기" 클릭 시 daily-organic.html(메디컬푸드)로 이동되어 컨텍스트 깨짐. 옵션 A 채택으로 프리미엄 혈당솔루션 상세 섹션을 gluco-solution.html로 환원.

- [x] **섹션 이전**: `<section id="product">...</section>` 약 48줄 블록을 `daily-organic.html`에서 제거 → `gluco-solution.html`로 이전 (KO/EN/ZH 3개 파일 동시)
  - 위치: gluco-solution.html 내부 placeholder comment `<!-- 프리미엄 혈당솔루션: daily-organic.html(메디컬푸드)로 이동됨 -->`(line 954 KO) 자리에 삽입
  - daily-organic.html 자리에는 placeholder comment `<!-- 프리미엄 혈당솔루션: gluco-solution.html#product 로 이전됨 (2026-04-26) -->` 잔존 (이력 표기)
  - 섹션 내부 `<a href="#buy">` CTA → `<a href="daily-organic.html#buy">` 크로스페이지 앵커로 갱신 (구매 채널 섹션은 daily-organic.html에 그대로 존재)
- [x] **24파일 링크 정합성**: `daily-organic.html#product` → `gluco-solution.html#product` 일괄 갱신
  - KO 8파일 + EN 8파일 + ZH 8파일 = 24파일 전수 (헤더 드롭다운 + 푸터 + Hero CTA + pillar 카드 등 모든 위치)
  - 검증: `daily-organic.html#product` 0건 잔존 / `id="product"` 3개 파일(KO/EN/ZH gluco-solution.html)에만 존재 ✅
- [x] **정보 구조 개선 효과**:
  - `gluco-solution.html` = "통합 혈당 관리" 카테고리 허브에 핵심 제품 detail이 같은 페이지 안에 위치 (사용자 기대와 일치)
  - `daily-organic.html` = "데일리 오가닉" 단일 제품 페이지로 포커스 명확화 (이전엔 두 제품 혼재)
  - 헤더 드롭다운 "글루코솔루션 → 프리미엄 혈당솔루션" 메뉴 흐름이 직관적으로 정렬
- [x] **사용자 보고된 직전 버그(`#product` 깨진 앵커)와 통합 해소**: 2026-04-26 오전 footer/Hero CTA를 `daily-organic.html#product`로 임시 수정했으나, 본 환원으로 모든 링크가 `gluco-solution.html#product` 단일 진실 원본으로 정리됨

### Mission/Vision/Slogan 섹션 카피·디자인 개편 (2026-04-26, KO 단독)
디자이너 정진영·사용자 추소영 합동 피드백 — 종결형 불일치 + 시각 강조 부족 + 미션 카피 v1 잔존 3건 동시 해소.

- [x] **종결형 평서형 통일**: 미션 "...만듭니다." / 비전 "...글로벌 리딩 기업." (명사 단정·종결어미 누락) / 슬로건 "...아닙니다." → 모두 "...돕습니다." / "...성장합니다." / "...아닙니다." 평서형 통일. 정진영 의견 "문장 종결형 정리, 눈에 명확하게 기억에 남게" 반영
- [x] **카피 전면 재작성**:
  - **섹션 인트로**: "제품만 파는 회사가 아닙니다. 사람들이 더 쉽게, 더 오래, 건강한 삶을 이어갈 수 있도록 돕는 것이 우리의 일입니다." → "웰니스헬스케어는 **제품 하나를 파는 회사**가 아닙니다. 사람들이 자기 몸을 더 쉽게 이해하고, 매일의 생활을 더 좋은 방향으로 바꾸도록 돕습니다."
  - **미션 카드**: v2 공식 한 줄 문장 잔존 → 미션 전용 카피로 재작성. "웰니스헬스케어는 **디지털 헬스케어와 첨가물 제로 메디컬푸드**를 연결해서 사람들이 자신의 식사와 몸의 변화를 쉽게 이해하고, 생활 속에서 더 좋은 선택을 이어가도록 돕습니다." (Option D 룰상 미션 카드는 페이지별 자율 영역. 푸터·JSON-LD·Hero 3곳 v2 통일은 무손상)
  - **비전 카드**: "사람과 사랑, 신뢰를 바탕으로 웰니스 라이프의 가치를 제공하는 글로벌 리딩 기업." → "메디컬푸드, 혈당 데이터, 혈당솔루션, 생활기록, AI 코칭을 연결한 **생활형 디지털 헬스케어 플랫폼**으로 성장합니다." (구체적 채널 명시 + 평서형)
  - **슬로건 카드**: "우리는 제품만 파는 회사가 아닙니다." → "우리는 **제품만 파는 회사**가 아닙니다." (`<strong>` 강조만 추가)
- [x] **시각 강조 디자인 (3종 결합)**:
  - **카드 상단 4px 컬러 바** (`.m-card::before` + `nth-child` 분기): 미션=`var(--brand)` 그린 #0B6E4F / 비전=`var(--accent)` 블루 #0369A1 / 슬로건=`#F59E0B` 앰버
  - **m-tag 솔리드 배경 칩**: 기존 텍스트 컬러만 → `padding:5px 12px;border-radius:999px;color:#fff;background:var(--brand|--accent|#F59E0B)` 카드별 배경
  - **핵심 문구 `<strong>` bold + 카드 컬러**: 미션·인트로·슬로건 strong은 전역 룰에 따라 `var(--brand)` 그린, 비전/슬로건은 `nth-child` 오버라이드로 블루/앰버 적용 (`p strong{color:...}`)
  - **카드 그림자 격상**: hover 시 `var(--shadow)` → `var(--shadow-float)` (입체감 ↑)
- [x] **빨강 컬러 미채택 사유 기록**: 사용자가 "빨간색·청색·보라색"을 제안했으나, 의료/헬스케어 사이트에서 빨강은 경고·위험·오류 신호로 인지되므로 메인 강조 컬러로 부적합. 대안으로 그린(브랜드)·블루(액센트)·앰버(워름) 트리플 채택. Cleveland Clinic·Mayo Clinic·Sinocare 등 글로벌 의료 사이트 참고
- [x] **EN/ZH 동기화 (2026-04-26 추가)**: 사용자 추가 요청으로 `en/company.html`·`zh/company.html` 동시 적용 완료
  - **EN 섹션 인트로**: "Wellness HealthCare is **not just a company that sells products**. We help people understand their own bodies more easily and shift their everyday lives in a better direction."
  - **EN 미션**: "Wellness HealthCare connects **Digital Healthcare and additive-free Medical Food** so that people can easily understand their own meals and bodily changes, and keep making better choices in everyday life."
  - **EN 비전**: "We grow into a **lifestyle Digital Healthcare platform** that connects Medical Food, glucose data, glucose solutions, life logs, and AI coaching."
  - **EN 슬로건**: '"We are **not simply a company that sells products**."'
  - **ZH 섹션 인트로**: "Wellness HealthCare **不仅仅是一家销售产品的公司**。我们帮助人们更轻松地理解自己的身体，让每一天的生活向更好的方向改变。"
  - **ZH 미션**: "Wellness HealthCare 将**数字健康与零添加医疗食品**连接起来，帮助人们更轻松地理解自己的饮食与身体变化，在生活中持续做出更好的选择。"
  - **ZH 비전**: "成长为连接医疗食品、血糖数据、血糖解决方案、生活记录与 AI 教练的**生活型数字健康平台**。"
  - **ZH 슬로건**: '"我们**不仅仅是一家销售产品的公司**。"'
  - **CSS 동일 적용**: 카드 상단 4px 컬러 바 (그린/블루/앰버) + m-tag 솔리드 칩 + nth-child p strong 컬러 분기 (mission 그린/vision 블루/slogan 앰버) + 카드 그림자 격상

### 중문판 구축 (2026-04-24, 8페이지 완전 대칭)
중국 본토 B2B 타깃. `/zh/` 하위 폴더 구조, **KO/EN과 완전 대칭 8페이지** 구축 완료.

- [x] **zh/ 8파일 일괄 구축**: index / company / gluco-solution / vcgm / daily-organic / 3balance / contact — 각 페이지 `en/*`를 베이스로 복제 후 간체 중문화
- [x] **공통 HEAD 설정**: 각 파일 `lang="zh-CN"`, canonical `/zh/*.html`, OG `zh_CN` + alternate `ko_KR`·`en_US`, hreflang 4종(ko/en/zh-CN/x-default), Baidu `baidu-site-verification` placeholder meta
- [x] **JSON-LD 중문화**: 각 페이지별 Organization / BreadcrumbList + 페이지별 특화 스키마 (Product×2 / SoftwareApplication / FAQPage 등) 간체 재작성. `inLanguage:["ko","en","zh-CN"]` 통일. Node 파서 검증 전체 0 failed
- [x] **폰트 추가**: 구글폰트 Noto Sans SC + Noto Serif SC 로드. body font-family에 `'Noto Sans SC','PingFang SC','Microsoft YaHei'` 폴백 체인 삽입. `.num-display`에 `'Noto Serif SC'` 추가
- [x] **본문 번역**: 공식 한 줄 문장 4곳 일관 반복, 각 페이지 전 섹션(Hero/Features/FAQ/CTA 등) 본토 B2B 톤 번역, footer 주소/카피라이트 간체 재작성. Wellness HealthCare 영문명 유지 + 첫 등장 `（韩国健康保健）` 병기
- [x] **내부 링크 네트워크 완성**: 초기 구축 시 `../en/*`로 연결됐던 내부 링크를 zh 하위 페이지가 완성됨에 따라 순차 승격. 최종적으로 zh 8파일 간 완전 로컬 연결, `../en/*`는 언어 스위처의 EN 링크 1건만 잔존
- [x] **언어 스위처 v1.1 승격 (24파일 전체)**: 기존 KO 8파일 + EN 8파일 헤더의 `KO / EN` 2개 토글을 `KO / EN / 中` 3개로 확장. index.html 동결 규칙은 사용자 승인 후 예외 1회 적용(언어 스위처 블록 +3줄만 수정, 디자인·JSON-LD 영향 0건). KO/EN 각 페이지의 `中` 링크는 대응하는 zh 쌍 파일로 승격 (14/14 페어 매칭 완료)
- [x] **hreflang 전략 분리**: `zh/*`는 ko/en/zh-CN/x-default 4종 완비. **KO/EN 하위 페이지는 zh-CN hreflang 미포함** — 이유: Google이 hreflang을 "동일 콘텐츠의 언어 변형" 매핑으로 보기 때문에, 각 KO/EN 페이지는 자신의 `zh/*` 짝을 hreflang으로 지정하는 것이 원칙이지만 현재 단순화를 위해 미적용. 언어 스위처(UX) 3개는 그대로 유지
- [x] **SEO 체크리스트**: sitemap.xml 25 URL 확장 + 모든 URL에 hreflang ko/en/zh-CN/x-default alternate 양방향 지정

---

## 📋 TODO

### 🔴 배포 전 필수
- [x] ~~`sitemap.xml`에 `contact.html` 추가~~ (2026-04-23, 영문판 구축 단계에서 함께 해결: 15 URL로 확장)
- [ ] 실제 도메인 확정 후 `canonical` / OG URL / sitemap.xml / robots.txt 전수 치환 — 현재 `wellness-hc.com` 가정
- [ ] Google Search Console · Bing Webmaster 실제 등록 (hreflang 양방향 태그로 KO/EN 인덱싱 준비 완료)
- [ ] 대표 OG 이미지 별도 제작 (1200×630) — 현재 `img/logo.png` 사용
- [ ] 전화번호 실제 번호로 치환 — ~~`033-000-0000` 플레이스홀더~~ 이미 **이메일 문의 버튼**으로 대체됨 (2026-04-23, 필요 시 전화번호 별도 추가)

### 🟠 콘텐츠 확장 (docx 요구사항 기준)
- [ ] **대표 소개 독립 페이지** — 추소영 대표(회복디자이너 안나) 상세, 현재 `company.html#ceo` 섹션만 존재
- [ ] **실제 사례 페이지** (연령/이전 불편/실천/변화/가장 좋았던 점 5요소)
- [ ] **후기 페이지** (생활밀착 표현 · 네이버 카페 인증글 인용)
- [ ] **블로그/뉴스룸** (지속 운영 · 네이버 카페 RSS 또는 자체 CMS)
- [x] ~~제품별 상세 페이지 4개~~ (vcgm / gluco-solution / daily-organic / 3balance 전부 작성 완료, 스크롤 깊이·FAQ 재점검 별도)

### 🟡 품질 개선
- [ ] 이미지 최적화 (WebP 변환, srcset 반응형, 특히 `home-img/*.jpg` 대용량)
- [ ] 홈이미지 KakaoTalk jpg 파일 정리·선별 (29장 중 실제 사용 여부)
- [ ] 접근성 감사 (키보드 탐색 / aria-label / 색 대비) — `:focus-visible`은 전역 적용됨
- [ ] Lighthouse 점수 90+ 목표 (모바일·데스크톱 동시)
- [ ] **24파일 공통 컴포넌트 v1.0 diff 자동 검증 스크립트** (KO 8 + EN 8 + ZH 8)
- [x] ~~영문판 Ingredients 이미지 번역~~ (2026-04-24, 사용자 제공 영문 PNG `product-img/organic-veggies-18-en.png` 1984×2140 신규 추가, `en/daily-organic.html`의 Ingredients 섹션 src 교체)
- [x] ~~중문판 Ingredients 이미지 번역~~ (2026-04-24, 사용자 제공 간체 PNG `product-img/organic-veggies-18-zh.png` 1984×2140 신규 추가, `zh/daily-organic.html`의 Ingredients 섹션 src 교체. 18종 원료명 간체 alt 전수 나열)

### 🔵 장기
- [x] ~~다국어 (ko / en)~~ (2026-04-23, 영문판 8페이지 구축 완료)
- [x] ~~다국어 (zh-CN 랜딩 1페이지)~~ (2026-04-24 1차, 중문판 `zh/index.html` 신설)
- [x] ~~중문판 하위 6페이지 확장~~ (2026-04-24 2차, zh/company · gluco-solution · vcgm · daily-organic · 3balance · contact 전수 구축 — KO/EN과 완전 대칭 24파일 체제 완성)
- [x] ~~sitemap.xml zh-CN 확장~~ (2026-04-24, 15 URL → **25 URL** 확장, 모든 URL에 hreflang ko/en/zh-CN/x-default 양방향 지정)
- [ ] **Baidu Zhanzhang 등록** — 본토 B2B 타깃이면 필수. `baidu-site-verification` meta의 `placeholder` 값을 실제 토큰으로 교체. Google Search Console과 별도 진행. **도메인 확정 후 진행 권장**
- [ ] **대표 한자 이름 확정** — 현재 `Soyeong Choo（추소영 · 康复设计师 Anna）`. 본인 확인된 한자 표기(예: 秋素英)로 JSON-LD + 본문 교체 (24파일 전수)
- [ ] **번체(zh-TW) 확장 검토** — 대만·홍콩 B2B 수요 발생 시. 간체 구조 복제 + 어휘 변환(软件→軟體, 数据→資料 등) 필요
- [ ] 정적 사이트 생성기 이관 검토 (Astro / Next.js) — `3balance/` Next.js 초기 구축 별도 진행 중. **현재 24파일 수동 동기화 임계점 도달** — 다음 확장(번체 추가 = 28파일) 전에 이관 권장
- [ ] 블로그 CMS 연결 (네이버 카페 RSS 또는 자체 headless CMS)

---

## 🔍 SEO / AI 검색 대응 체크리스트

참조 docx 9~11번 항목 기반:

- [x] HTML `<meta name="description">` · `keywords` · `robots` (KO + EN + ZH 전수)
- [x] Open Graph · Twitter Card (영문판 `og:locale:alternate=ko_KR`, 중문판 `og:locale=zh_CN` + alternate `ko_KR`·`en_US`)
- [x] JSON-LD Organization (foundingDate, founder, address, taxID, sameAs) — 24파일 전수(영문·중문판 현지화)
- [x] JSON-LD Product(3종) · SoftwareApplication(vCGM, 3balance) — 중문판 `inLanguage:["ko","en","zh-CN"]`
- [x] JSON-LD BreadcrumbList (중문판은 `name:"首页"`)
- [x] JSON-LD FAQPage (contact / gluco-solution / daily-organic / 3balance / vcgm — 중문판 하위 페이지 미구축으로 FAQPage 없음)
- [x] **hreflang 양방향 태그** (ko / en / x-default) — KO/EN HEAD 14파일 + sitemap.xml xhtml:link 전수. **zh/* 8파일은 ko/en/zh-CN/x-default 4종 완비**. KO/EN 하위 페이지는 현재 단순화를 위해 zh-CN hreflang 미포함 (언어 스위처 UX만 3개 노출, sitemap.xml에서는 전수 지정)
- [x] robots.txt (11개 AI 크롤러 허용 — GPTBot, ClaudeBot, PerplexityBot, Google-Extended 등)
- [x] **sitemap.xml (25 URL — 루트 + KO 8 + EN 8 + ZH 8, 모든 URL에 hreflang ko/en/zh-CN/x-default alternate 전수)**
- [x] **Baidu `baidu-site-verification` meta** — zh/index.html에 placeholder 삽입, 실제 등록 시 교체
- [ ] Google Search Console 등록
- [ ] Bing Webmaster Tools 등록
- [ ] Baidu Zhanzhang (百度站长) 등록 — 본토 B2B 타깃

---

## 📝 카피 레퍼런스 (회사소개서 PDF 직접 인용)

아래 문장들은 원문 그대로이며 변형 시 사용자 확인 필수:

- "사람과 사랑, 신뢰를 바탕으로 웰니스 라이프의 가치를 제공하는 글로벌 리딩 기업"
- "진짜 회복은 자연에서 시작됩니다."
- "암 투병 이후, 오직 채소와 과일만으로 건강을 되찾은 '명랑할매 추쌤'의 회복 경험에서 웰니스헬스케어가 시작되었습니다." *(원본 PDF 인용 — 현재 사이트 노출은 v2 버전, 아래 참고)*
- **v2 (2026-04-26 갱신, `company.html#ceo` lead)**: "유방암 투병 이후, 아침 채소과일 식사와 식단에서 자연음식 비율을 높이며 건강을 되찾은 경험을 바탕으로 더 많은 사람들이 건강하고 가치 있는 삶을 살 수 있도록 웰니스 라이프를 선도합니다. 회복디자이너 안나로 활동하며 유튜브·SNS와 강의·커뮤니티에서 건강을 지키는 실천을 함께하고 있으며, 특히 식사와 혈당을 함께 보는 관점에 집중합니다."
- "타사가 원료 수입·혼합 가공 중심이라면, 웰니스헬스케어는 100% 국내산 유기농과 무첨가 동결건조 방식을 고수합니다."
- "우리는 제품만 파는 회사가 아닙니다."
- "숫자 하나에 멈추지 않습니다. 생활 전체를 봅니다." *(Cinematic Intro)*
- "2026에서 내일까지 — 사람 중심의 Connected Wellness" *(Roadmap)*

---

## 🧩 회사 핵심 정보 (팩트 체크용)

- 회사명: 웰니스헬스케어 (Wellness HealthCare)
- 사업자등록: 479-88-02309
- 설립: 2025년 1월 15일 (사용자 결정으로 회사 정보·meta·JSON-LD 모두 2025-01-15 단일 표기로 통일, 2026-04-30)
- 대표: 추소영 (명랑할매 추쌤 · 회복디자이너 안나)
- 본사: 강원도 원주시 소초면 구룡사로 127-1, 101호 (사업자등록 주소)
- 서울사무소: 서울특별시 송파구 법원로 55, 송파아이파크 오피스텔 C동 909호
- 사업분야: 유기농 프리미엄 식품 제조·유통 / 라이프코칭·웰니스 교육 / 디지털 헬스케어
- 주요 제품:
  - 프리미엄 혈당솔루션 (2026 출시) — 유기농 뽕잎 1-DNJ, 바나바잎 추출물, 코엔자임 Q10
  - 데일리 오가닉 프리미엄 (2025) — 18종 국내산 유기농 동결건조, 스틱포 3g/12g, 병 360g
  - vCGM — 스파이크제로24 (CGM 없이 혈당 예측하는 디지털 헬스케어 앱)
  - 3발란스 다이어트 (뇌·감정·습관 8주 통합 프로그램)
- 커뮤니티: 네이버 카페 웰니스헬스케어, 아침 클린시스템 챌린지 337명, 100일 인증 132명
- 유통: 쿠팡, 네이버 스마트스토어, 유니농나라 자사몰
- 공식 채널:
  - 네이버 카페: https://cafe.naver.com/wellnesshealthcare
  - 유튜브 (회복연구소 앤): https://youtu.be/7DVn72zf-64?si=k8hIg1CmbJY06tk9
  - 자사몰: https://wellness-hc.com/ (라벨: 웰니스몰 / Wellness Mall / Wellness 商城)
  - 일반 문의 이메일: info@wellness-hc.com (제품/앱 베타/코칭 등)
  - 비즈니스 문의 이메일: official@wellness-hc.com (OEM/파트너십/투자/B2B)
- 사회공헌: 안나 파운데이션 클럽 (암환우·자립준비청년·청년아동보육시설·노년취약계층)

---

## 🚨 자주 발생할 수 있는 실수

| 실수 | 방지 |
|------|------|
| 공식 한 줄 문장을 "더 예쁘게" 바꾸기 | 절대 금지. **3곳(Hero/Footer/JSON-LD) 동일 반복**이 SEO/AI 검색의 핵심. meta description은 페이지별 자율(v2 룰, 2026-04-26~) |
| index.html을 "조금만" 고치기 | index.html은 기준 파일·동결 상태. 하위 페이지를 index.html에 맞춘다, 그 반대가 아님 |
| 제품 소개를 Pillar보다 먼저 노출 | 사용자 지침 위반. Pillar(디지털헬스케어·메디컬푸드) 먼저 |
| "의료기기" 오해 소지 카피 | "참고용", "의료기기 아님" 문구 반드시 병기 |
| 중장년층에게 생소한 영문 용어 | CGM → "CGM(연속혈당측정기)" 즉시 풀어쓰기 |
| `홈이미지` 폴더의 임의 이미지 남용 | 실제 제품/현장 이미지만 선별 사용 (`home-img/` · `제품사진/`에서 큐레이션) |
| vCGM 앱 CLAUDE.md와 혼동 | 이 파일은 랜딩페이지 전용. 앱은 `../CLAUDE.md` |
| 5파일 기준으로 공통 컴포넌트 동기화 | 현재 **24파일**(KO 8 + EN 8 + ZH 8). 언어 스위처 v1.1(KO/EN/中)은 24파일 전체 필수. `grep -c ">中<"` = 1 검증 |
| KO/EN 하위 페이지 HEAD에 `hreflang="zh-CN"` 추가 | 금지. 중국어 대응 페이지가 없으면 Google이 상이 콘텐츠 매핑으로 판단. `zh/index.html` 자체에만 4종 hreflang 선언. KO/EN 하위 페이지는 언어 스위처(UX)만 3개 노출 |
| 중문판에서 한국어 하위 페이지 `company.html` 직접 링크 | 금지. 중문판은 **zh 로컬 경로만 사용** (예: `company.html`이 곧 `zh/company.html` 자체를 가리킴). `../en/*`는 언어 스위처의 EN 링크 1건만 허용 |
| 본토 사용자에게 번체(`zh-TW`) 노출 | 금지. 본토 B2B는 간체(zh-CN) 전용. 대만·홍콩 B2B 요구 발생 시 별도 `/zh-tw/` 경로로 분기 |
| `Pretendard`만으로 중문 렌더링 기대 | Pretendard는 중국 한자 글리프 미포함. zh-CN body font-family에 `'Noto Sans SC','PingFang SC','Microsoft YaHei'` 폴백 필수 |
| Baidu SEO를 Google과 동일하게 처리 | Baidu는 메타 태그 `baidu-site-verification` 별도 필요, sitemap도 百度站长(Zhanzhang) 별도 등록. Google robots.txt/sitemap만으로는 미인덱싱 |
| 영문판 이미지 경로 누락 | 영문판은 `../img/*` · `../home-img/*` · `../product-img/*` 상대 경로 필수. `img/...`처럼 쓰면 깨짐 |
| 영문판 헤더 `· KR` 표기 혼동 | `· KR`은 영문판이 없는 **외부 한국어 채널**(Naver Cafe / YouTube 한국어 콘텐츠 / 한국어 자사몰)에만 유지. 영문판이 생긴 내부 페이지에는 제거 |
| JSON-LD에 FAQPage 기대 (index.html) | index.html의 JSON-LD 3종은 Organization / Product+SoftwareApplication / BreadcrumbList. FAQPage는 `contact.html#faq` + gluco-solution / daily-organic / 3balance / vcgm 개별 페이지에 존재 |
| 영문 고유명사 번역 누락 | 회사명·제품명·대표명은 영문 표기 뒤 한글 괄호 병기 원칙. 예) `Wellness HealthCare (웰니스헬스케어)`, `Soyeong Choo (Recovery Designer Anna)`. "명랑할매 추쌤"은 영문판에서 제외 |
| 이미지 내 한글 텍스트를 HTML로 번역 시도 | PNG에 박힌 한글은 HTML/CSS로 번역 불가. 네이밍 규칙: KO = `{파일명}.png` / EN = `{파일명}-en.png` / ZH-CN = `{파일명}-zh.png` 3종 별도 제작 (예: `organic-veggies-18.png` / `-en.png` / `-zh.png`) |
| 한글판↔영문판 언어 스위처 엇갈림 | 각 페이지는 **같은 이름의 짝 파일**에만 링크 (예: `company.html ↔ en/company.html`). 영문판 누락 페이지가 생기면 `en/index.html`로 폴백 |
