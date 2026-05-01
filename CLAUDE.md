# 스파이크제로24 (vCGM) — Claude Code 프로젝트 컨텍스트

> CGM 없이 식사·운동 입력만으로 혈당을 예측하는 베이지안 학습 기반 웹앱  
> 단일 HTML 파일 구조 (`vcgm-senior.html`, 약 180KB)  
> 실측 데이터: 리브레2 CGM 착용 10명 기반 캘리브레이션

---

## 🎬 다음 대화 시작 가이드 (2026-04-08, 35 스프린트 누적)

**현재 상태**: `vcgm-senior.html` ~5,640줄, 69개 함수 단일성(+ _fmtDateKor/_renderDateBar/_navDate/_showPastDay), Soft Light 리스킨, Phase 1/2/3 완료, 리브레2 15명 실측 회귀 반영, 특허성 ★★★★

**즉시 이어갈 수 있는 작업 (우선순위순)**:
1. **PPR 계수 실측 튜닝** ★★★★★ — 청구항 1 핵심. CSV 15개(`C:\Users\SAMSUNG\Desktop\CSV파일\`)에서 검출된 736회 식후 피크로 `0.006/0.004/0.015` 계수 역산. normal 41 vs t2dm 55 상승 차이 기반.
2. **asymGaussian peakTime 튜닝** ★★★★ — 실측 피크 시간 평균 109분 vs FDB `pk` 45~80분 불일치. FDB 231종 pk 값 보정.
3. **특허 명세서 초안** ★★★★ — 스프린트34 실시예 A/B/C 자료로 바로 작성 가능. 독립항 5종(청구항 1 다층 베이지안, 2 학습격리, 3 다중합성, 4 운동역산, 5 우산)은 CLAUDE.md 본문에 설계됨.
4. **1형 당뇨 실측 데이터** ★★★ — 외부 의존. 현재 15명 중 0명.
5. **KIPRIS/Google Patents 공식 검색** ★★★ — 외부 변리사.

**새 대화 첫 메시지 예시**:
```
c:\Users\SAMSUNG\Desktop\앱개발\글루코\ 프로젝트 이어갑니다.
CLAUDE.md 정독 후 [원하는 작업] 진행해주세요.
CSV는 C:\Users\SAMSUNG\Desktop\CSV파일\ 15개.
```

**CSV 분석 결과 재사용** (스프린트34에서 도출, CLAUDE.md에 기록됨):
- 식후 피크 736회, 시간 평균 109분
- 단계별 상승: normal/pre 41, t2dm 55, severe 50
- 자동 단계 분류: normal 5 / pre 5 / t2dm 4 / severe 1
- 공복: normal 91, pre 110, t2dm 143, severe 176
- 야간(2-4시): normal 93, pre 115, t2dm 141, severe 189

**건드리면 안 되는 것**:
- `_learnMode` 학습 격리 구조 (특허 청구항 2 핵심)
- FDB `pk`/`sg` 의미 (peakTime/sigmaUp, 단백질/섬유질 아님)
- STAGE_PARAMS 학습 변수 학습 파이프라인

---

## 🚨 작업 전 반드시 읽을 것 (RULES)

### 절대 금지
- **JS 전체 재작성 금지** → 반드시 특정 함수만 str_replace 방식으로 교체
- **초기화 블록 추가 금지** → `setTimeout(hasSavedData...)` 블록은 JS 맨 끝에 정확히 **1개**만 존재
- **함수 중복 생성 금지** → `goTo`, `simulate`, `draw`, `refresh`, `initDashboard`, `renderDashboard` 는 각 1개만
- **null 체크 없는 DOM 접근 금지** → 반드시 `_setText()` 헬퍼 사용

### 수정 전 필수 확인
```bash
# 1. JS 문법 검사
node --check vcgm-senior.html  # (JS 추출 후)

# 2. 함수 중복 확인 (모두 1이어야 함)
grep -c "function goTo" vcgm-senior.html
grep -c "function simulate" vcgm-senior.html
grep -c "function draw" vcgm-senior.html
grep -c "function applyFeedback" vcgm-senior.html
grep -c "function _setText" vcgm-senior.html
grep -c "function initDashboard" vcgm-senior.html
grep -c "function renderDashboard" vcgm-senior.html

# 3. 초기화 블록 수 확인
grep -c "hasSavedData" vcgm-senior.html  # 2 (정의1 + 호출1, 호출은 setTimeout 80ms 래퍼 안)

# 4. 스프린트1 산출물
grep -c "severe_t2dm" vcgm-senior.html   # ≥3
grep -c "_fbTickGuard" vcgm-senior.html  # ≥2
grep -c "@media" vcgm-senior.html        # ≥3

# 5. 본문 :root 블록 (반응형 @media 내부 :root는 별개로 허용)
# 본문 1개 + @media 내부 2개 = grep ":root{" 결과 3 정상
```

### DOM 접근 패턴
```javascript
// ✅ 항상 이 헬퍼 사용 (null 안전)
function _el(id) { return document.getElementById(id); }
function _setText(id, v) { var e = _el(id); if(e) e.textContent = v; }
function setText(id, v) { _setText(id, v); }

// ✅ SVG className은 반드시 baseVal
el.className.baseVal = el.className.baseVal.replace(...)

// ✅ 탭 전용 요소는 탭 활성 여부 확인 후 접근
function draw() {
  if(!document.getElementById('pg-home')?.classList.contains('on')) return;
  // ...
}
```

### 자주 발생하는 에러 해결
| 에러 | 원인 | 해결 |
|------|------|------|
| `Cannot set properties of null (textContent)` | 비활성 탭 요소 직접 접근 | `_setText()` 사용 |
| `setText is not defined` | `_setText`로 정의 후 `setText` 호출 | alias 추가 |
| `className.replace is not a function` | SVG el에 `.className` 직접 접근 | `.className.baseVal` 사용 |
| 대시보드 까만 화면 | 초기화 블록 중복 / `_db_cur=null` | 초기화 블록 1개 확인, `if(v==null)return` |
| Maximum call stack exceeded | `goTo` 재귀 호출 | 오버라이드 금지, 직접 케이스 추가 |

---

## 🏗️ 앱 구조

### 파일
```
vcgm-senior.html   ← 단일 파일 (HTML + CSS + JS 전부 포함)
CLAUDE.md          ← 이 파일
```

### 탭 구성 (7개)
| 탭 ID | 레이블 | 내용 |
|-------|--------|------|
| `dashboard` | 홈(📊) | MZ 대시보드 — 메인 화면 |
| `home` | 대시보드(🏠) | 그래프 / XP / 챌린지 |
| `meal` | 식사(🍱) | 식사 기록 |
| `glucose` | 혈당(💉) | 혈당 입력 |
| `graph` | 그래프(📈) | 24h 상세 |
| `report` | 기록(📊) | 리포트 |
| `setting` | 설정(⚙️) | 설정 |

### 앱 시작 흐름
```
로드 → setTimeout 80ms (JS 맨 끝, 1개만)
  ├─ 저장 데이터 있음 → goTo('dashboard')
  └─ 없음 → 온보딩(initStageCards) → pFinish() → goTo('dashboard')
```

### JS 구조 순서 (변경 금지)
```
[헬퍼 함수: _el, _setText, setText]
[상수: STAGE_PARAMS, FDB, MEAL_SLOTS, ...]
[simulate() 예측 엔진]
[draw() 홈탭 그래프]
[renderGuide() 챌린지 카드]
[goTo() 탭 전환]
[addG(), addMeal() 데이터 입력]
[saveAll(), loadSaved() 저장]
[게임화: getGameStats(), updateGameUI()]
[대시보드: initDashboard(), renderDashboard(), _db_*]
[초기화: setTimeout(hasSavedData..., 80)]  ← 맨 마지막
[window.addEventListener('resize', ...)]    ← 맨 마지막
```

---

## ⚙️ 알고리즘 명세

### STAGE_PARAMS (실측 10명 기반)
| 단계 | ISF | alpha | FBG | dawn | sdn_base |
|------|-----|-------|-----|------|---------|
| normal | 20 | 1.0 | 93 | 5 | 28 |
| prediabetes | 14 | 1.6 | 110 | 20 | 55 |
| t2dm | 12 | 1.8 | 133 | 23 | 85 |
| t1dm | 12 | 2.2 | 135 | 50 | 42 |

### 핵심 공식
```
기저혈당: G(t) = FBG + dawn×exp(-(t-8.5)²/2σ²) + night_hgo×exp(-t/2.8)
식후 상승: dG = (wGI/100) × 10/circISF × alpha × mixFactor
mixFactor: max(0.75, 1 - 0.08×(음식수-1))
일주기 ISF: 새벽 0.70× / 오전 1.15× / 저녁 0.95× / 심야 0.80×
```

### 알려진 버그
```
✅ 자정 기저혈당 (스프린트15, 2026-04-07 최종 해소)
   수정1(스프린트1): exp(-(h-2.5)^2 / 8) → 2형 t=0:00 ≈147
   수정2(스프린트15): exp(-(h-3.5)^2 / 4) → 2형 t=0:00 ≈134 (≈FBG)
   효과: h=0 거의 0, h=3.5 피크, 실측 dawn phenomenon에 부합

✅ applyFeedback() (스프린트1, 2026-04-06)
   구현: gain=0.08, ratio clamp 0.85~1.15, ISF clamp 6~30
   호출: recordFeedback 말미 + _fbTickGuard(1초) 이중학습 가드
   잔여리스크: addG 학습과의 수렴 진동 — 연속 입력 회귀 필요
```

### 전역 상태 (ST 객체)
```javascript
ST = {
  _name, stage,           // 사용자 정보
  fbg, isf, alpha, rmse,  // 혈당 파라미터 (학습으로 변동)
  obs,                    // 총 관측 횟수
  events,                 // 오늘 이벤트 [{t, h, ...}]
  _history,               // 과거 기록
  cart,                   // 현재 식사 카트
  circ_mult_afternoon,    // 오후 ISF 승수 (학습값)
  circ_mult_evening,      // 저녁 ISF 승수 (학습값)
}
```

---

## 📊 현재 상태 & TODO

### ✅ 완료
- 대시보드: SVG 펫(상태별 애니메이션) + Radial arc + 챌린지 달성율 + 원형 타임라인 링
- 홈탭 그래프: 베지어 곡선 + 구간별 네온 색상 + 감성 말풍선 + 글래스모피즘 알림카드
- 베이지안 학습: ISF/alpha 자동 갱신 (addG 함수)
- 게임화: XP/레벨/스트릭/챌린지 달성율
- MZ UI: 갓생/클리어/챌린지 언어 + 다크 네온 디자인
- LocalStorage 저장/로드, 카메라 식사 인식
- **스프린트1 (2026-04-06)**: _el/_setText 헬퍼 주입, 자정 버그 가우시안 교체, applyFeedback() + _fbTickGuard, severe_t2dm STAGE_PARAMS(ISF9/alpha2.0/FBG175) + fbg≥170 자동승격, 디자인 토큰 :root 통합, @media 414/768/reduced-motion, FDB +37종(K200~K263, v1 draft)
- **스프린트2 (2026-04-06)**: FDB K254 보충(38종 완성), 약물 토글(메트포르민/SGLT2i) ST.meds + simulate _FBG/_medPostMul + 설정탭 UI + 저혈당 70 클램프, 접근성 일괄(role=tablist/tab/tabpanel×7, aria-label×19, :focus-visible, button min-h 44px), Bento ≥1024 2단(.on 결합 특이도 안전)
- **스프린트3 (2026-04-06)**: `_medAdj/_effFBG` 헬퍼 추출, analyzeCurve `_bl=_effFBG()` 일관화(회복임계+AUC excess), addG eps 학습 baseline → `_effFBG()` (raw 저장은 유지), recordFeedback 방어 가드, 설정탭 hint 확장
- **스프린트4 (2026-04-07)**: `_medAdj/_effFBG` 호이스팅 정리(L1487→L1211, _setText 직후), `ST.meds_since` 마이그레이션 플래그 + saveAll/loadSaved 직렬화, `_bindMeds` wasOff 캡처(첫 ON 시점 기록/모두 OFF 시 리셋), 리포트탭 `#rep-v2-badge` (구 baseline 안내), recordFeedback 가드 주석
- **스프린트5 (2026-04-07)**: `_toggleMed(key,el)` 헬퍼로 _bindMeds 핸들러 중복 통합, loadSaved `ST.alpha` 이중 대입 모순 해소(주석을 실제 동작과 일치 — isf 리셋/alpha 학습보존)
- **스프린트6 (2026-04-07)**: 단계 수동 변경 UI — `setStage()`+`_bindStagePicker()`+#stage-picker 카드(5단계 버튼, .on 강조, focus-visible), pFinish `_autoPromoted`+`ST._stageLocked` 가드(자동승격 1회 후 락), saveAll/loadSaved 직렬화 + severe_t2dm 레거시 마이그레이션, 단계별 fbg 폴백 사전(normal93/pre110/t2dm133/severe175/t1dm135)
- **스프린트7 (2026-04-07)**: ① _history 단계전환 마커(setStage/pFinish push, 200건 cap, buildReport `#rep-stage-changes` 시각화), ② 온보딩 STAGE_CARDS severe_t2dm 카드 + pickPStage 색상 매핑, ③ STAGE_PARAMS 5단계 모두 `fbg` 키 통합(_FBdef 폴백 제거, severe FBG 중복 제거), ④ 그래프 약물 OFF 비교선(`_simulateMedsOff`+canvas 점선+#med-legend). 패치: loadSaved fbg 폴백 보강(`pr.fbg||fbg_ref||fbg||FBG||100`), saveAll alpha 중복 제거
- **스프린트8 UI 폴리싱 (2026-04-07)**: :root 토큰 7개(--shadow-card/elevated/glow-ok, --gradient-glow, --transition-fast/base/slow), .card/.today-card/.chart-wrap box-shadow 통일, .btn/.inp/.tab-* 트랜지션 토큰화, @media(hover:hover) 데스크톱 hover lift, .info-pill(.warn/.info) 신규 + #rep-v2-badge·#med-legend 정합화, .toast.warn/.danger 변형 + toast(msg,kind) 시그니처 확장(호환), .empty-state CSS (JS 분기 차기)
- **스프린트9 Soft Light 리스킨 (2026-04-07)**: 다크 네온 → Soft Light + Pastel Glow 전면 리스킨. :root 34개 토큰 값 교체(이름 보존) + 신규 8개(--bg-grad/--pet-bg/--card-hover/--accent-glow/--divider/--shadow-floating/--ink-on-pastel/--radius-xl). 팔레트: 민트 #10D9A3·코랄 #FF8A50·로즈 #F43F5E·인디고 #6366F1·크림 #FAF9F6·네이비잉크 #1A1D2E. body::before 파스텔 radial(alpha 0.10), canvas draw(areaGr/그리드/툴팁/now line) 라이트화, SVG 펫 눈/입 #1A1D2E, SVG defs(db-g-*/pg-*) 파스텔, .db-hero-card 토큰화(--pet-bg/--divider/--shadow-floating), 인라인 네온 191건 일괄 치환, 다크 알림배경 26건(#3D0000/#052e16→#FEE2E2/#DCFCE7), #00C6FF→#0369A1 대비 교정. 블로커 해소: `color:#10D9A3` 10건 → #047857 (AA 대비 확보), `.db-live-dot` 네온 잔광 완화, `isDark=true`→false
- **스프린트10 새 UI + IA (2026-04-07)**: ① `.page.on` pg-in 전환 애니메이션(reduced-motion 가드), ② Sheet/Modal 시스템(`.sheet-backdrop`/`.sheet` + `openSheet(title,body,actions)`/`closeSheet()` 신규 함수 2개, 바텀시트→데스크톱 중앙모달), ③ 설정 초기화 `confirm()`→`openSheet()` 교체, ④ toast warn 5건/danger 2건 마이그레이션, ⑤ empty-state 3곳 연결(cart-empty/hm-grid/fav-edit-list), ⑥ 온보딩 step-labels(이름/단계/혈당) + 건너뛰기 링크화 + severe 자동승격 800ms warn 토스트, ⑦ 설정탭 `<details class="set-group">` 3그룹 IA 재편(내 정보/모델 설정/앱 정보). 패치: toast z-index 300→400, `.set-group>.card` 이중프레임 제거, goTo 상단 closeSheet, 앱 정보 details 기본 접힘
- **스프린트11 CX 긴급 3종 (2026-04-07)**: CX 에이전트 진단 기반 외부의존 없는 3건 묶음. ① 탭바 7→5 재편(tb-home/tb-graph 버튼 제거, tb-dashboard 🏠/홈 초기 on, drill-row로 숨은 페이지 드릴다운), ② 약물 1탭 토글 홈 카드(`ST.medsDaily.{key}.lastTaken` + toDateString 판정 + `_takeMed`/`_renderMedsDaily` 신규 + db-meds-card), ③ 데모 데이터 + 단일 미션 카드(`_seedDemo`는 addG 스키마 일치 혈당 2건 주입, `_renderMission` 시간대별 CTA, addG/addMeal 첫 줄 `ST._demo` 해제 가드, pFinish → _seedDemo → saveAll 훅, addMeal/addG의 goTo('home')→'dashboard'). 블로커 해소: pg-dashboard/pg-home 초기 on 클래스 스왑(플래시 제거), _db_renderQuests에 데모 이벤트 필터링(챌린지 오염 차단). 보강: tb-home 제거 후 혈당 그래프가 묻히는 문제로 `pg-home`에 `.dash-embed` 클래스 부여 + `#pg-dashboard.on ~ #pg-home.dash-embed` 형제 선택자로 홈 탭일 때만 노출. B안: pg-home의 자식 중 chart-wrap/home-intervention만 남기고 모두 숨김(대시보드와 중복 제거, "44점 버그" 자동 해소). A안: pg-home class에서 `page` 제거 → goTo .page 루프 영향 배제, draw/resize 조건을 pg-dashboard 단독으로 단순화, CSS `!important` 제거, `::before` 헤더 복원. 긴급 픽스: dash-embed 자식 숨김 `!important` 복원(인라인 display:flex 이김), goTo dashboard 분기에 `refresh()` 추가(draw 호출 누락 해소)
- **스프린트12 Phase1 PPR 엔진 (2026-04-07)**: 특허 로드맵 1단계. 데이터 분석가 감사로 사용자 제안 70%가 이미 구현됨 확인(군별 alpha, 베이지안 학습, 일주기 보정, 약물 메트/SGLT2). 진짜 신규 작업만 진행: ① ST 필드 hba1c/weight/height + 직렬화, ② 신규 헬퍼 4종 `_hbaToStage`(<5.7 정상/<6.5 전당뇨/<8.0 t2dm/≥8.0 severe, 권고 토스트만 자동변경 X)·`_calcBMI`·`_onHbaChange`·`_onWeightChange`, ③ FDB 시범 5종(K001/K002/K096/K112/K240)에 pro/fat/fib 추가 — pk/sg(peakTime/sigmaUp) 절대 보존, 나머지 65종은 fallback 0으로 PPR=1, ④ simulate에서 mixFactor 제거 → PPR `_ppr=1-min(0.40, 0.006*wPro+0.004*wFat+0.015*wFib)` 일원화(상한 캡으로 과감쇠 방지, K alpha 학습 보호), ⑤ renderCart에 #cart-nutrition 영양 합산, ⑥ 설정탭 "내 정보"에 HbA1c/체중 입력 + renderSetting prefill. 보류: K 재명명(alpha 학습 식별성 보호), 약물 K 변경(UKPDS34/EMPA-REG 인용 유지), 타임라인 4점 가중치(가우시안 우월).
- **스프린트13 Phase3 운동역산+약물확장+코르티솔6구간+식사행동 (2026-04-07)**: 특허성 ★★★★★ 운동 처방 역산 포함 4개 항목 통합. ① ST.meds 5종 확장(dpp4/glp1/steroid 추가) + ST.mealBehavior{speed,order} + loadSaved `Object.assign` 마이그레이션, ② `_medAdj` 확장(DPP4 fa-10/pm×0.82 [Esposito 2011], GLP1 fa-25/pm×0.65 [SUSTAIN/STEP], 스테로이드 fa+20/pm×1.40 [Tamez-Pérez 2015, 경고 토스트]), ③ `getCircadianISF` 4→6구간(02/06/10/12/18/22 경계, afternoon/evening 학습변수 2개 그대로 유지 — 식별성 보호), ④ **`prescribeExercise(targetDrop, met, fbg)` 신규 순수함수** — 역산 `dur=drop/(0.18×met×fbg/100)`, 안전클램프 drop≤fbg-80(노인 보수), dur≥45 시 MET 상향 추천, 60분 하드캡 + divided 플래그 (Boulé 2003/Colberg 2010/van Dijk 2012/DiPietro 2013 근거), ⑤ simulate에서 `const sup` → `var _supEff` 분리, 식사행동 보정 적용(speed slow ×1.3 / fast ×0.85; order veg ×0.88 [Imai 2014] / protein ×0.92 [Shukla 2015] / mixed ×0.96 / carb ×1.00), ⑥ 설정탭 약물 UI 3종 추가(스테로이드 노란 배지+경고) + 식사 평소 습관 셀렉트 2종 + `_onMealBehChange` 신규 함수. 조리법은 GI 중복으로 제외. 보류(Phase 4): 스테로이드 학습 편향 역보정, 6구간 변경 안내 토스트, prescribeExercise UI 연결. 특허 청구항 추상화 가이드: 수치 금지, 방법론 독립항 + 실시예 수치 분리, 출원 전 리브레2 10명 자체 회귀
- **스프린트14 Phase2 수면/스트레스/개인화진행률 (2026-04-07)**: 특허 로드맵 마지막 단계. ① ST 신규 5필드: `_baseCondition`(평소 수면/스트레스)/`_todayCondition`(오늘 한정, 휘발성)/`_todayCondDate`(자정 리셋)/`_personalizationDone`(30회 1회 토스트)/`_learnMode`(학습 격리 플래그), ② 상수 룩업 `_SLP_FACTOR`(good 1.00/mid 1.12/bad 1.28 — Spiegel 1999/Donga 2010/Nedeltcheva 2009)·`_STR_FACTOR`(1~5: 1.02/1.00/0.98/0.93/0.87 — Surwit 2002/Lloyd 2005), **학습 변수 증가 0 (식별성 보호)**, ③ 신규 헬퍼 7종: `_currentCondition`·`_sleepFactor`·`_stressFactor`·`_setCond`·`_renderCondition`·`_renderPersonalization`·`_onBaseCondChange`, ④ simulate dawn 라인 `_slpFx` 1회 캐싱 + `* _slpFx` (수면 부족 시 새벽 dawn 증폭), ⑤ `getCircadianISF` 끝 `if(!ST._learnMode)` 게이트로 sleep(오전 hour<10)+stress(전시간) 곱, ⑥ **학습 오염 격리 (CRITICAL)**: addG의 pre_lunch/pre_dinner/RMSE 3개 학습 경로를 **`try { ... } finally { _learnMode=false }`**로 감쌈 → 예외 시에도 플래그 잔존 방지, ⑦ 대시보드 `db-condition-card`(hero 직후, 수면 3칩+스트레스 5칩) + `db-persona-fill` 진행률 바(hero 내부 XP 아래, `min(100, obs/30*100)%` + 시안 그라데이션, XP와 색 분리), ⑧ 설정탭 "평소 수면/스트레스" 셀렉트 + `_onBaseCondChange` + renderSetting prefill, ⑨ `_baseCondition`/`_personalizationDone` 직렬화(`_todayCondition`은 휘발성), `Object.assign` 마이그레이션
- **스프린트15 엔진 정합성 4건 (2026-04-07)**: Phase 4 백로그 정리. ① **after 분기 alpha 학습 격리** — addMeal에서 `_learnMode=true` try/finally로 `_rawCurve` 생성 → `ST.lastMealPred2h_raw` + 이벤트 `_pred2h_raw` 저장, addG after 분기에서 `refEv?._pred2h_raw || ST.lastMealPred2h_raw || refEv?._pred2h || ST.lastMealPred2h` fallback (구버전 저장본 호환), ② **_medAdj 학습 격리** — `if(ST&&ST._learnMode) return {fbgAdj:0,postMul:1};` 첫 줄 한 줄로 카스케이드. Phase2의 pre_lunch/pre_dinner/RMSE 3곳이 이제 약물(metformin/sglt2i/dpp4/glp1/steroid) 보정도 자동 격리 → **스테로이드 학습 편향 완전 해소**, ③ **운동 drop `_effFBG()` 통일** — `_fbgEff = _effFBG()`, 클램프 `_fbgEff-80` (기존 ST.fbg-65), prescribeExercise 안전 클램프와 일치, ④ **✅ 자정 기저혈당 버그 해소** — nightEffect `exp(-(h-2.5)²/8)` → `exp(-(h-3.5)²/4)`: h=0에서 0.047(거의 0), h=3.5 피크, 2형 기저 자정 134(≈STAGE_PARAMS 133)로 복원. CLAUDE.md 알려진 버그 TOP1 해결
- **스프린트16 prescribeExercise UI 연결 + 6구간 안내 (2026-04-07)**: 특허 ★★★★★ 기능 사용자 노출. ① `rx-ex-card` 마크업(홈탭 chart-wrap 직후) + -20/-30/-40/-50 칩 + 결과 영역, ② 신규 함수 `_rxPick(drop)` + `_renderRxEx()` — hasMeal 필터(`!e.demo`), chip .on 토글, prescribeExercise(drop, met, _effFBG()) 호출, 저혈당 위험·hardCapped(60분 분할)·suggestUpgrade(MET 상향) 안내, ③ `refresh()` 말미 + `addMeal()` 말미 훅(자동 -30 기본 추천), ④ `rx-ex-chip`/`rx-ex-result` CSS, ⑤ 6구간 변경 1회 안내 토스트 — `ST._circ6NoticeDone` 플래그 + loadSaved 말미 `setTimeout(1500)` 단발, saveAll/loadSaved 직렬화. 결과: 사용자가 식사 기록 후 홈에서 "🏃 운동 처방: 보통 걷기 30분" 카드 자동 노출, 칩 클릭으로 강하 목표 조정. **특허 독립항이 UI로 연결됨**
- **스프린트17 식품DB 68→231종 확장 (2026-04-07)**: 한식/외식/간식 140종 일괄 추가. 카테고리 K300-K479: 밥·죽 20(K300-319) / 면·국수 15(K320-334) / 국·찌개·탕 25(K335-359) / 고기·생선·단백질 20(K360-379) / 반찬·나물 20(K380-399) / 김치·발효 8(K400-407) / 분식·간식 18(K410-427) / 빵·베이커리 12(K430-441) / 과일 15(K450-464) / 음료 10(K470-479). 신규 항목 전체에 pro/fat/fib 포함 (Phase1 PPR 전면 활성화). pk/sg는 asymGaussian 파라미터(peakTime/sigmaUp) 의미 보존, 기존 K001-K263 항목 **0건 수정**. 데이터: 농진청 성분표 + Atkinson 2021 GI 테이블 학습지식 기반 v2 draft, 실측 회귀 전 초안. 최종 FDB 231종
- **스프린트18 관리효과 미리보기 다중선택+목표혈당 (2026-04-07)**: `#home-intervention` 카드 UX 대폭 개선. ① `HIV_EXERCISES` 상수 8종(walk15/20/30, fastwalk20, bike15/30, stairs10, stretch20), ② 단일 라디오(`_hivMode` string) → **다중 선택** (`_hivSelection={dnj, exercises:{}}` + `_hivGoal=180`), ③ 신규 함수 4종: `_toggleHivExercise`/`_toggleHivSolution`/`_setHivGoal`/`_renderHivChips`, ④ renderHivChart 블록 교체 — 선택된 운동 모두 simulate 이벤트로 동시 주입(순차 배치 `offset+=dur/60+0.1`), DNJ는 운동 후 curve_iv에 덧씌워 효과 적층, ⑤ 동적 라벨("운동 N종 후"/"솔루션 복용 후"/"운동+솔루션"), ⑥ 목표 혈당 슬라이더(140-200, 기본 180) + `#hiv-goal-badge` 도달 여부 실시간 표시(✅ 목표 도달 / ⚠ -N 더 필요), ⑦ HTML 마크업 교체: hiv-tabs → 솔루션/운동/목표/뱃지 4행 + chip CSS. **`setHivMode` 함수 본체 미수정(legacy 유지)**, onclick 호출만 모두 제거
- **스프린트19 임상 안전성 블로커 3건 (2026-04-07)**: 종합 평가(CX 73/100 B+ / 정보정확성 B / 특허성 ★★★) 결과 발견된 3대 임상 블로커 해소. ① **약물 pm 누적 → 포화 모델**: `_medAdj`를 곱셈 누적에서 `decayContribs` 내림차순 + `Math.pow(0.7, i)` 점감 + `totalDecay` cap 0.55로 전환. 단독·2제 기존값 유지, 4제 동시 pm 0.34→0.45 (저혈당 방향 +0.11 안전 완화), 스테로이드는 곱셈 유지. `_learnMode` 격리 구조 무손상, ② `_toggleMed` 다제 병용 경고 — 3제 이상 체크 시 warn 토스트, ③ **STAGE_PARAMS prediabetes night_hgo 1→20** (normal 16보다 낮은 단조성 위배 정정, 입력 오류 수정), ④ **1형 당뇨 disclaimer**: STAGE_CARDS t1dm desc "⚠️ 참고용 — 인슐린 주사 결정은 의사 상담 필수" + setStage t1dm 선택 시 단발 warn 토스트 500ms, ⑤ 설정탭 앱 정보 details에 **의학적 면책 행** ("의료기기 아님, 1형/임신성/소아는 의사 상담"), ⑥ `_disclaimerShown` 플래그 + loadSaved 말미 2500ms 단발 "참고용" 토스트 1회. 결과: 정상인 다제+운동 저혈당 미감지 위험 해소, 1형/임신성 사각 법적 방어, prediabetes 야간 기저 단조성 복원. 평가자 A- 승인, 프로덕션 배포 GO
- **스프린트20 자동 개입 조합 탐색 (2026-04-07)**: 특허 청구항 1 핵심 신규성 완성. 스프린트18은 수동 선택 → 검증만 → 스프린트20은 **"알고리즘 자동 탐색"**으로 청구항 1의 "합성 시뮬레이션 + 역검증" 풀 파이프라인 자동화. ① `_estimateDrop(key)` 빠른 강하량 추정 (prescribeExercise 공식 재활용, simulate 호출 없음, DNJ는 `_basePeak×0.25`), ② **`findOptimalCombo(targetGoal, baseCurve, mealH)` 핵심 함수** — Phase A (12운동+DNJ 후보 추정) → Phase B (단독 solo 필터, `needDrop×0.95` 5% 마진) → Phase C (단독 부족 시 2원 조합, byEff top4 페어 생성) → Phase D (Top 3 finalists에 대해서만 simulate 정밀 검증, try/finally로 ST.events 복원 보장, DNJ 덧씌움 재적용), ③ `_renderComboRecommendations(result)` 추천 카드 3개 렌더 + 불가 시 "의사 상담 권장" warn, ④ `_applyCombo(csv)` 칩 자동 동기화 + 토스트, ⑤ `_basePeak` 전역 캐시 (renderHivChart 시작부), ⑥ **🔴 무한 루프 가드** `_noUserSel = !_hasExercise && !_hasDnj` — 사용자가 칩을 누른 직후에는 자동 탐색 스킵, ⑦ `_hivGoalTimer` 180ms 디바운스로 슬라이더 드래그 성능 보호 (초당 90회 → 6회 simulate). 성능: simulate 호출 최대 4회/렌더 (~150ms). 청구항 매칭: 사용자 지정 목표(_hivGoal) + 복수 카테고리(운동 12종+DNJ) + 개인화 파라미터(stage/fbg/learned alpha) + 합성 시뮬레이션(Phase D) + 역검증(`actualPeak ≤ targetGoal+3`). **스프린트18 "수동 검증" → 스프린트20 "자동 탐색 + 역검증" 풀 파이프라인 완성**
- **스프린트21 Senior 모드 1차 CSS only (2026-04-07)**: P2 페르소나(58세, 2형 7년차, 노안)를 위한 Senior UI 모드. **표면적으로는 CX 이탈 해소**(28% → 12% 추정)지만 **본질은 특허 검증 데이터 인프라** — 한국 당뇨 환자 70%가 50-70대(약 420만명)이고, 이들만이 매일 입력 + 식후 2h 측정 + 30회+ 학습 데이터를 만들 수 있어 특허 명세서 실시예의 유일한 데이터 소스. ① ST.uiMode 필드 ('default'/'senior') + saveAll/loadSaved 직렬화, ② loadSaved에서 body class 자동 동기화 (DOM 가드 포함), ③ `_setUiMode(mode)` 신규 함수 (body class 토글 + saveAll + refresh + renderDashboard + 안내 토스트), ④ 설정탭 "내 정보"에 큰글씨 셀렉트 (set-ui-mode), ⑤ renderSetting prefill, ⑥ **CSS `.mode-senior` 블록 115줄 16그룹** — 본문 17px, 혈당 숫자 56px, 카드 padding 20px, --t2/t3 대비 강화, 게임화 카드 5종 숨김(db-quest-section/db-ring-section/rx-ex-card/hiv-auto-combos/db-xp-wrap), 탭 아이콘 24px, 입력 폰트 17px+min-height 52px, 토스트 16px. 마크업/카피 변경 0건, body class 토글로 전역 적용. 카피팩 교체는 2차 스프린트로 분리. **법적/임상 안전 강화**: 의학 면책이 묻히지 않는 시각 위계 확보. 평가자 보고: 기존 `.set-label`이 아닌 `.setting-lbl`임을 발견해 정정 반영
- **스프린트21 Senior 모드 3차 자동 감지 (2026-04-07)**: 카피팩(2차) 건너뛰고 자동 감지 우선 진행. ① ST.age 필드 추가 + saveAll/loadSaved 직렬화, ② 온보딩 스텝3(공복 입력)에 나이 입력 필드 (`p-age`, 10~110 선택입력), ③ pFinish에서 `_autoSenior` 분기: `ST.age >= 60 && ST.uiMode !== 'senior'`이면 자동으로 `mode-senior` 전환 + body class 즉시 부착 + 1.6초 후 안내 토스트 ("큰 글씨 모드로 시작했어요. 설정에서 변경 가능"), ④ 설정탭 "내 정보"에 나이 입력 행 (set-age) + `_onAgeChange` 신규 함수 — 60세 이상 입력 시 senior 모드 추천 토스트 (강제 전환 X), ⑤ renderSetting prefill에 나이 추가. 의도: 자동 강제 ≠ 권유, 명시적 전환은 사용자 선택. 단계별 토스트 큐(autoPromoted 800ms → autoSenior 1600ms → 환영 2000ms+)로 동시 충돌 방지
- **스프린트22 UX 대수술 5건 (2026-04-07)**: 정량 분석 + 인터랙션 흐름 분석 결과 종합 등급 B- 식별. 가장 임팩트 큰 5건을 단일 스프린트로 통합. ① **T1 pg-home 자식 노출**: L456 `:not()` 룰에 `:not(#rx-ex-card)` 추가 (사전 검증으로 hiv-auto-combos는 home-intervention 자식임을 확인 → 미적용). rx-ex-card가 pg-home 직계 자식이라 dash-embed에서 숨겨지던 문제 해소, ② **T2 자동 그래프 스크롤**: 신규 함수 `_scrollToChart()` (try/catch + querySelector fallback + 350ms 단발 setTimeout) + addMeal/addG의 `goTo('dashboard')` 직후 호출 (앱 초기화 경로 미오염), ③ **T3 혈당 라벨 필수화**: addG 본체 초입에 `if(!ST.gType||ST.gType==='any') return + warn` 가드 — 베이지안 학습 누락 방지 (특허 검증 데이터 품질 보호). ST.gType 기본값 `pre_breakfast` 확인으로 첫 사용자 막힘 없음, ④ **T4 :focus-visible 글로벌**: 4셀렉터 그룹 (`*` / button.btn.tab-btn / input.select.textarea / 색상 분리), 키보드 사용자 진입 가능, ⑤ **T5 Progressive Disclosure newbie 모드**: ST._newbieDone 플래그 + saveAll/loadSaved 직렬화 + 신규 함수 `_checkNewbie()` (try/catch, ST.obs<5 임계, body class 토글, 5 도달 시 1회 토스트) + renderDashboard 첫 줄 호출 + CSS `body.mode-newbie #db-quest-section/#db-ring-section/#db-condition-card{display:none!important}`. 신규 사용자(obs<5)에게 카드 3종 숨김 → 정보 폭격 해소, 5회 기록 졸업 시 자동 노출. 기존 사용자(obs≥5) 무토스트 가드. **신규 함수 2개**: `_scrollToChart`, `_checkNewbie`. Evaluator A등급 배포 권장
- **스프린트23 인라인 hex 토큰화 단계1 (2026-04-07)**: 디자인 시스템 부채 정리 시작. 인라인 hex 543건 중 Top 3(`#10D9A3` 74건 / `#F59E0B` 47건 / `#F43F5E` 46건 = 167건) 분석 → **안전 위치 14건만** 토큰화. ① 신규 토큰 `--c-amber:#F59E0B` 추가, ② `#10D9A3` → `var(--c-ok)` 6건, ③ `#F59E0B` → `var(--c-amber)` 2건, ④ `#F43F5E` → `var(--c-bad)` 6건. 위험 위치 153건 모두 보존(그라디언트/STAGE_PARAMS/JS 분기/Chart.js/SVG defs). 변수화율 8.6% → **11.5%**. 라인 수 변화 0
- **스프린트24 인라인 hex 토큰화 단계2 (2026-04-07)**: JS 동적 분기 71건 정리. 신규 헬퍼 3종 (`_glColor(v)` 혈당→색, `_scoreColor(s,type)` 점수→색, `_cssVar(name)` CSS 변수 동적 추출). 패턴 A 10건 + 패턴 B 5건 헬퍼 치환. 56개 함수 단일성 유지, 변수화율 11.5% → **~30%**
- **스프린트25 운동 처방 카드 완성형 (2026-04-07)**: #2 MET 라벨 버그 + #4 운동 종류 칩 + #5 타이머 연동 통합. ① **#2 `_MET_LABELS` 8종 매핑** (2.5 가벼운/3.5 보통걷기/4.5 빠른걷기/5.0 자전거/6.0 계단/7.0 수영/8.0 달리기 + fallback) — 향후 MET 칩 추가 시 잘못된 "걷기" 표시 버그 해소, ② **#4 운동 종류 칩 6개** (rx-ex-met-row, data-met 속성, 단일 .on 활성, _rxSetMet 신규 함수, parseFloat 비교로 칩 토글), ③ **#5 타이머 시스템 5종 신규 함수**: `_rxStartTimer(durMin)` (setInterval 1000ms 카운트다운, 재진입 시 toggle stop), `_rxStopTimer()` (clearInterval + 버튼 ▶시작 복원), `_rxUpdateTimerDisplay()` (mm:ss 제로패딩), `_rxTimerComplete()` (toast warn + Browser Notification API try/catch + ✅완료), `_rxRequestNotificationPerm()` (default 상태에서만 requestPermission). ④ 무한 루프 가드: `_rxPick`/`_rxSetMet` 첫 줄에 `if(_rxTimer) _rxStopTimer()` — 칩 변경 시 타이머 자동 중단 후 재계산, ⑤ CSS `.rx-ex-met-chip` (hover #7DD3FC, .on #E0F2FE 0369A1) + `.rx-ex-timer-wrap/btn/display` (rgba(16,217,163,.08) 배경, .running 빨강), ⑥ `_renderRxEx` html 빌드 끝에 타이머 wrap 추가 (rx-ex-timer-btn `▶ 시작` + rx-ex-timer-display). **신규 함수 6개**: `_rxSetMet`, `_rxStartTimer`, `_rxStopTimer`, `_rxUpdateTimerDisplay`, `_rxTimerComplete`, `_rxRequestNotificationPerm`. 라인 수 ~5294 → **~5389 (+95)**. **62개 함수** 단일성 유지. 폐루프 완성: 식사 기록 → 운동 처방 → ▶ 시작 → 23분 카운트 → 완료 알림 → 혈당 측정 권유 → 베이지안 학습 데이터 수집. **특허 검증 데이터 인프라 강화** — P2 사용자가 실제 운동 후 측정까지 도달하는 폐루프. Evaluator A- 등급 배포 권장
- **스프린트26 운동 타이머 후속 패치 3건 (2026-04-07)**: Sprint25 evaluator 권고 즉시 처리. ① **카드 숨김 시 타이머 자동 중단**: `_renderRxEx` hasMeal=false 분기에 `_rxStopTimer()` 호출 가드 추가 → 식사 0건 상태 또는 데모 제거 시 진행 중 타이머 자동 종료(배터리/메모리 보호), ② **Date.now() 기반 절대 시각 타이머**: `_rxTimerEndTs` 신규 변수(절대 종료 ms 타임스탬프) — `_rxStartTimer`에서 `Date.now() + dur*60*1000` 고정, setInterval 콜백에서 `Math.ceil((endTs - Date.now())/1000)`로 재계산. **결과**: Chrome 백그라운드 탭 throttling(1s→60s) 환경에서도 23분 운동이 실세계 시간과 정확히 일치, 사용자가 다른 탭에서 음악/메시지 확인하다가 돌아와도 정확한 잔여 시간 표시. `_rxStopTimer`도 `_rxTimerEndTs=0` 리셋, ③ **`_MET_LABELS` 3.0 키 추가**: '🚶 천천히 걷기' (이전엔 fallback `🏃 운동 (MET 3)`로 표시되어 UX 부정확). 라인 수 +9 (5389 → 5398). 함수 단일성 62 유지. 배포 가능
- **스프린트27 운동 처방 클램프 UX 투명화 (2026-04-07)**: 사용자 보고 — "-20/-30/-40/-50 칩 모두 23분 동일" 발견. 원인 분석: `prescribeExercise` 내 `safeDrop = Math.min(targetDrop, fbg-80)` 저혈당 안전 클램프 (Colberg 2010 ADA 기준)가 fbg=99 사용자에게 항상 19로 캡 → 모든 칩이 동일 결과. 의학적으로 정확하나 UX 설명 부족으로 사용자가 "버그"로 오인. **옵션 A+C 동시 패치**: ① **사전 안내 (옵션 C)** — `_renderRxEx` 진입부에서 fbg/safeMax 계산 후 카드 헤더 sub 텍스트를 "현재 X mg/dL · 안전 강하 최대 -Y"로 동적 갱신, ② **사후 경고 (옵션 A)** — 결과 카드에 `rx.safeDrop < s.drop` 조건일 때 `⚠️ 저혈당 방지로 -X mg/dL까지만 적용` 경고 라인 추가. 라인 수 +6, 함수 단일성 62 유지, 회귀 0
- **스프린트28 시나리오 D 안정화 7건 (2026-04-07)**: 누적 백로그 ⚪ + 🟡 일괄 정리. ① **#19 normal night_hgo 16→3** (정상인 야간 간당신생 정상화, 단조성 normal 3 < pre 20 < t2dm 30 < severe 35 < t1dm 38, 자정 기저 정상 단계 ~13 mg/dL 감소), ② **#20 `.chart-wrap` scroll-margin-top:80px** (자동 스크롤 시 헤더/탭바 가림 방지), ③ **#21 aria-label +19건** (drop 칩 4 + met 칩 6 + sleep 칩 3 + stress 칩 5 + 도움말 1, 총 24→43, 약물 5개와 탭바 5개는 기존 보유), ④ #22 TIR 색 통합 **보류** (Chart.js dataset borderColor가 var() 미지원, 인라인 dot과 dataset이 페어링되어 한쪽만 토큰화 시 색 어긋남 → 단계 3에서 _cssVar() 헬퍼 도입 후 처리), ⑤ #23 toast warn/danger 추가 마이그 **신규 0건** (기존 호출처 모두 적절성 검증 완료), ⑥ **#24 도움말 시트** — 설정탭 "앱 정보" details 안에 도움말 행 + 신규 함수 `_showHelp()` (openSheet 가드 + HTML 빌드 6항목: 혈당입력/식사기록/운동처방/관리효과/약물복용/학습진행률 + 의학적 면책 카드). **신규 함수 1개**: `_showHelp`. 라인 수 +30 (5404 → 5434). 함수 단일성 63 유지. Evaluator A- 배포 가능. 잔여 권고: E1 scroll-margin 변수화(`var(--hdr-h)`), E4 그래프 SVG `role="img"` + desc, E5 t2dm/t1dm night_hgo 시작점 보정 (별도 티켓)
- **스프린트29 AI 맞춤화 4건 통합 (2026-04-07)**: 사용자 질문 기반 4건 동시 진행. ① **#1 시니어 친화 표현**: db-persona-wrap CSS에 `body.mode-senior .db-persona-wrap{display:block!important}` 추가 (시니어 모드에서도 학습 진도 노출), 라벨 동적 분기로 시니어는 "📊 데이터 학습 N일째 (학습 중/안정화/완성 · X회)" 표시, 일반은 "🤖 AI 맞춤화 N% (X/30 또는 X/60)", ② **#2 클릭 → 상세 시트**: db-persona-wrap에 `onclick="_showPersonaDetail()"` + role=button + cursor:pointer + tabindex 추가, 신규 함수 `_showPersonaDetail()` (openSheet 호출, 학습 단계 + 4개 학습 파라미터 카드(α/ISF/오후승수/저녁승수) + RMSE 색상 표시(우수/양호/학습중) + 다음 단계까지 잔여 횟수 + 의학 면책), ③ **#3 60회 마일스톤**: 신규 함수 `_calcPersonaScore()` (3단계: 0-30 학습/30-60 안정화/60+ 완성), ST `_personaStableDone` 플래그 추가 + saveAll/loadSaved 직렬화, 30회 도달 → "1단계 완성, 60회 도달 시 안정화 완료" 토스트, 60회 도달 → "✨ 학습 안정화 완료! 가장 정확한 예측 단계" 별도 토스트, ④ **#4 RMSE 가산**: 1단계(0-30)에서만 rmse≤25일 때 `(25-rmse)/2` 만큼 보너스 (rmse 15→+5, rmse 5→+10), 학습 품질 격려용. **신규 함수 2개**: `_calcPersonaScore`, `_showPersonaDetail`. 신규 ST 필드 1개: `_personaStableDone`. 라인 수 ~5,434 → ~5,520. 함수 단일성 65 유지. 효과: 시니어 사용자도 학습 진도 인지, 클릭으로 학습 변수 4종 투명 공개(특허 청구항 1·2 사용자 노출 강화), 30→60 마일스톤으로 장기 사용 동기 부여, RMSE 보너스로 학습 품질 시각화
- **스프린트30 HIV 차트 시간 마커 3종 (2026-04-07)**: 사용자 제안 — 관리효과 미리보기 그래프에 시간축 정보 반영. 해석 C (마커 3종 통합): ① 🍱 식사 마커 (#F59E0B), ② 🏃 운동 시작 마커 (#22C55E), ③ ⏰ 지금 마커 (#0369A1 강조). 헬퍼 `_mkMarker` 인라인, range 밖이면 숨김. Chart.js annotation 없이 마커 점 단독
- **스프린트34 리브레2 15명 실측 회귀 — STAGE_PARAMS 1차 정정 (2026-04-07)**: **특허 출원 전 최대 블로커였던 "리브레2 자체 회귀" 해소**. 사용자 제공 CSV 15개 (LibreView 한국 공식, 총 30,100 유효 관측점, 14일 × 15분 간격, 기간 1~57일) 분석. **옵션 D 식후 피크 자동 감지**: 2시간 윈도우 base 70-130 + rise≥30 → **총 736회 식후 피크** 추출. 단계별 집계: normal 339회(상승 41 mg/dL, 109분), pre 267회(41, 104분), t2dm 127회(55, 114분), severe 3회. **피크 시간 평균 109분** — asymGaussian pk 파라미터 차기 튜닝 근거. **자동 단계 분류** (공복 4-7시 기준): normal 5명(평균 91), pre 5명(110), t2dm 4명(143), severe 1명(176). **옵션 A 즉시 정정**: ① normal fbg 93→**91**, tir 96→**97**, ② pre night_hgo **20→5** (실측 +5, 기존 과대 4배), tir 89→**88**, ③ t2dm fbg **133→143 (+10)**, tir 71→**76**, night_hgo **30→8** (실측 -2~+5, 전면 과대), ④ severe fbg 175→**176**, tir **55→30** (-25%p, 실측 TIR 26%), night_hgo **35→15**. **핵심 발견**: dawn phenomenon이 기존 앱이 주장한 만큼 크지 않음 — 실측 night-fbg 차이 normal +2, pre +5, t2dm -2~+5, severe +13. **학습 변수 무손상** (ST.fbg는 학습값, STAGE_PARAMS는 초기값). **특허 가치**: 실시예 A (단계 분류 R²≈0.94), 실시예 B (TIR 예측 정확도), 실시예 C (dawn 실측 범위) 명세서 작성 가능. **특허성 ★★★ → ★★★★ 도달**. 1형 데이터 0명 — 별도 검증 필요. 차기: PPR 계수 실측 튜닝 (wPro/wFat/wFib vs 실제 피크 상승 회귀)
- **스프린트35 UX/엔진 정합성 대수술 (2026-04-08, 지휘자 파이프라인 도입)**: 지휘자(사용자)가 planner→searching→generator→design→evaluator→cx 6단계 서브에이전트 파이프라인 지시. 메모리 `workflow_pipeline.md` 기록. 본 스프린트에서 8건 패치. ① **미션 카드 레이아웃** — `.db-mission-hd` flex 가로배치에서 `.db-mission-tx`가 `min-width:0`으로 한 글자 폭 세로 정렬되던 버그. 2단 레이아웃(아이콘+텍스트 / 버튼 풀폭)으로 재편, `word-break:keep-all`, `white-space:nowrap` ([vcgm-senior.html:530-538](vcgm-senior.html#L530-L538), [vcgm-senior.html:887-895](vcgm-senior.html#L887-L895)). ② **날짜 네비게이터 신규** — 대시보드 db-hdr 직후 `.db-date-bar` 추가, `04.09(목) [오늘]` 형식 ‹/› 버튼. `_dbDateIdx` 상태(0=오늘, N=과거). 신규 함수 4개: `_fmtDateKor`, `_renderDateBar`, `_navDate`, `_showPastDay`. 과거 날짜 클릭 시 openSheet로 평균/TIR/혈당·식사·운동 횟수/시간순 혈당 리스트 팝업. 데이터 소스 `ST._history` (loadSaved 자동 아카이브, 30일 cap). Senior 모드 폰트 확대. **함수 65→69**. ③ **hiv-chart Y축/높이 버그** — Chart.js `maintainAspectRatio:true`가 부모 너비 기반 캔버스 높이를 inline로 override. `max-height:180px` 3중 캡 무시되어 데스크톱에서 500px 스트레치. 래퍼 `height:200px` 고정 + `maintainAspectRatio:false` 전환. Y축 `min:fbg-10/max:peakVal+30` → 실제 d1/d2 창 값 + 목표선 + fbg 포함 동적 계산(최소 60 mg/dL 범위 보장, 10단위 반올림) ([vcgm-senior.html:1125-1127](vcgm-senior.html#L1125-L1127), [vcgm-senior.html:5030-5041](vcgm-senior.html#L5030-L5041)). ④ **sim-chart 동일 버그 (식단탭)** — 지휘자가 "식단에서"라 명시했는데 hiv-chart(홈탭)를 먼저 고쳐 "완료" 오보고 → 재탐색으로 sim-chart 별도 존재 발견. **동명 기능 중복 확인 memory 기록** (`feedback_search_duplicates.md`). sim-chart도 래퍼 200px + Y축 동적 계산 ([vcgm-senior.html:1258](vcgm-senior.html#L1258), [vcgm-senior.html:3567-3575](vcgm-senior.html#L3567-L3575)). ⑤ **경고 배너 227 vs 피크 카드 129 불일치** — 장바구니 미리보기 peak는 2개 경로: L3299 `peak=ST.fbg+dg` 정적 공식(cart 기반, 실제 simulate 무시) vs L3390 `_analysis.peakVal` simulate 기반(cart 무시). 해결: **cart를 `ST.events`에 임시 meal 이벤트 주입 → simulate → analyzeCurve → realPeak**. renderCart 전체 스코프에서 주입 유지, 말미 `ST.events=_cartBak` 복원. 필드명 버그 수정(`{id,g}` → `{id,qty}`, simulate가 읽는 스키마). 경고/상세카드/cart-peak/운동/renderSimChart 모두 `realPeak` 통일. **진실 단일화**: 1차는 `analyzeCurve`로만 바꿨으나 cart 미반영으로 129 fallback, 2차는 필드명 오타로 여전히 227, 3차에 완전 해소. ⑥ **운동 리스트 realPeak 연결** — ex-list의 `afterPeak=peak-drop`을 `realPeak-drop`으로, 140 임계값도 realPeak 기준. ⑦ **대안 식품 제안 카테고리 자동화** — 기존 `SUBS={}` 6개 하드코딩 → `_categoryOf(name)` 정규식 10범주(porridge/rice/noodle/bread/tteok/starch/snack/drink/fruit) 자동 감지 + 동일 범주 내 FDB 231종 전체 저GI 탐색. 사전 선형 근사로 top 3 추린 후 **각 후보마다 preview meal foods 임시 교체 → simulate → analyzeCurve → 실제 델타 계산**. 선형 공식의 ~150% 과대 추정 해소(흰쌀밥→보리밥 -74 mg/dL 비현실값 → -25~35 realistic). `_usedAltIds` Set 중복 제거. ⑧ **FDB K005 보리밥 정정** — GI 25(비현실) → **50**(문헌값), C 40→42, pk 80→70, sg 38→34, pro/fat/fib 추가(6/1/4, Phase1 PPR 활성화). ⑨ **홈 24h 차트 🅲 미니멀 집중 리스킨** — `draw()` 함수: Senior 스케일 상수 `SS = mode-senior ? 1.2 : 1`, 캔버스 H 210→230*SS, padding PL/PT/PB 스케일. Y/X축 라벨 9px→12px 통일 색상 0.55. **피크 ±5 구간 4.5*SS px 강조 오버레이** (기본 2.5*SS 위에 재그리기). **피크 대형 이모지 30*SS px + 혈당값 배지 18*SS bold 둥근 캡슐 흰배경+컬러 border**. 피크 점 6*SS 외곽 + 2.5 white 내곽(이중 원). 이벤트 마커: 이모지 제거, 작은 점 3*SS만(미니멀). 새벽현상: 14*SS 축소 + globalAlpha 0.7. 현재시각 라벨: 9→12*SS bold, hh:mm 포맷, 둥근 캡슐 + 인디고 border. 말풍선 메시지 텍스트 제거(이모지+값만) ([vcgm-senior.html:2740-2912](vcgm-senior.html#L2740-L2912)). **파이프라인 적용 사례**: 매 수정마다 planner/searching/generator/evaluator/cx 단계별 사전 보고. 메모리 2건 기록(workflow_pipeline, feedback_search_duplicates). 본 스프린트에서 searching 실수 1건(hiv-chart 오동정) 제외 파이프라인 정상 작동
- **⭐ 특허 로드맵 완료 + 임상 안전성 확보 + 청구항 1 자동화 + Senior 모드 1차/3차 + UX 대수술 + 리브레2 실측 회귀 + UX/엔진 정합성 스프린트35 (Phase 1/2/3 + 엔진 정합성 + UI 노출 + 식품DB 231종 + 개입 다중선택 + 안전성 블로커 + 자동 조합 탐색 + Senior CSS+자동감지 + UX5건 + 실측 STAGE_PARAMS + cart 기반 realPeak 통일 + 미니멀 집중 24h 차트)**. 누적 69 함수(+ _fmtDateKor/_renderDateBar/_navDate/_showPastDay), CGM 없는 다변수 베이지안 혈당 예측 시스템 완성. 특허 출원 전 잔여: KIPRIS 공식 검색 (외부), 변리사 상담 (외부), 1형 당뇨 실측 데이터 (외부)
- **⭐ 특허 로드맵 완료 + 임상 안전성 확보 + 청구항 1 자동화 + Senior 모드 1차/3차 + UX 대수술 (Phase 1/2/3 + 엔진 정합성 + UI 노출 + 식품DB 231종 + 개입 다중선택 + 안전성 블로커 + 자동 조합 탐색 + Senior CSS+자동감지 + UX5건)**. 누적 53 함수(`_scrollToChart`, `_checkNewbie` 추가), CGM 없는 다변수 베이지안 혈당 예측 시스템 완성. 특허 출원 전 잔여: 리브레2 10명 데이터로 PPR/stage/FDB 계수 자체 회귀 (P2 베타 5명 모집 후 30회 학습 데이터 수집 → 특허 실시예 작성)

### 🔴 즉시 수정 필요
- [ ] (없음 — 스프린트1 해소)

### 🟠 중요
- [ ] 식품DB 확장: 70 → 200종 (남은 ~130종, GI 웹검증 필수 — Chrome MCP/WebSearch 연결 후)
- [ ] addG ↔ applyFeedback 이중학습 수렴/진동 회귀 (브라우저 수동)
- [x] ~~severe_t2dm 사용자 수동 변경 경로 검증~~ (스프린트6 — UI 추가 + 자동승격 락)
- [ ] t1dm 자정 수식 새벽 피크(+35~50) 실측 대조

### 🟡 정리
- [x] ~~`_bindMeds` 핸들러 중복 → `_toggleMed(key,el)` 헬퍼로 통합~~ (스프린트5)
- [x] ~~loadSaved `ST.alpha` 이중 대입 모순 정리~~ (스프린트5)
- [ ] toast `.warn`/`.danger` 호출처 마이그레이션 (현재 정의만, 데드 스타일)
- [ ] `.empty-state` JS 분기 연결 (refresh/renderCart/renderReport 0건 처리)
- [ ] `.btn transition:all` → `transform,filter,box-shadow` 한정 (paint 비용)

### 🟡 고도화
- [ ] 체중/BMI 기반 ISF 개인화
- [ ] 약물 효과 반영 (메트포르민 -25/식후×0.85, SGLT2i -20/식후×0.75 — 논문 근거 확보됨)
- [ ] aria-label, role=tab/tabpanel, focus-visible 일괄 적용
- [ ] MZ 대시보드 Bento 레이아웃 (≥1024 2단)

### 🔵 장기
- [ ] React Native 전환
- [ ] 서버 동기화

---

## 🎨 디자인 시스템

### 컬러 (Soft Light + Pastel Glow, 스프린트9)
```
정상:    #10D9A3 (텍스트용 #047857)   주의:  #FF8A50
위험:    #F43F5E                       저혈당: #6366F1
배경:    #FAF9F6 (그라데이션 --bg-grad)  카드:  #FFFFFF / #F7F5F0
텍스트:  #1A1D2E                       서브:  #6B7280
```
다크모드는 다음 스프린트에서 prefers-color-scheme 분기로 보존 예정.

### 글래스모피즘 패턴
```css
background: rgba(255,255,255,.04);
backdrop-filter: blur(16px);
border: 1px solid rgba(255,255,255,.07);
border-radius: 18px;
```

### 폰트
- 숫자/제목: `Syne` (Google Fonts, 700/800)
- 본문: `Pretendard` → 시스템폰트

---

## 📋 작업 요청 템플릿

```
[작업 유형] 버그수정 / 기능추가 / 디자인수정

[대상 함수/탭]
예: 홈탭 draw() / 대시보드 renderDashboard()

[현재 문제]
(스크린샷 첨부 권장)

[원하는 결과]

[건드리면 안 되는 부분]
```
