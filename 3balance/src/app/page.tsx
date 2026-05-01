'use client';
import { useEffect } from 'react';

const CSS = `/* ===== CSS Custom Properties ===== */
:root {
  --color-primary: #2e8b37;
  --color-primary-dark: #1b5e30;
  --color-primary-light: #e8f5e9;
  --color-brain: #5B6ABF;
  --color-brain-light: #E8EAF6;
  --color-emotion: #E8637A;
  --color-emotion-light: #FCE4EC;
  --color-habit: #3BA676;
  --color-habit-light: #E0F2F1;
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F8FAF9;
  --color-text-primary: #2D3A2E;
  --color-text-secondary: #6A7A6C;
  --color-text-tertiary: #7A8A7C;
  --color-border: #E2E8E3;
  --color-danger: #E53935;
  --color-warning: #F9A825;
  --color-success: #43A047;
  --color-card-shadow: rgba(45,58,46,0.08);
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-top: env(safe-area-inset-top, 0px);
  --tab-height: 64px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-primary: #1A1E1A;
    --color-bg-secondary: #232823;
    --color-text-primary: #E8F0E8;
    --color-text-secondary: #A0B0A2;
    --color-text-tertiary: #7A8A7C;
    --color-border: #3A453B;
    --color-card-shadow: rgba(0,0,0,0.3);
    --color-primary-light: #1b3d20;
  }
  .splash { background: linear-gradient(135deg, #0d3318 0%, #1b5e30 40%, #2a6b48 100%); }
  .btn--no { background: var(--color-bg-secondary); }
  .sesoom-card { background: linear-gradient(135deg, #1e2030 0%, #2a1e28 50%, #1e2a22 100%); }
  .breathing { background: linear-gradient(135deg, #2a1e28, #251e30, #1e2030); }
  .clean-system { background: linear-gradient(135deg, #1e2a22, #222a1e); }
  .glucose-card { background: linear-gradient(135deg, #2a2618, #2a2218); }
  .streak-card { color: #fff; }
  .tab-bar { background: rgba(26,30,26,0.82); border-top-color: rgba(58,69,59,0.5); }
  .app__header { background: rgba(26,30,26,0.82); border-bottom-color: rgba(58,69,59,0.5); }
  .greeting-card { background: linear-gradient(135deg, #1e2a22 0%, #251e30 40%, #1e2530 100%); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ===== Reset & Base ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 16px; -webkit-text-size-adjust: 100%; }
body {
  font-family: var(--font-family);
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  min-height: 100vh;
  min-height: 100dvh;
}
button { font-family: inherit; cursor: pointer; border: none; background: none; }
input, textarea, select { font-family: inherit; font-size: 1rem; }
a { text-decoration: none; color: inherit; }

/* ===== Splash Screen ===== */
.splash {
  position: fixed; inset: 0; z-index: 9999;
  background: linear-gradient(135deg, #1b5e30 0%, #2e8b37 40%, #3BA676 100%);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  transition: opacity 0.5s ease, visibility 0.5s ease;
}
.splash.splash--hidden { opacity: 0; visibility: hidden; pointer-events: none; }
.splash__rings {
  width: 120px; height: 120px; position: relative;
}
.splash__ring {
  position: absolute; border-radius: 50%; border: 3px solid transparent;
  animation: splashSpin 2s linear infinite;
}
.splash__ring--brain { inset: 0; border-top-color: #8C9AE6; border-right-color: #8C9AE6; animation-duration: 2s; }
.splash__ring--emotion { inset: 15px; border-top-color: #F5A0B0; border-right-color: #F5A0B0; animation-duration: 1.6s; animation-direction: reverse; }
.splash__ring--habit { inset: 30px; border-top-color: #7CD4A8; border-right-color: #7CD4A8; animation-duration: 1.2s; }
@keyframes splashSpin { to { transform: rotate(360deg); } }
.splash__title { color: #fff; font-size: 1.8rem; font-weight: 700; margin-top: 24px; letter-spacing: -0.5px; }
.splash__subtitle { color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-top: 8px; font-weight: 300; }

/* ===== Onboarding ===== */
.onboarding {
  position: fixed; inset: 0; z-index: 8000; background: var(--color-bg-primary);
  display: none; flex-direction: column;
}
.onboarding.onboarding--active { display: flex; }
.onboarding__progress {
  height: 4px; background: var(--color-border); flex-shrink: 0;
  padding-top: var(--safe-top);
}
.onboarding__progress-bar {
  height: 100%; background: linear-gradient(90deg, var(--color-primary), var(--color-habit));
  transition: width 0.4s ease; border-radius: 0 2px 2px 0;
}
.onboarding__body {
  flex: 1; overflow-y: auto; padding: 32px 24px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.onboarding__step { display: none; width: 100%; max-width: 400px; text-align: center; animation: fadeSlideUp 0.4s ease; }
.onboarding__step.active { display: flex; flex-direction: column; align-items: center; }
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.onboarding__icon { font-size: 3rem; margin-bottom: 16px; }
.onboarding__title { font-size: 1.5rem; font-weight: 700; margin-bottom: 8px; color: var(--color-text-primary); }
.onboarding__desc { font-size: 0.95rem; color: var(--color-text-secondary); margin-bottom: 24px; line-height: 1.7; }
.onboarding__actions { display: flex; gap: 12px; width: 100%; margin-top: 16px; }
.onboarding__actions--col { flex-direction: column; }

/* Intro Rings Animation */
.intro-rings {
  width: 240px; height: 240px; position: relative; margin: 16px auto 28px;
  filter: drop-shadow(0 18px 40px rgba(91,106,191,0.22));
  isolation: isolate;
}
.intro-rings::before {
  content: ''; position: absolute; inset: -10%;
  background:
    radial-gradient(circle at 50% 30%, rgba(139,155,255,0.55), transparent 55%),
    radial-gradient(circle at 28% 72%, rgba(255,154,176,0.55), transparent 55%),
    radial-gradient(circle at 72% 72%, rgba(111,224,168,0.55), transparent 55%);
  filter: blur(28px);
  opacity: 0.85;
  animation: introAurora 14s linear infinite;
  z-index: 0;
  pointer-events: none;
}
.intro-rings::after {
  content: ''; position: absolute; inset: 18%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(40,46,80,0.18), transparent 70%);
  z-index: 0;
  pointer-events: none;
}
.intro-rings__svg {
  position: relative; width: 100%; height: 100%; z-index: 1;
  overflow: visible;
}
.intro-rings__ring {
  fill: none;
  stroke-width: 11;
  stroke-linecap: round;
  mix-blend-mode: screen;
  transform-origin: center;
  stroke-dasharray: 340;
  stroke-dashoffset: 340;
  opacity: 0;
  animation: introRingDraw 1.2s cubic-bezier(.2,.7,.2,1) forwards, introRingBreathe 5s ease-in-out 1.6s infinite;
}
.intro-rings__ring--brain   { animation-delay: 0.25s, 1.6s; }
.intro-rings__ring--emotion { animation-delay: 0.55s, 1.9s; }
.intro-rings__ring--habit   { animation-delay: 0.85s, 2.2s; }
@keyframes introRingDraw {
  0%   { stroke-dashoffset: 340; opacity: 0; transform: scale(0.92); }
  60%  { opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 1; transform: scale(1); }
}
@keyframes introRingBreathe {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.035); }
}
@keyframes introAurora {
  0%   { transform: rotate(0deg) scale(1); }
  50%  { transform: rotate(180deg) scale(1.08); }
  100% { transform: rotate(360deg) scale(1); }
}
.intro-rings__label {
  position: absolute; z-index: 2;
  font-size: 0.72rem; font-weight: 600; letter-spacing: -0.2px;
  padding: 5px 11px; border-radius: 999px;
  background: rgba(255,255,255,0.82);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 14px rgba(45,58,46,0.12);
  opacity: 0; white-space: nowrap;
  animation: introLabelAppear 0.6s ease forwards;
}
.intro-rings__label--brain   { top: 2px;    left: 50%; transform: translateX(-50%); color: var(--color-brain); animation-delay: 1.2s; }
.intro-rings__label--emotion { bottom: 8px; left: 2px;                              color: var(--color-emotion); animation-delay: 1.4s; }
.intro-rings__label--habit   { bottom: 8px; right: 2px;                             color: var(--color-habit); animation-delay: 1.6s; }
@keyframes introLabelAppear { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-color-scheme: dark) {
  .intro-rings { filter: drop-shadow(0 18px 40px rgba(0,0,0,0.5)); }
  .intro-rings::before { opacity: 0.55; }
  .intro-rings__ring { mix-blend-mode: plus-lighter; }
  .intro-rings__label {
    background: rgba(35,40,35,0.78);
    box-shadow: 0 4px 14px rgba(0,0,0,0.4);
  }
}
@media (prefers-reduced-motion: reduce) {
  .intro-rings::before { animation: none; }
  .intro-rings__ring { animation: introRingDraw 0.6s ease forwards; }
}
@supports not (mix-blend-mode: plus-lighter) {
  @media (prefers-color-scheme: dark) {
    .intro-rings__ring { mix-blend-mode: screen; }
  }
}

/* ===== Buttons ===== */
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 14px 24px; border-radius: var(--radius-md); font-size: 1rem;
  font-weight: 600; transition: all 0.2s ease; min-height: 48px;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  position: relative; overflow: hidden;
}
.btn::after {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.25) 10%, transparent 10.01%);
  transform: scale(10); opacity: 0;
  transition: transform 0.5s, opacity 0.8s;
}
.btn:active::after { transform: scale(0); opacity: 1; transition: 0s; }
.btn--primary {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: #fff; box-shadow: 0 4px 12px rgba(46,139,55,0.3);
}
.btn--primary:active { transform: scale(0.97); box-shadow: 0 2px 6px rgba(46,139,55,0.2); }
.btn--secondary {
  background: var(--color-bg-secondary); color: var(--color-text-primary);
  border: 1.5px solid var(--color-border);
}
.btn--outline {
  background: transparent; color: var(--color-primary);
  border: 1.5px solid var(--color-primary);
}
.btn--full { width: 100%; }
.btn--sm { padding: 10px 16px; font-size: 0.9rem; min-height: 40px; }
.btn--lg { padding: 16px 32px; font-size: 1.05rem; }
.btn--brain { background: linear-gradient(135deg, var(--color-brain), #4A59AE); color: #fff; }
.btn--emotion { background: linear-gradient(135deg, var(--color-emotion), #D75269); color: #fff; }
.btn--habit { background: linear-gradient(135deg, var(--color-habit), #2A9565); color: #fff; }
.btn--yes { background: var(--color-primary); color: #fff; flex: 1; }
.btn--no { background: var(--color-bg-secondary); color: var(--color-text-primary); border: 1.5px solid var(--color-border); flex: 1; }

/* ===== Form Elements ===== */
.form-group { width: 100%; text-align: left; margin-bottom: 16px; }
.form-group__label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-secondary); margin-bottom: 6px; }
.form-group__input {
  width: 100%; padding: 12px 16px; border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md); font-size: 1rem; background: var(--color-bg-primary);
  transition: border-color 0.2s;
}
.form-group__input:focus { outline: none; border-color: var(--color-primary); }
.form-group__row { display: flex; gap: 12px; }
.form-group__row > .form-group { flex: 1; }
.form-group__radio-group { display: flex; gap: 8px; flex-wrap: wrap; }
.form-group__radio {
  flex: 1; min-width: 80px; padding: 10px 12px; border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md); text-align: center; font-size: 0.9rem; font-weight: 500;
  cursor: pointer; transition: all 0.2s; background: var(--color-bg-primary);
}
.form-group__radio.selected {
  border-color: var(--color-primary); background: var(--color-primary-light); color: var(--color-primary-dark); font-weight: 600;
}

/* Goal chips */
.goal-chips { display: flex; flex-direction: column; gap: 10px; width: 100%; text-align: left; }
.goal-chip {
  padding: 14px 16px; border: 1.5px solid var(--color-border); border-radius: var(--radius-md);
  font-size: 0.9rem; cursor: pointer; transition: all 0.2s; background: var(--color-bg-primary);
  display: flex; align-items: center; gap: 10px;
}
.goal-chip.selected { border-color: var(--color-primary); background: var(--color-primary-light); }
.goal-chip__check { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--color-border); flex-shrink: 0; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.goal-chip.selected .goal-chip__check { background: var(--color-primary); border-color: var(--color-primary); }
.goal-chip.selected .goal-chip__check::after { content: ''; display: block; width: 6px; height: 6px; background: #fff; border-radius: 50%; }

/* ===== Checklist ===== */
.checklist-page {
  position: fixed; inset: 0; z-index: 7000; background: var(--color-bg-primary);
  display: none; flex-direction: column;
}
.checklist-page.active { display: flex; }
.checklist__header {
  padding: 16px 20px; padding-top: calc(16px + var(--safe-top));
  display: flex; align-items: center; gap: 12px; border-bottom: 1px solid var(--color-border);
}
.checklist__back { font-size: 1.5rem; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: var(--radius-sm); }
.checklist__header-title { font-size: 1.1rem; font-weight: 600; }
.checklist__progress-wrap { padding: 0 20px; margin-top: 16px; }
.checklist__progress-bar {
  height: 6px; background: var(--color-border); border-radius: 3px; overflow: hidden;
}
.checklist__progress-fill {
  height: 100%; background: linear-gradient(90deg, var(--color-primary), var(--color-habit));
  transition: width 0.4s ease; border-radius: 3px;
}
.checklist__counter { text-align: center; font-size: 0.8rem; color: var(--color-text-tertiary); margin-top: 8px; }
.checklist__body { flex: 1; display: flex; align-items: center; justify-content: center; padding: 24px; }
.checklist__card {
  width: 100%; max-width: 400px; text-align: center; animation: fadeSlideUp 0.3s ease;
}
.checklist__question { font-size: 1.15rem; font-weight: 600; line-height: 1.7; margin-bottom: 12px; }
.checklist__hint { font-size: 0.85rem; color: var(--color-text-secondary); margin-bottom: 32px; line-height: 1.6; }
.checklist__points { font-size: 0.8rem; color: var(--color-text-tertiary); margin-bottom: 16px; display: none; }
.checklist__buttons { display: flex; gap: 16px; }

/* Checklist Result */
.checklist-result { display: none; flex-direction: column; align-items: center; padding: 32px 24px; text-align: center; animation: fadeSlideUp 0.5s ease; overflow-y: auto; flex: 1; }
.checklist-result.active { display: flex; }
.result__gauge { width: 180px; height: 180px; position: relative; margin-bottom: 24px; }
.result__gauge-svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.result__gauge-bg { fill: none; stroke: var(--color-border); stroke-width: 10; }
.result__gauge-fill { fill: none; stroke-width: 10; stroke-linecap: round; transition: stroke-dashoffset 1.5s ease; }
.result__gauge-text {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
}
.result__score { font-size: 2.5rem; font-weight: 800; color: var(--color-primary); }
.result__score-label { font-size: 0.8rem; color: var(--color-text-tertiary); }
.result__grade { font-size: 1.3rem; font-weight: 700; margin-bottom: 8px; }
.result__message { font-size: 0.95rem; color: var(--color-text-secondary); line-height: 1.7; margin-bottom: 24px; max-width: 360px; }
.result__breakdown { width: 100%; max-width: 360px; margin-bottom: 24px; }
.result__breakdown-title { font-size: 0.85rem; font-weight: 600; text-align: left; margin-bottom: 12px; }
.result__breakdown-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 0; border-bottom: 1px solid var(--color-border);
  font-size: 0.9rem;
}

/* ===== App Shell ===== */
.app { display: none; flex-direction: column; min-height: 100vh; min-height: 100dvh; }
.app.app--active { display: flex; }
.app__header {
  padding: 12px 20px; padding-top: calc(12px + var(--safe-top));
  background: rgba(255,255,255,0.78);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 0.5px solid rgba(226,232,227,0.5);
  position: sticky; top: 0; z-index: 100;
}
.app__header-title { font-size: 1.1rem; font-weight: 700; }
.app__header-date { font-size: 0.78rem; color: var(--color-text-secondary); margin-top: 2px; font-weight: 500; }
.app__header-user { font-size: 0.8rem; color: var(--color-text-secondary); }
.app__header-badges {
  width: 36px; height: 36px; border-radius: 50%; background: var(--color-primary-light);
  display: flex; align-items: center; justify-content: center; font-size: 0.9rem;
  cursor: pointer;
}
.app__content {
  flex: 1; overflow-y: auto; padding-bottom: calc(var(--tab-height) + var(--safe-bottom) + 16px);
}

/* Tab Bar */
.tab-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  height: calc(var(--tab-height) + var(--safe-bottom));
  padding-bottom: var(--safe-bottom);
  background: rgba(255,255,255,0.78);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 0.5px solid rgba(226,232,227,0.5);
  display: flex; z-index: 200;
  box-shadow: 0 -2px 20px rgba(0,0,0,0.05);
}
.tab-bar__item {
  flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 3px; font-size: 0.75rem; font-weight: 500; color: var(--color-text-tertiary);
  transition: color 0.2s; min-height: 44px;
  -webkit-tap-highlight-color: transparent;
}
.tab-bar__item.active { color: var(--color-primary); }
.tab-bar__icon { font-size: 1.4rem; line-height: 1; }
.tab-bar__item.active .tab-bar__icon { transform: scale(1.1); }

/* Tab Pages */
.tab-page { display: none; padding: 20px; animation: pageFade 0.2s ease; }
.tab-page.active { display: block; }
@keyframes pageFade { from { opacity: 0; } to { opacity: 1; } }

/* ===== Cards ===== */
.card {
  background: var(--color-bg-primary); border-radius: var(--radius-lg);
  padding: 20px; margin-bottom: 16px;
  box-shadow: 0 2px 12px var(--color-card-shadow);
  border: 1px solid rgba(226,232,227,0.5);
}
.card--glass {
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
}
.card__title {
  font-size: 1rem; font-weight: 700; margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}
.card__title-icon { font-size: 1.1rem; }

/* ===== Triple Ring Dashboard ===== */
.triple-ring { display: flex; flex-direction: column; align-items: center; padding: 24px 20px; }
.triple-ring__svg-wrap { position: relative; width: 220px; height: 220px; margin-bottom: 20px; }
.triple-ring__center {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
}
.triple-ring__total { font-size: 2.2rem; font-weight: 800; color: var(--color-text-primary); }
.triple-ring__total-label { font-size: 0.75rem; color: var(--color-text-tertiary); }
.triple-ring__legends {
  display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;
}
.triple-ring__legend {
  display: flex; align-items: center; gap: 6px; font-size: 0.8rem; font-weight: 500;
}
.triple-ring__legend-dot {
  width: 10px; height: 10px; border-radius: 50%;
}

/* ===== Sesoom Card ===== */
.sesoom-card { background: linear-gradient(135deg, #f0f4ff 0%, #fff5f7 50%, #f0faf4 100%); }
.sesoom-card__questions { display: flex; flex-direction: column; gap: 10px; }
.sesoom-card__q {
  display: flex; align-items: flex-start; gap: 10px; padding: 12px;
  background: rgba(255,255,255,0.7); border-radius: var(--radius-md);
  font-size: 0.9rem; line-height: 1.5;
}
.sesoom-card__q-num {
  width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.7rem; font-weight: 700; color: #fff;
}
.sesoom-card__q-num--1 { background: var(--color-brain); }
.sesoom-card__q-num--2 { background: var(--color-emotion); }
.sesoom-card__q-num--3 { background: var(--color-habit); }
.sesoom-card__q-check { margin-left: auto; flex-shrink: 0; }
.sesoom-check {
  width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--color-border);
  display: flex; align-items: center; justify-content: center; transition: all 0.2s;
  cursor: pointer;
}
.sesoom-check.checked { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }

/* ===== Daily Summary ===== */
.daily-summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.daily-summary__item {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  padding: 12px 4px; background: var(--color-bg-secondary); border-radius: var(--radius-md);
}
.daily-summary__icon { font-size: 1.3rem; }
.daily-summary__value { font-size: 0.95rem; font-weight: 700; }
.daily-summary__label { font-size: 0.75rem; color: var(--color-text-tertiary); }

/* ===== Weekly Bar Chart ===== */
.weekly-chart { display: flex; align-items: flex-end; justify-content: space-between; height: 120px; gap: 4px; padding: 0 4px; }
.weekly-chart__bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end; }
.weekly-chart__bar {
  width: 100%; max-width: 28px; border-radius: 6px 6px 2px 2px;
  transition: height 0.8s ease; position: relative;
}
.weekly-chart__bar-value {
  position: absolute; top: -18px; left: 50%; transform: translateX(-50%);
  font-size: 0.7rem; font-weight: 600; color: var(--color-text-secondary);
}
.weekly-chart__day { font-size: 0.75rem; color: var(--color-text-tertiary); margin-top: 2px; }

/* ===== Streak ===== */
.streak-card {
  display: flex; align-items: center; gap: 16px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: #fff;
}
.streak__number { font-size: 2.2rem; font-weight: 800; }
.streak__label { font-size: 0.85rem; opacity: 0.9; }
.streak__fire { font-size: 2rem; margin-left: auto; }

/* ===== Sub Page (Daily Life) ===== */
.sub-page {
  position: fixed; inset: 0; z-index: 6000; background: var(--color-bg-secondary);
  display: none; flex-direction: column;
  transform: translateX(100%); transition: transform 0.3s ease;
}
.sub-page.active { display: flex; transform: translateX(0); }
.sub-page__header {
  padding: 12px 20px; padding-top: calc(12px + var(--safe-top));
  background: var(--color-bg-primary); display: flex; align-items: center; gap: 12px;
  border-bottom: 1px solid var(--color-border); flex-shrink: 0;
}
.sub-page__back { font-size: 1.5rem; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; }
.sub-page__title { font-size: 1.1rem; font-weight: 600; }
.sub-page__save { margin-left: auto; color: var(--color-primary); font-weight: 600; font-size: 0.95rem; min-width: 44px; min-height: 44px; display: flex; align-items: center; justify-content: center; }
.sub-page__body { flex: 1; overflow-y: auto; padding: 20px; padding-bottom: calc(20px + var(--safe-bottom)); }

/* Section in sub-page */
.section { margin-bottom: 24px; }
.section__title { font-size: 0.9rem; font-weight: 700; color: var(--color-text-primary); margin-bottom: 12px; display: flex; align-items: center; gap: 6px; }

/* Water cups */
.water-cups { display: flex; gap: 8px; flex-wrap: wrap; }
.water-cup {
  width: 44px; height: 44px; border-radius: var(--radius-sm); border: 1.5px solid var(--color-border);
  display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
  cursor: pointer; transition: all 0.2s; background: var(--color-bg-primary);
}
.water-cup.filled { background: #E3F2FD; border-color: #42A5F5; }

/* Meal inputs */
.meal-input { margin-bottom: 12px; }
.meal-input__label { font-size: 0.85rem; font-weight: 500; color: var(--color-text-secondary); margin-bottom: 4px; display: block; }
.meal-input__textarea {
  width: 100%; padding: 10px 12px; border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md); font-size: 0.9rem; resize: none; min-height: 60px;
  background: var(--color-bg-primary);
}
.meal-input__textarea:focus { outline: none; border-color: var(--color-primary); }

/* Diary textarea */
.diary-textarea {
  width: 100%; padding: 12px; border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md); font-size: 0.9rem; resize: none; min-height: 80px;
  background: var(--color-bg-primary); line-height: 1.6;
}
.diary-textarea:focus { outline: none; border-color: var(--color-primary); }

/* ===== Tab 2: Clean Life ===== */
.clean-system { padding: 16px; background: linear-gradient(135deg, #E8F5E9, #F1F8E9); border-radius: var(--radius-md); }
.clean-system__item {
  display: flex; align-items: center; gap: 10px; padding: 10px 0;
  border-bottom: 1px solid rgba(0,0,0,0.06); font-size: 0.9rem;
}
.clean-system__item:last-child { border-bottom: none; }
.clean-check {
  width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--color-border);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  cursor: pointer; transition: all 0.2s; background: #fff;
}
.clean-check.checked { background: var(--color-success); border-color: var(--color-success); color: #fff; }


/* Heatmap */
.heatmap { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
.heatmap__cell {
  aspect-ratio: 1; border-radius: 4px; position: relative;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.heatmap__day { font-size: 0.7rem; color: var(--color-text-tertiary); margin-bottom: 2px; }
.heatmap__dot {
  width: 24px; height: 24px; border-radius: 4px; transition: background 0.3s;
}

/* ===== Meal Quick Record ===== */
.meal-quick { display: flex; flex-direction: column; gap: 10px; }
.meal-quick__row {
  display: flex; align-items: center; gap: 10px; padding: 12px;
  background: var(--color-bg-secondary); border-radius: var(--radius-md);
}
.meal-quick__label { font-size: 0.9rem; font-weight: 600; min-width: 40px; }
.meal-quick__check {
  width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--color-border);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  cursor: pointer; transition: all 0.2s; background: #fff;
}
.meal-quick__check.checked { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
.meal-quick__memo {
  flex: 1; padding: 6px 10px; border: 1px solid var(--color-border); border-radius: var(--radius-sm);
  font-size: 0.8rem; background: var(--color-bg-primary);
}
.meal-quick__memo:focus { outline: none; border-color: var(--color-primary); }

/* ===== Tab 3: Heart Coaching ===== */
.breathing {
  display: flex; flex-direction: column; align-items: center; padding: 24px;
  background: linear-gradient(135deg, #FCE4EC, #F3E5F5, #E8EAF6);
}
.breathing__circle {
  width: 140px; height: 140px; border-radius: 50%;
  background: radial-gradient(circle, rgba(232,99,122,0.3), rgba(232,99,122,0.1));
  display: flex; align-items: center; justify-content: center;
  animation: breathe 12s ease-in-out infinite;
  margin-bottom: 16px;
}
.breathing__inner {
  width: 80px; height: 80px; border-radius: 50%;
  background: radial-gradient(circle, rgba(232,99,122,0.5), rgba(232,99,122,0.2));
  animation: breathe 12s ease-in-out infinite;
  animation-delay: 0.5s;
}
@keyframes breathe {
  0%, 100% { transform: scale(1); }
  33% { transform: scale(1.4); }
  50% { transform: scale(1.4); }
  83% { transform: scale(1); }
}
.breathing__text { font-size: 1rem; font-weight: 600; color: var(--color-emotion); }
.breathing__phase { font-size: 0.8rem; color: var(--color-text-secondary); margin-top: 4px; }

/* Emotion Check */
.emotion-check { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.emotion-btn {
  width: 52px; height: 52px; border-radius: var(--radius-md); border: 2px solid var(--color-border);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  font-size: 1.5rem; cursor: pointer; transition: all 0.2s; background: var(--color-bg-primary);
}
.emotion-btn.selected { border-color: var(--color-emotion); background: var(--color-emotion-light); transform: scale(1.1); }
.emotion-btn__label { font-size: 0.75rem; margin-top: 1px; }

/* 4 Step Process */
.four-step { display: flex; gap: 6px; margin-bottom: 4px; }
.four-step__step {
  flex: 1; padding: 10px 6px; text-align: center; border-radius: var(--radius-sm);
  font-size: 0.7rem; font-weight: 600; background: var(--color-bg-secondary);
  border: 1.5px solid var(--color-border); cursor: pointer; transition: all 0.2s;
}
.four-step__step.active { background: var(--color-emotion-light); border-color: var(--color-emotion); color: var(--color-emotion); }

/* Heart Q&A */
.heart-qa { display: flex; flex-direction: column; gap: 8px; }
.heart-qa.hqa-hidden { display: none; }
.hqa-toggle { padding: 6px 14px; border-radius: 999px; border: 1px solid var(--color-emotion); background: #fff; color: var(--color-emotion); font-size: .78rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background .15s, color .15s; }
.hqa-toggle:active { background: var(--color-emotion); color: #fff; }
.heart-qa__item {
  padding: 14px 16px; background: var(--color-bg-primary); border-radius: 14px;
  border: 1px solid var(--color-border); cursor: pointer; transition: background 0.2s, border-color 0.2s;
  -webkit-tap-highlight-color: transparent;
}
.heart-qa__item:active { background: var(--color-bg-secondary); }
.heart-qa__item.open { border-color: var(--color-emotion); background: #FFF9F7; }
.heart-qa__question {
  font-size: 0.9rem; font-weight: 600; display: flex; align-items: flex-start; gap: 8px; line-height: 1.5; color: var(--color-text-primary);
}
.heart-qa__num { color: var(--color-emotion); font-size: 0.75rem; font-weight: 700; flex-shrink: 0; padding-top: 2px; }
.heart-qa__arrow { margin-left: auto; color: var(--color-text-tertiary); transition: transform 0.3s ease; flex-shrink: 0; font-size: 0.7rem; padding-top: 3px; }
.heart-qa__item.open .heart-qa__arrow { transform: rotate(180deg); color: var(--color-emotion); }
.heart-qa__answer {
  max-height: 0; overflow: hidden; transition: max-height 0.5s cubic-bezier(0.4,0,0.2,1), padding 0.3s ease, opacity 0.3s ease;
  font-size: 0.85rem; line-height: 1.8; color: var(--color-text-secondary); opacity: 0;
  border-top: 0px solid transparent; margin-top: 0;
}
.heart-qa__item.open .heart-qa__answer {
  max-height: 3000px; padding-top: 14px; margin-top: 12px; opacity: 1;
  border-top: 1px dashed var(--color-border);
}

/* Emotion Pattern */
.emotion-pattern { display: flex; gap: 6px; align-items: flex-end; justify-content: center; }
.emotion-pattern__bar-wrap { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.emotion-pattern__bar { width: 28px; border-radius: 4px 4px 0 0; background: var(--color-emotion); transition: height 0.5s ease; }
.emotion-pattern__emoji { font-size: 1.1rem; }

/* ===== Tab 4: Journey (Calendar, Stats, Trend, Badges) ===== */
.calendar { width: 100%; }
.calendar__header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.calendar__nav { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; background: var(--color-bg-secondary); cursor: pointer; transition: background 0.2s; }
.calendar__nav:hover { background: var(--color-border); }
.calendar__month { font-size: 1.1rem; font-weight: 700; }
.calendar__grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.calendar__weekday { text-align: center; font-size: 0.75rem; font-weight: 600; color: var(--color-text-tertiary); padding: 8px 0; }
.calendar__day { aspect-ratio: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: var(--radius-sm); font-size: 0.85rem; cursor: pointer; transition: background 0.2s; position: relative; }
.calendar__day:hover { background: var(--color-bg-secondary); }
.calendar__day.today { font-weight: 700; color: var(--color-primary); }
.calendar__day.has-record::after { content: ''; position: absolute; bottom: 4px; width: 6px; height: 6px; border-radius: 50%; background: var(--color-primary); }
.calendar__day.selected { background: var(--color-primary-light); }
.calendar__day.other-month { color: var(--color-text-tertiary); opacity: 0.4; }

/* Day Summary */
.day-summary { padding: 16px; background: var(--color-bg-secondary); border-radius: var(--radius-md); margin-top: 12px; }
.day-summary__date { font-size: 0.85rem; font-weight: 600; color: var(--color-text-secondary); margin-bottom: 8px; }
.day-summary__items { display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; }
.day-summary__empty { font-size: 0.85rem; color: var(--color-text-tertiary); text-align: center; padding: 12px; }

/* Stats Grid */
.stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.stat-card { background: var(--color-bg-primary); border-radius: var(--radius-md); padding: 16px; text-align: center; box-shadow: 0 2px 8px var(--color-card-shadow); }
.stat-card__number { font-size: 1.8rem; font-weight: 800; color: var(--color-primary); }
.stat-card__label { font-size: 0.8rem; color: var(--color-text-secondary); margin-top: 4px; }

/* Score Trend Chart */
.trend-chart { height: 160px; position: relative; }
.trend-chart__svg { width: 100%; height: 100%; }

/* Inline Badge Grid (Journey Tab) */
.badge-grid-inline { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.badge-item {
  padding: 16px 8px; border-radius: var(--radius-md);
  background: var(--color-bg-secondary); text-align: center;
}
.badge-item.earned { background: var(--color-primary-light); }
.badge-item__icon { font-size: 2rem; margin-bottom: 4px; }
.badge-item__name { font-size: 0.75rem; font-weight: 600; }
.badge-item.locked { opacity: 0.4; }
.badge-item__hint { font-size: 0.65rem; color: var(--color-text-tertiary); margin-top: 4px; }

/* ===== Badge Popup ===== */
.badge-popup {
  position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0);
  z-index: 9500; background: var(--color-bg-primary); border-radius: var(--radius-xl);
  padding: 40px 32px; text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3); transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.badge-popup.active { transform: translate(-50%, -50%) scale(1); }
.badge-popup__icon { font-size: 4rem; margin-bottom: 12px; }
.badge-popup__title { font-size: 1.2rem; font-weight: 700; }
.badge-popup__desc { font-size: 0.85rem; color: var(--color-text-secondary); margin-top: 4px; }
.badge-popup__particles {
  position: absolute; inset: 0; pointer-events: none; overflow: hidden; border-radius: var(--radius-xl);
}
.particle {
  position: absolute; width: 8px; height: 8px; border-radius: 50%;
  animation: particleBurst 1s ease-out forwards;
}
@keyframes particleBurst {
  0% { transform: translate(0, 0) scale(1); opacity: 1; }
  100% { opacity: 0; }
}

/* Clean guide detail */
.clean-guide {
  font-size: 0.9rem; line-height: 1.8; color: var(--color-text-secondary);
  padding: 16px; background: var(--color-bg-secondary); border-radius: var(--radius-md);
  display: none;
}
.clean-guide.active { display: block; }
.clean-guide p { margin-bottom: 8px; }
.clean-guide strong { color: var(--color-text-primary); }

/* ===== Toast ===== */
.toast {
  position: fixed; bottom: calc(var(--tab-height) + var(--safe-bottom) + 20px);
  left: 50%; transform: translateX(-50%) translateY(20px);
  background: var(--color-text-primary); color: #fff;
  padding: 12px 24px; border-radius: var(--radius-xl);
  font-size: 0.85rem; font-weight: 500;
  opacity: 0; transition: all 0.3s ease; z-index: 5000;
  pointer-events: none; white-space: nowrap;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

/* ===== Mode Toggle ===== */
.mode-toggle { display: flex; gap: 8px; margin-bottom: 20px; }
.mode-toggle__btn { flex: 1; padding: 10px; border-radius: var(--radius-md); font-size: 0.9rem; font-weight: 600; background: var(--color-bg-secondary); color: var(--color-text-secondary); border: 1.5px solid var(--color-border); transition: all 0.2s; }
.mode-toggle__btn--active { background: var(--color-primary-light); color: var(--color-primary-dark); border-color: var(--color-primary); }
.section--extra { display: none; }

/* ===== FAB ===== */
.fab {
  position: fixed; bottom: calc(var(--tab-height) + var(--safe-bottom) + 20px); right: 20px;
  width: 56px; height: 56px; border-radius: 50%; z-index: 150;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: #fff; font-size: 1.5rem; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 16px rgba(46,139,55,0.4);
  transition: transform 0.2s; -webkit-tap-highlight-color: transparent;
}
.fab:active { transform: scale(0.9); }

/* ===== Responsive ===== */
@media (min-width: 768px) {
  .app__content { max-width: 520px; margin: 0 auto; }
  .tab-bar { max-width: 520px; left: 50%; transform: translateX(-50%); border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
}

/* ===== Check Bounce Animation ===== */
@keyframes checkBounce {
  0% { transform: scale(0.7); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
.sesoom-check.checked, .clean-check.checked, .schedule__check.checked {
  animation: checkBounce 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ===== Card Scroll Entrance Animation ===== */
.card { opacity: 0; transform: translateY(16px); transition: opacity 0.5s ease, transform 0.5s ease; }
.card.visible { opacity: 1; transform: translateY(0); }

/* ===== Card Hover Lift ===== */
@media (hover: hover) {
  .card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px var(--color-card-shadow); }
}

/* ===== Empty State ===== */
.empty-state { text-align: center; padding: 32px 16px; }
.empty-state__icon { font-size: 2.8rem; margin-bottom: 12px; opacity: 0.5; }
.empty-state__title { font-size: 1rem; font-weight: 600; color: var(--color-text-primary); margin-bottom: 4px; }
.empty-state__desc { font-size: 0.85rem; color: var(--color-text-tertiary); margin-bottom: 16px; line-height: 1.6; }

/* ===== Greeting Card ===== */
.greeting-card {
  background: linear-gradient(135deg, #E8F5E9 0%, #F3E5F5 40%, #E3F2FD 100%);
  display: flex; align-items: center; gap: 16px;
  padding: 20px 24px;
}
.greeting-card__emoji { font-size: 2.2rem; }
.greeting-card__hello { font-size: 1.2rem; font-weight: 700; color: var(--color-text-primary); }
.greeting-card__name { font-size: 0.85rem; color: var(--color-text-secondary); margin-top: 2px; }

/* ===== Custom Scrollbar ===== */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-border); border-radius: 2px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-text-tertiary); }

/* ===== Phase 1: Quick Log / Rx / HeartCoach ===== */
.quick-log__grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:8px; }
.quick-log__item { min-height:104px; border-radius:16px; background:var(--color-bg-secondary); border:1px solid var(--color-border); padding:14px; text-align:left; cursor:pointer; transition:transform .15s ease, background .15s ease; font-family:inherit; }
.quick-log__item:active { transform:scale(.97); }
.quick-log__emoji { font-size:1.9rem; line-height:1; }
.quick-log__label { font-weight:700; margin-top:6px; color:var(--color-text-primary); }
.quick-log__sub { font-size:.78rem; color:var(--color-text-secondary); margin-top:2px; }
.quick-log__item--water { position:relative; }
.quick-log__step { position:absolute; top:8px; right:8px; display:flex; gap:6px; }
.quick-log__step-btn { width:28px; height:28px; border-radius:50%; border:1px solid var(--color-border); background:var(--color-bg-primary); color:var(--color-text-primary); font-size:1rem; font-weight:700; line-height:1; display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; font-family:inherit; }
.quick-log__step-btn:active { transform:scale(.9); background:var(--color-bg-secondary); }

.rx-card { border-left:4px solid var(--color-primary); }
.rx-card__text { font-size:1.05rem; line-height:1.6; font-weight:600; margin:10px 0 6px; color:var(--color-text-primary); }
.rx-card__meta { font-size:.75rem; color:var(--color-text-secondary); }
.rx-card__actions { display:flex; gap:8px; margin-top:12px; }
.rx-card--done { opacity:.7; }
.rx-card--done .rx-card__text { text-decoration:line-through; }

.heartcoach-today { border-left:4px solid var(--color-emotion); }
.hc-five { list-style:none; padding:0; margin:10px 0 0; display:flex; flex-direction:column; gap:6px; }
.hc-five li { font-size:.93rem; line-height:1.65; padding:12px 14px; border-radius:12px; background:var(--color-bg-secondary); border:1px solid var(--color-border); color:var(--color-text-primary); display:flex; flex-direction:column; gap:6px; word-break:keep-all; }
.hc-five li::before { content:attr(data-label); display:inline-flex; align-items:center; gap:4px; align-self:flex-start; font-size:.7rem; font-weight:700; padding:3px 10px; border-radius:999px; background:#fff; color:var(--color-emotion); border:1px solid var(--color-border); letter-spacing:0; }
.hc-five li[data-k="rx"] { background:linear-gradient(135deg, rgba(255,122,122,0.06), rgba(255,85,85,0.04)); border-color:rgba(255,122,122,.25); font-weight:600; }
.hc-five li[data-k="rx"]::before { background:var(--color-emotion); color:#fff; border-color:var(--color-emotion); }
.hc-five li[data-k="emotion"]::before { color:#E8637A; }
.hc-five li[data-k="collapse"]::before { color:#5B6ABF; }
.hc-five li[data-k="pattern"]::before { color:#3BA676; }
.hc-five li[data-k="mealChange"]::before { color:#F59E0B; }
.hc-five__empty { padding:16px; text-align:center; color:var(--color-text-secondary); font-size:.9rem; }

.ql-toast { position:fixed; left:50%; bottom:80px; transform:translate(-50%, 20px); background:rgba(45,58,46,0.92); color:#fff; padding:10px 18px; border-radius:999px; font-size:.88rem; font-weight:600; opacity:0; pointer-events:none; transition:all .25s ease; z-index:10000; }
.ql-toast--show { opacity:1; transform:translate(-50%, 0); }
.ql-toast--action { bottom: 110px; padding-right: 6px; cursor: pointer; display: flex; align-items: center; gap: 10px; pointer-events: auto; }
.ql-toast--action .ql-toast__chip { background: rgba(255,255,255,0.2); padding: 6px 12px; border-radius: 999px; font-weight: 700; white-space: nowrap; }

.ql-modal { position:fixed; inset:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:9998; }
.ql-modal__card { background:var(--color-bg-primary); padding:28px 32px; border-radius:20px; text-align:center; min-width:240px; }
.ql-modal__title { font-weight:700; font-size:1.1rem; margin-bottom:12px; }
.ql-modal__timer { font-size:3rem; font-weight:800; color:var(--color-primary); margin:12px 0; }
.ql-modal__hint { font-size:.85rem; color:var(--color-text-secondary); margin-bottom:16px; }

.ql-sheet { position:fixed; inset:0; background:rgba(0,0,0,0.45); display:flex; align-items:flex-end; justify-content:center; z-index:9998; animation: qlSheetFade .2s ease; }
@keyframes qlSheetFade { from { opacity:0; } to { opacity:1; } }
.ql-sheet__card { background:var(--color-bg-primary); width:100%; max-width:500px; padding:24px 20px calc(24px + var(--safe-bottom, 0px)); border-radius:24px 24px 0 0; }
.ql-sheet__title { font-weight:700; margin-bottom:14px; text-align:center; }
.ql-sheet__grid { display:grid; grid-template-columns:repeat(7,1fr); gap:8px; }
.ql-sheet__emo { font-size:2rem; padding:12px 0; background:var(--color-bg-secondary); border:none; border-radius:14px; cursor:pointer; transition:transform .15s; }
.ql-sheet__emo:active { transform:scale(.9); }

/* ===== Phase 2: Sheet / Sesoom / Meal ===== */
.sesoom-three { border-left: 4px solid var(--color-habit); }
.sesoom-three__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 8px; }
.sesoom-three__btn { min-height: 112px; border-radius: 16px; background: var(--color-bg-secondary); border: 1px solid var(--color-border); padding: 14px 10px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: pointer; transition: transform .15s ease; font-family: inherit; }
.sesoom-three__btn:active { transform: scale(.97); }
.sesoom-three__icon { font-size: 1.7rem; }
.sesoom-three__name { font-weight: 700; font-size: .92rem; color: var(--color-text-primary); }
.sesoom-three__sub { font-size: .72rem; color: var(--color-text-secondary); }

.sesoom-run { position: fixed; inset: 0; z-index: 10000; background: var(--color-bg-primary); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px 24px; }
.sesoom-run__ring { width: 220px; height: 220px; border-radius: 50%; background: radial-gradient(circle, var(--color-habit-light), transparent 70%); box-shadow: 0 0 60px rgba(59,166,118,0.25); animation: sesoomBreathe 8s ease-in-out infinite; }
.sesoom-run--meal .sesoom-run__ring { background: radial-gradient(circle, rgba(59,166,118,0.35), transparent 70%); }
.sesoom-run--emotion .sesoom-run__ring { background: radial-gradient(circle, rgba(232,99,122,0.35), transparent 70%); box-shadow: 0 0 60px rgba(232,99,122,0.25); }
.sesoom-run--spirit .sesoom-run__ring { background: radial-gradient(circle, rgba(91,106,191,0.35), transparent 70%); box-shadow: 0 0 60px rgba(91,106,191,0.25); }
@keyframes sesoomBreathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
.sesoom-run__label { margin-top: 28px; font-size: .9rem; color: var(--color-text-secondary); letter-spacing: .5px; }
.sesoom-run__text { margin-top: 14px; font-size: 1.2rem; line-height: 1.6; max-width: 22ch; text-align: center; font-weight: 600; color: var(--color-text-primary); transition: opacity .5s ease; }
.sesoom-run__count { margin-top: 18px; font-size: .88rem; color: var(--color-text-secondary); }
.sesoom-run__done { margin-top: 32px; padding: 14px 28px; min-height: 48px; border-radius: 999px; background: var(--color-bg-secondary); color: var(--color-text-primary); border: 1px solid var(--color-border); font-weight: 600; cursor: pointer; font-family: inherit; }

.meal-sheet__shortcut { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.meal-sheet__chip { padding: 8px 14px; border-radius: 999px; background: var(--color-bg-secondary); border: 1px solid var(--color-border); font-size: .85rem; cursor: pointer; font-weight: 500; color: var(--color-text-primary); font-family: inherit; }
.meal-sheet__chip:active { transform: scale(.95); }
.meal-sheet__step { display: none; }
.meal-sheet__step.is-active { display: block; }
.meal-sheet__stepq { font-size: 1rem; font-weight: 600; margin-bottom: 12px; color: var(--color-text-primary); }
.meal-sheet__input { width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--color-bg-secondary); font-size: .95rem; color: var(--color-text-primary); font-family: inherit; }
.meal-sheet__actions { display: flex; gap: 8px; margin-top: 14px; }
.meal-sheet__dots { display: flex; gap: 6px; justify-content: center; margin-bottom: 12px; }
.meal-sheet__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--color-border); }
.meal-sheet__dot.is-active { background: var(--color-primary); }

@media (prefers-reduced-motion: reduce) {
  .sesoom-run__ring { animation: none; }
  .sesoom-three__btn, .meal-sheet__chip { transition: none; }
}

/* Phase 3: Alarm / Solution */
.alarm-banner { position: fixed; top: calc(var(--safe-top) + 8px); left: 50%; transform: translateX(-50%); width: calc(100% - 24px); max-width: 480px; background: var(--color-bg-primary); border: 1px solid var(--color-border); border-left: 4px solid var(--color-warning); border-radius: 14px; padding: 12px 14px; box-shadow: 0 8px 28px rgba(0,0,0,0.15); z-index: 9000; animation: alarmSlideDown .3s ease; }
@keyframes alarmSlideDown { from { opacity:0; transform: translate(-50%, -12px); } to { opacity:1; transform: translate(-50%, 0); } }
.alarm-banner__msg { font-size: .95rem; font-weight: 600; color: var(--color-text-primary); margin-bottom: 10px; line-height: 1.5; }
.alarm-banner__actions { display: flex; gap: 8px; }
.alarm-banner__action { flex: 1; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--color-border); font-size: .85rem; font-weight: 600; cursor: pointer; font-family: inherit; min-height: 44px; }
.alarm-banner__action--primary { background: var(--color-primary); color: #fff; border-color: var(--color-primary); }
.alarm-banner__action--ghost { background: transparent; color: var(--color-text-secondary); }

.alarm-card { border-left: 4px solid var(--color-warning); }
.alarm-card__status { font-size: .88rem; color: var(--color-text-secondary); margin-top: 6px; }

.alarm-sheet__item { display: grid; grid-template-columns: 1fr auto auto; gap: 10px; align-items: center; padding: 12px 4px; border-bottom: 1px solid var(--color-border); }
.alarm-sheet__item:last-child { border-bottom: 0; }
.alarm-sheet__name { font-weight: 700; font-size: .92rem; color: var(--color-text-primary); }
.alarm-sheet__msg { font-size: .75rem; color: var(--color-text-secondary); margin-top: 2px; }
.alarm-sheet__time { padding: 6px 8px; border: 1px solid var(--color-border); border-radius: 8px; background: var(--color-bg-secondary); font-size: .88rem; color: var(--color-text-primary); font-family: inherit; }
.alarm-sheet__switch { width: 44px; height: 26px; border-radius: 999px; background: var(--color-border); position: relative; cursor: pointer; border: none; transition: background .2s; }
.alarm-sheet__switch::before { content: ''; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .2s; }
.alarm-sheet__switch.is-on { background: var(--color-primary); }
.alarm-sheet__switch.is-on::before { transform: translateX(18px); }
.alarm-sheet__note { font-size: .72rem; color: var(--color-text-secondary); margin-top: 12px; line-height: 1.5; }

.solution-suggest { margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--color-border); cursor: pointer; }
.solution-suggest__line { font-size: .9rem; line-height: 1.55; color: var(--color-text-secondary); }
.solution-suggest:active .solution-suggest__line { opacity: .7; }

.solution-detail p { line-height: 1.7; margin-bottom: 12px; color: var(--color-text-primary); font-size: .92rem; }
.solution-detail ul { margin: 0 0 16px 18px; padding: 0; }
.solution-detail li { font-size: .88rem; color: var(--color-text-secondary); line-height: 1.7; margin-bottom: 4px; }
.solution-detail__cta { width: 100%; padding: 14px; min-height: 48px; border-radius: 12px; background: var(--color-emotion); color: #fff; border: none; font-weight: 700; font-size: .95rem; cursor: pointer; font-family: inherit; }

@media (prefers-reduced-motion: reduce) {
  .alarm-banner { animation: none; }
}`;
const BODY_HTML = `
<!-- ===== Splash Screen ===== -->
<div class="splash" id="splash">
  <div class="splash__rings">
    <div class="splash__ring splash__ring--brain"></div>
    <div class="splash__ring splash__ring--emotion"></div>
    <div class="splash__ring splash__ring--habit"></div>
  </div>
  <div class="splash__title">3Balance</div>
  <div class="splash__subtitle">뇌 &middot; 감정 &middot; 습관</div>
</div>

<!-- ===== Onboarding ===== -->
<div class="onboarding" id="onboarding">
  <div class="onboarding__progress">
    <div class="onboarding__progress-bar" id="obProgressBar" style="width:20%"></div>
  </div>
  <div class="onboarding__body">
    <!-- Step 1: Welcome -->
    <div class="onboarding__step active" data-step="1">
      <div class="intro-rings" aria-label="뇌 감정 습관 3축 균형">
        <svg class="intro-rings__svg" viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <linearGradient id="ir-g-brain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#8B9BFF"/>
              <stop offset="100%" stop-color="#5B6ABF"/>
            </linearGradient>
            <linearGradient id="ir-g-emotion" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FF9AB0"/>
              <stop offset="100%" stop-color="#E8637A"/>
            </linearGradient>
            <linearGradient id="ir-g-habit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#6FE0A8"/>
              <stop offset="100%" stop-color="#3BA676"/>
            </linearGradient>
          </defs>
          <circle class="intro-rings__ring intro-rings__ring--brain"   cx="120" cy="92"  r="54" stroke="url(#ir-g-brain)"/>
          <circle class="intro-rings__ring intro-rings__ring--emotion" cx="84"  cy="150" r="54" stroke="url(#ir-g-emotion)"/>
          <circle class="intro-rings__ring intro-rings__ring--habit"   cx="156" cy="150" r="54" stroke="url(#ir-g-habit)"/>
        </svg>
        <span class="intro-rings__label intro-rings__label--brain">뇌 · 인지</span>
        <span class="intro-rings__label intro-rings__label--emotion">감정 · 반응</span>
        <span class="intro-rings__label intro-rings__label--habit">습관 · 행동</span>
      </div>
      <div class="onboarding__title">3Balance에 오신 것을 환영합니다</div>
      <div class="onboarding__desc">
        뇌(인지) &middot; 감정(반응) &middot; 습관(행동)<br>
        3축 기반 통합 웰니스 운영 시스템으로<br>
        당신의 건강한 변화를 시작하세요.
      </div>
      <div class="onboarding__actions">
        <button class="btn btn--primary btn--full btn--lg" onclick="OB.next()">시작하기</button>
      </div>
    </div>

    <!-- Step 2: User Type -->
    <div class="onboarding__step" data-step="2">
      <div class="onboarding__icon">&#128100;</div>
      <div class="onboarding__title">사용자 유형을 선택하세요</div>
      <div class="onboarding__desc">맞춤형 체크리스트와 코칭을 제공합니다.</div>
      <div class="onboarding__actions onboarding__actions--col">
        <button class="btn btn--primary btn--full" onclick="OB.setUserType('consumer')">
          &#128587; 개인 사용자
        </button>
        <button class="btn btn--outline btn--full" onclick="OB.setUserType('manager')">
          &#128188; 웰니스 매니저
        </button>
        <button class="btn btn--secondary btn--sm" onclick="OB.prev()" style="margin-top:8px">&larr; 이전</button>
      </div>
    </div>

    <!-- Step 3: Basic Info -->
    <div class="onboarding__step" data-step="3">
      <div class="onboarding__icon">&#128221;</div>
      <div class="onboarding__title">기본 정보를 입력하세요</div>
      <div class="onboarding__desc">더 정확한 맞춤 관리를 위해 필요합니다.</div>
      <div class="form-group">
        <label class="form-group__label">이름</label>
        <input type="text" class="form-group__input" id="obName" placeholder="이름을 입력하세요" autocomplete="name">
      </div>
      <div class="form-group__row">
        <div class="form-group">
          <label class="form-group__label">나이</label>
          <input type="number" class="form-group__input" id="obAge" placeholder="만 나이" min="1" max="120">
        </div>
        <div class="form-group">
          <label class="form-group__label">성별</label>
          <div class="form-group__radio-group" id="obGender">
            <div class="form-group__radio" data-value="male" onclick="OB.selectRadio(this)">남성</div>
            <div class="form-group__radio" data-value="female" onclick="OB.selectRadio(this)">여성</div>
          </div>
        </div>
      </div>
      <div class="form-group">
        <label class="form-group__label">가족력 (당뇨)</label>
        <div class="form-group__radio-group" id="obFamily">
          <div class="form-group__radio" data-value="yes" onclick="OB.selectRadio(this)">있음</div>
          <div class="form-group__radio" data-value="no" onclick="OB.selectRadio(this)">없음</div>
          <div class="form-group__radio" data-value="unknown" onclick="OB.selectRadio(this)">모름</div>
        </div>
      </div>
      <div class="form-group">
        <label class="form-group__label">공복혈당 (mg/dL)</label>
        <input type="number" class="form-group__input" id="obGlucose" placeholder="예: 95" min="50" max="400">
      </div>
      <div class="onboarding__actions" style="margin-top:8px">
        <button class="btn btn--secondary" onclick="OB.prev()">이전</button>
        <button class="btn btn--primary btn--full" onclick="OB.saveInfo()">다음</button>
      </div>
    </div>

    <!-- Step 4: Goals -->
    <div class="onboarding__step" data-step="4">
      <div class="onboarding__icon">&#127919;</div>
      <div class="onboarding__title">3가지 밸런스 목표</div>
      <div class="onboarding__desc">각 영역에서 하나씩 선택하세요.</div>

      <div style="width:100%;margin-bottom:16px">
        <div class="card__title" style="color:var(--color-brain)"><span>&#129504;</span> 뇌 (인지) 목표</div>
        <div class="goal-chips" id="goalBrain">
          <div class="goal-chip" onclick="OB.toggleGoal(this,'brain')"><div class="goal-chip__check"></div>식사 전 세숨 질문 습관화</div>
          <div class="goal-chip" onclick="OB.toggleGoal(this,'brain')"><div class="goal-chip__check"></div>혈당 반응 패턴 인식하기</div>
          <div class="goal-chip" onclick="OB.toggleGoal(this,'brain')"><div class="goal-chip__check"></div>감정 vs 배고픔 구분하기</div>
        </div>
      </div>

      <div style="width:100%;margin-bottom:16px">
        <div class="card__title" style="color:var(--color-emotion)"><span>&#128151;</span> 감정 (반응) 목표</div>
        <div class="goal-chips" id="goalEmotion">
          <div class="goal-chip" onclick="OB.toggleGoal(this,'emotion')"><div class="goal-chip__check"></div>감정일기 매일 작성</div>
          <div class="goal-chip" onclick="OB.toggleGoal(this,'emotion')"><div class="goal-chip__check"></div>스트레스 식욕 패턴 관리</div>
          <div class="goal-chip" onclick="OB.toggleGoal(this,'emotion')"><div class="goal-chip__check"></div>감사일기로 긍정 습관 만들기</div>
        </div>
      </div>

      <div style="width:100%;margin-bottom:16px">
        <div class="card__title" style="color:var(--color-habit)"><span>&#127793;</span> 습관 (행동) 목표</div>
        <div class="goal-chips" id="goalHabit">
          <div class="goal-chip" onclick="OB.toggleGoal(this,'habit')"><div class="goal-chip__check"></div>하루 8잔 수분 섭취</div>
          <div class="goal-chip" onclick="OB.toggleGoal(this,'habit')"><div class="goal-chip__check"></div>7시간 이상 수면</div>
          <div class="goal-chip" onclick="OB.toggleGoal(this,'habit')"><div class="goal-chip__check"></div>주 3회 이상 운동</div>
        </div>
      </div>

      <div class="onboarding__actions">
        <button class="btn btn--secondary" onclick="OB.prev()">이전</button>
        <button class="btn btn--primary btn--full" onclick="OB.next()">다음</button>
      </div>
    </div>

    <!-- Step 5: Checklist Intro -->
    <div class="onboarding__step" data-step="5">
      <div class="onboarding__icon">&#128203;</div>
      <div class="onboarding__title">체크리스트 안내</div>
      <div class="onboarding__desc" id="checklistIntroDesc">
        이 체크리스트는 진단이 아니라, 내 몸의 혈당 반응과 생활 패턴을 이해하기 위한 시작입니다.<br><br>
        총 20문항으로 구성되어 있으며, 예/아니오로 간단히 응답하실 수 있습니다.
      </div>
      <div class="onboarding__actions onboarding__actions--col">
        <button class="btn btn--primary btn--full btn--lg" onclick="OB.startChecklist()">체크리스트 시작</button>
        <button class="btn btn--secondary btn--full" onclick="OB.skipChecklist()">나중에 하기</button>
      </div>
    </div>
  </div>
</div>

<!-- ===== Checklist Page ===== -->
<div class="checklist-page" id="checklistPage">
  <div class="checklist__header">
    <button class="checklist__back" onclick="CL.close()" aria-label="뒤로가기">&#8592;</button>
    <div class="checklist__header-title" id="clTitle">소비자용 체크리스트</div>
  </div>
  <div class="checklist__progress-wrap">
    <div class="checklist__progress-bar"><div class="checklist__progress-fill" id="clProgress" style="width:0%"></div></div>
    <div class="checklist__counter" id="clCounter">1 / 20</div>
  </div>
  <div class="checklist__body" id="clBody">
    <div class="checklist__card" id="clCard">
      <div class="checklist__question" id="clQuestion"></div>
      <div class="checklist__hint" id="clHint"></div>
      <div class="checklist__points" id="clPoints"></div>
      <div class="checklist__buttons">
        <button class="btn btn--yes btn--lg" onclick="CL.answer(true)">예</button>
        <button class="btn btn--no btn--lg" onclick="CL.answer(false)">아니오</button>
      </div>
    </div>
  </div>
  <div class="checklist-result" id="clResult">
    <div class="result__gauge">
      <svg class="result__gauge-svg" viewBox="0 0 200 200">
        <circle class="result__gauge-bg" cx="100" cy="100" r="85"/>
        <circle class="result__gauge-fill" id="clGaugeFill" cx="100" cy="100" r="85"
          stroke-dasharray="534" stroke-dashoffset="534" stroke="var(--color-primary)"/>
      </svg>
      <div class="result__gauge-text">
        <div class="result__score" id="clScoreNum">0</div>
        <div class="result__score-label">총점</div>
      </div>
    </div>
    <div class="result__grade" id="clGrade"></div>
    <div class="result__message" id="clMessage"></div>
    <button class="btn btn--primary btn--full btn--lg" onclick="CL.finish()">앱 시작하기</button>
  </div>
</div>

<!-- ===== Main App ===== -->
<div class="app" id="app">
<div id="alarmBanner" class="alarm-banner" hidden>
  <div class="alarm-banner__msg">&mdash;</div>
  <div class="alarm-banner__actions">
    <button class="alarm-banner__action alarm-banner__action--primary">지금 실행</button>
    <button class="alarm-banner__action alarm-banner__action--ghost" onclick="Alarm.hideBanner()">잠시 후</button>
  </div>
</div>
  <header class="app__header">
    <div>
      <div class="app__header-title">3Balance diat</div>
      <div class="app__header-date" id="headerDate"></div>
      <div class="app__header-user" id="headerUser"></div>
    </div>
    <button class="app__header-badges" id="badgesBtn" onclick="App.switchTabById('tabJourney')" aria-label="나의 여정">&#127942;</button>
  </header>

  <main class="app__content">
    <!-- Tab 1: 대시보드 -->
    <div class="tab-page active" id="tabCare">
      <!-- Greeting Card -->
      <div class="card greeting-card visible">
        <div class="greeting-card__emoji" id="greetingEmoji">&#127749;</div>
        <div class="greeting-card__text">
          <div class="greeting-card__hello" id="greetingText">좋은 아침이에요</div>
          <div class="greeting-card__name" id="greetingName">님, 오늘도 건강한 하루 보내세요</div>
        </div>
      </div>

      <!-- Quick Log -->
      <section class="card quick-log">
        <div class="card__title"><span class="card__title-icon">&#9889;</span> 지금 한 번에 기록</div>
        <div class="quick-log__grid">
          <div class="quick-log__item quick-log__item--water" onclick="QuickLog.water()">
            <div class="quick-log__emoji">&#128167;</div>
            <div class="quick-log__label">물 한 컵</div>
            <div class="quick-log__sub" id="qlWaterSub">오늘 0컵</div>
            <div class="quick-log__step">
              <button type="button" class="quick-log__step-btn" onclick="event.stopPropagation(); QuickLog.unwater()" aria-label="물 한 컵 빼기">&minus;</button>
              <button type="button" class="quick-log__step-btn" onclick="event.stopPropagation(); QuickLog.water()" aria-label="물 한 컵 더하기">&plus;</button>
            </div>
          </div>
          <button type="button" class="quick-log__item" onclick="QuickLog.meal()">
            <div class="quick-log__emoji">&#127869;</div>
            <div class="quick-log__label" id="qlMealLabel">식사</div>
            <div class="quick-log__sub" id="qlMealSub">아직 기록 전</div>
          </button>
          <button type="button" class="quick-log__item" onclick="QuickLog.sesoom()">
            <div class="quick-log__emoji">&#129717;</div>
            <div class="quick-log__label">세숨 30초</div>
            <div class="quick-log__sub" id="qlSesoomSub">탭하면 시작</div>
          </button>
          <button type="button" class="quick-log__item" onclick="QuickLog.emotion()">
            <div class="quick-log__emoji">&#128157;</div>
            <div class="quick-log__label">지금 감정</div>
            <div class="quick-log__sub" id="qlEmoSub">&mdash;</div>
          </button>
        </div>
      </section>

      <!-- Today's Rx -->
      <section class="card rx-card" id="rxCard">
        <div class="card__title"><span class="card__title-icon">&#128220;</span> 오늘의 코칭 포인트</div>
        <div class="rx-card__text" id="rxText">&mdash;</div>
        <div class="rx-card__meta" id="rxMeta"></div>
        <div class="rx-card__actions">
          <button class="btn btn--primary btn--sm" onclick="Rx.done()">완료했어요</button>
          <button class="btn btn--sm" onclick="Rx.later()">다음에</button>
        </div>
      </section>

      <!-- Triple Ring -->
      <div class="card triple-ring visible">
        <div class="triple-ring__svg-wrap">
          <svg viewBox="0 0 220 220" width="220" height="220">
            <!-- Habit (outer) -->
            <circle cx="110" cy="110" r="100" fill="none" stroke="#E0F2F1" stroke-width="14"/>
            <circle id="ringHabit" cx="110" cy="110" r="100" fill="none" stroke="var(--color-habit)"
              stroke-width="14" stroke-linecap="round" stroke-dasharray="628" stroke-dashoffset="628"
              transform="rotate(-90 110 110)" style="transition: stroke-dashoffset 1.2s ease-out"/>
            <!-- Emotion (middle) -->
            <circle cx="110" cy="110" r="80" fill="none" stroke="#FCE4EC" stroke-width="14"/>
            <circle id="ringEmotion" cx="110" cy="110" r="80" fill="none" stroke="var(--color-emotion)"
              stroke-width="14" stroke-linecap="round" stroke-dasharray="502" stroke-dashoffset="502"
              transform="rotate(-90 110 110)" style="transition: stroke-dashoffset 1.2s ease-out"/>
            <!-- Brain (inner) -->
            <circle cx="110" cy="110" r="60" fill="none" stroke="#E8EAF6" stroke-width="14"/>
            <circle id="ringBrain" cx="110" cy="110" r="60" fill="none" stroke="var(--color-brain)"
              stroke-width="14" stroke-linecap="round" stroke-dasharray="377" stroke-dashoffset="377"
              transform="rotate(-90 110 110)" style="transition: stroke-dashoffset 1.2s ease-out"/>
          </svg>
          <div class="triple-ring__center">
            <div class="triple-ring__total" id="totalScore">0</div>
            <div class="triple-ring__total-label">종합 점수</div>
          </div>
        </div>
        <div class="triple-ring__legends">
          <div class="triple-ring__legend"><div class="triple-ring__legend-dot" style="background:var(--color-brain)"></div> 뇌 <span id="brainScore">0</span></div>
          <div class="triple-ring__legend"><div class="triple-ring__legend-dot" style="background:var(--color-emotion)"></div> 감정 <span id="emotionScore">0</span></div>
          <div class="triple-ring__legend"><div class="triple-ring__legend-dot" style="background:var(--color-habit)"></div> 습관 <span id="habitScore">0</span></div>
        </div>
      </div>

      <!-- Sesoom Card -->
      <div class="card sesoom-card">
        <div class="card__title"><span class="card__title-icon">&#128161;</span> 오늘의 세숨(세 번 숨고르기) 3질문</div>
        <div class="sesoom-card__questions">
          <div class="sesoom-card__q">
            <div class="sesoom-card__q-num sesoom-card__q-num--1">1</div>
            <span>지금 진짜 배고픈가?</span>
            <div class="sesoom-card__q-check"><div class="sesoom-check" data-idx="0" onclick="App.toggleSesoom(this)"></div></div>
          </div>
          <div class="sesoom-card__q">
            <div class="sesoom-card__q-num sesoom-card__q-num--2">2</div>
            <span>감정 때문에 먹으려는 건 아닌가?</span>
            <div class="sesoom-card__q-check"><div class="sesoom-check" data-idx="1" onclick="App.toggleSesoom(this)"></div></div>
          </div>
          <div class="sesoom-card__q">
            <div class="sesoom-card__q-num sesoom-card__q-num--3">3</div>
            <span>이 음식이 내 몸에 어떤 영향을 줄까?</span>
            <div class="sesoom-card__q-check"><div class="sesoom-check" data-idx="2" onclick="App.toggleSesoom(this)"></div></div>
          </div>
        </div>
      </div>

      <!-- Daily Summary -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128200;</span> 오늘의 기록</div>
        <div class="daily-summary">
          <div class="daily-summary__item">
            <div class="daily-summary__icon">&#9878;&#65039;</div>
            <div class="daily-summary__value" id="todayWeight">--</div>
            <div class="daily-summary__label">체중(kg)</div>
          </div>
          <div class="daily-summary__item">
            <div class="daily-summary__icon">&#128167;</div>
            <div class="daily-summary__value" id="todayWater">0잔</div>
            <div class="daily-summary__label">수분</div>
          </div>
          <div class="daily-summary__item">
            <div class="daily-summary__icon">&#128164;</div>
            <div class="daily-summary__value" id="todaySleep">--</div>
            <div class="daily-summary__label">수면</div>
          </div>
          <div class="daily-summary__item">
            <div class="daily-summary__icon">&#127939;</div>
            <div class="daily-summary__value" id="todayExercise">--</div>
            <div class="daily-summary__label">운동(분)</div>
          </div>
        </div>
      </div>

      <!-- Weekly Trend -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128202;</span> 주간 트렌드</div>
        <div class="weekly-chart" id="weeklyChart"></div>
      </div>

      <!-- Streak -->
      <div class="card streak-card">
        <div>
          <div class="streak__number" id="streakNum">0</div>
          <div class="streak__label">일 연속 기록 중</div>
        </div>
        <div class="streak__fire">&#128293;</div>
      </div>

      <!-- Daily Life Button -->
      <button class="btn btn--primary btn--full btn--lg" onclick="DailyLife.open()" style="margin-top:8px">
        &#128221; 데일리라이프 일지 작성
      </button>
    </div>

    <!-- Tab 2: 클린라이프 -->
    <div class="tab-page" id="tabMed">
      <!-- Clean System -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#127807;</span> 클린시스템 체크</div>
        <div class="clean-system" id="cleanSystem">
          <div class="clean-system__item"><div class="clean-check" onclick="Med.toggleClean(this)" data-idx="0">&#10003;</div> 채소 70% 이상 섭취</div>
          <div class="clean-system__item"><div class="clean-check" onclick="Med.toggleClean(this)" data-idx="1">&#10003;</div> 과일 30% 이하 섭취</div>
          <div class="clean-system__item"><div class="clean-check" onclick="Med.toggleClean(this)" data-idx="2">&#10003;</div> 견과류 섭취</div>
          <div class="clean-system__item"><div class="clean-check" onclick="Med.toggleClean(this)" data-idx="3">&#10003;</div> 식물성 단백질 섭취</div>
          <div class="clean-system__item"><div class="clean-check" onclick="Med.toggleClean(this)" data-idx="4">&#10003;</div> 식후 2시간 대기</div>
        </div>
        <button class="btn btn--sm btn--outline" onclick="Med.toggleGuide()" style="margin-top:12px;width:100%">클린시스템 상세 가이드</button>
        <div class="clean-guide" id="cleanGuide">
          <p><strong>채소 70% 원칙:</strong> 식사의 70%를 비전분 채소로 구성합니다. 브로콜리, 시금치, 양배추, 오이 등 다양한 채소를 활용하세요.</p>
          <p><strong>과일 30% 원칙:</strong> 과일은 식사의 30% 이내로, 당분이 낮은 베리류나 사과 등을 소량씩 섭취합니다.</p>
          <p><strong>견과류:</strong> 아몬드, 호두, 캐슈넛 등 하루 한 줌(20~30g)을 간식이나 식사에 포함합니다.</p>
          <p><strong>식물성 단백질:</strong> 두부, 콩, 렌틸콩, 템페 등으로 단백질을 보충합니다.</p>
          <p><strong>식후 2시간 대기:</strong> 식사 후 최소 2시간은 추가 음식 섭취를 피하고, 가벼운 산책을 권장합니다.</p>
        </div>
      </div>

      <!-- Heatmap -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128197;</span> 주간 클린 실천률</div>
        <div class="heatmap" id="medHeatmap"></div>
      </div>

      <!-- 식사 퀵 기록 -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#127858;</span> 식사 퀵 기록</div>
        <div class="meal-quick" id="mealQuick">
          <div class="meal-quick__row">
            <span class="meal-quick__label">아침</span>
            <div class="meal-quick__check" onclick="Med.toggleMealQuick(this)" data-meal="breakfast">&#10003;</div>
            <input type="text" class="meal-quick__memo" id="mqBreakfast" placeholder="한줄 메모" maxlength="50">
          </div>
          <div class="meal-quick__row">
            <span class="meal-quick__label">점심</span>
            <div class="meal-quick__check" onclick="Med.toggleMealQuick(this)" data-meal="lunch">&#10003;</div>
            <input type="text" class="meal-quick__memo" id="mqLunch" placeholder="한줄 메모" maxlength="50">
          </div>
          <div class="meal-quick__row">
            <span class="meal-quick__label">저녁</span>
            <div class="meal-quick__check" onclick="Med.toggleMealQuick(this)" data-meal="dinner">&#10003;</div>
            <input type="text" class="meal-quick__memo" id="mqDinner" placeholder="한줄 메모" maxlength="50">
          </div>
        </div>
        <button class="btn btn--sm btn--primary btn--full" onclick="Med.saveMealQuick()" style="margin-top:12px">식사 기록 저장</button>
      </div>
    </div>

    <!-- Tab 3: 하트코칭 -->
    <div class="tab-page" id="tabHeart">
      <!-- Breathing -->
      <div class="card breathing">
        <div class="breathing__circle"><div class="breathing__inner"></div></div>
        <div class="breathing__text" id="breathText">호흡에 집중하세요</div>
        <div class="breathing__phase" id="breathPhase">4초 들숨 - 4초 유지 - 4초 날숨</div>
      </div>

      <!-- HeartCoach Today -->
      <section class="card heartcoach-today">
        <div class="card__title"><span class="card__title-icon">&#128151;</span> 오늘의 하트코칭</div>
        <ol class="hc-five" id="hcFive">
          <li data-k="emotion" data-label="💗 오늘 감정"><span class="hc-five__txt">&mdash;</span></li>
          <li data-k="collapse" data-label="🌱 무너진 장면"><span class="hc-five__txt">&mdash;</span></li>
          <li data-k="pattern" data-label="🔁 반복되는 패턴"><span class="hc-five__txt">&mdash;</span></li>
          <li data-k="mealChange" data-label="🍽 식사에서 바꿀 한 가지"><span class="hc-five__txt">&mdash;</span></li>
          <li data-k="rx" data-label="✨ 오늘의 코칭 포인트"><span class="hc-five__txt">&mdash;</span></li>
        </ol>
        <div class="hc-five__empty" id="hcEmpty" hidden>오늘 첫 기록을 남겨주세요. 한 컵의 물부터 괜찮아요.</div>
        <div class="solution-suggest" id="solutionLine" hidden>
          <div class="solution-suggest__line">&mdash;</div>
        </div>
      </section>

      <!-- Phase 2: 세숨 3종 -->
      <section class="card sesoom-three">
        <div class="card__title"><span class="card__title-icon">&#129717;</span> 세숨 3종 · 멈춤 도구</div>
        <div class="sesoom-three__grid">
          <button class="sesoom-three__btn" onclick="Sesoom.pickDuration('meal')">
            <div class="sesoom-three__icon">&#127869;</div>
            <div class="sesoom-three__name">세숨식사법</div>
            <div class="sesoom-three__sub">먹기 전 멈춤</div>
          </button>
          <button class="sesoom-three__btn" onclick="Sesoom.pickDuration('emotion')">
            <div class="sesoom-three__icon">&#128157;</div>
            <div class="sesoom-three__name">세숨감정법</div>
            <div class="sesoom-three__sub">감정 한 호흡</div>
          </button>
          <button class="sesoom-three__btn" onclick="Sesoom.pickDuration('spirit')">
            <div class="sesoom-three__icon">&#129517;</div>
            <div class="sesoom-three__name">세숨정신법</div>
            <div class="sesoom-three__sub">방향 다시</div>
          </button>
        </div>
      </section>

      <!-- Emotion Check -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128156;</span> 지금 나의 감정</div>
        <div class="emotion-check" id="emotionCheck">
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="happy"><span>&#128522;</span><span class="emotion-btn__label">행복</span></div>
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="calm"><span>&#128524;</span><span class="emotion-btn__label">평온</span></div>
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="anxious"><span>&#128552;</span><span class="emotion-btn__label">불안</span></div>
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="sad"><span>&#128546;</span><span class="emotion-btn__label">슬픔</span></div>
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="angry"><span>&#128544;</span><span class="emotion-btn__label">분노</span></div>
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="tired"><span>&#128553;</span><span class="emotion-btn__label">피곤</span></div>
          <div class="emotion-btn" onclick="Heart.selectEmotion(this)" data-emotion="grateful"><span>&#129392;</span><span class="emotion-btn__label">감사</span></div>
        </div>
      </div>

      <!-- 4 Step Process -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128260;</span> 감정 4단계 프로세스</div>
        <div class="four-step">
          <div class="four-step__step active" data-step="1" onclick="Heart.setStep(1)">1. 인식</div>
          <div class="four-step__step" data-step="2" onclick="Heart.setStep(2)">2. 원인</div>
          <div class="four-step__step" data-step="3" onclick="Heart.setStep(3)">3. 패턴</div>
          <div class="four-step__step" data-step="4" onclick="Heart.setStep(4)">4. 재설계</div>
        </div>
        <div style="margin-top:12px">
          <textarea class="diary-textarea" id="fourStepInput" placeholder="지금 느끼는 감정을 자유롭게 적어보세요..." rows="3"></textarea>
          <button class="btn btn--sm btn--emotion" onclick="Heart.saveFourStep()" style="margin-top:8px;width:100%">기록 저장</button>
        </div>
      </div>

      <!-- Heart Q&A -->
      <div class="card">
        <div class="card__title" style="display:flex;align-items:center;justify-content:space-between">
          <span><span class="card__title-icon">&#128172;</span> 하트코칭 Q&A</span>
          <button type="button" class="hqa-toggle" id="hqaToggle" onclick="var l=document.getElementById('heartQA');var b=this;if(l.classList.contains('hqa-hidden')){l.classList.remove('hqa-hidden');b.textContent='접기';}else{l.classList.add('hqa-hidden');b.textContent='Q&A 보기';}">Q&A 보기</button>
        </div>
        <div class="heart-qa hqa-hidden" id="heartQA"></div>
      </div>

      <!-- Emotion Pattern -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128202;</span> 이번 주 감정 패턴</div>
        <div class="emotion-pattern" id="emotionPattern"></div>
        <div style="text-align:center;margin-top:8px;font-size:0.8rem;color:var(--color-text-secondary)" id="topEmotion"></div>
      </div>
    </div>

    <!-- Tab 4: 나의 여정 -->
    <div class="tab-page" id="tabJourney">
      <section class="card alarm-card">
        <div class="card__title"><span class="card__title-icon">&#128276;</span> 알람</div>
        <div class="alarm-card__status" id="alarmCardStatus">알람이 아직 설정되지 않았어요</div>
        <button class="btn btn--primary btn--sm" onclick="Alarm.openSettings()" style="margin-top:10px">알람 설정</button>
      </section>
      <!-- 월간 캘린더 -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128197;</span> 월간 캘린더</div>
        <div class="calendar" id="journeyCalendar">
          <div class="calendar__header">
            <button class="calendar__nav" onclick="Journey.prevMonth()" aria-label="이전 달">&#9664;</button>
            <div class="calendar__month" id="calendarMonth"></div>
            <button class="calendar__nav" onclick="Journey.nextMonth()" aria-label="다음 달">&#9654;</button>
          </div>
          <div class="calendar__grid" id="calendarGrid"></div>
        </div>
        <div id="daySummary"></div>
      </div>

      <!-- 누적 통계 -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128202;</span> 누적 통계</div>
        <div class="stats-grid" id="statsGrid">
          <div class="stat-card"><div class="stat-card__number" id="statTotalDays">0</div><div class="stat-card__label">총 기록일</div></div>
          <div class="stat-card"><div class="stat-card__number" id="statMaxStreak">0</div><div class="stat-card__label">최장 연속 기록</div></div>
          <div class="stat-card"><div class="stat-card__number" id="statCleanDays">0</div><div class="stat-card__label">클린 달성일</div></div>
          <div class="stat-card"><div class="stat-card__number" id="statSesoomDays">0</div><div class="stat-card__label">세숨 달성일</div></div>
        </div>
      </div>

      <!-- 3축 점수 추이 차트 -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#128200;</span> 7일 3축 점수 추이</div>
        <div class="trend-chart">
          <svg id="trendChartSvg" class="trend-chart__svg" viewBox="0 0 400 160" preserveAspectRatio="none"></svg>
        </div>
        <div style="display:flex;gap:16px;justify-content:center;margin-top:8px;font-size:0.75rem">
          <span style="color:var(--color-brain)">&#9679; 뇌</span>
          <span style="color:var(--color-emotion)">&#9679; 감정</span>
          <span style="color:var(--color-habit)">&#9679; 습관</span>
        </div>
      </div>

      <!-- 뱃지 컬렉션 -->
      <div class="card">
        <div class="card__title"><span class="card__title-icon">&#127942;</span> 뱃지 컬렉션</div>
        <div class="badge-grid-inline" id="badgeGridInline"></div>
      </div>
    </div>
  </main>

  <!-- FAB: 일지 작성 플로팅 버튼 -->
  <button class="fab" id="fabDailyLog" onclick="DailyLife.open()" aria-label="일지 작성">
    <span>&#9998;</span>
  </button>

  <!-- Tab Bar -->
  <nav class="tab-bar" role="tablist">
    <button class="tab-bar__item active" data-tab="tabCare" onclick="App.switchTab(this)" role="tab" aria-label="대시보드">
      <span class="tab-bar__icon">&#127919;</span> 대시보드
    </button>
    <button class="tab-bar__item" data-tab="tabMed" onclick="App.switchTab(this)" role="tab" aria-label="클린라이프">
      <span class="tab-bar__icon">&#127807;</span> 클린라이프
    </button>
    <button class="tab-bar__item" data-tab="tabHeart" onclick="App.switchTab(this)" role="tab" aria-label="하트코칭">
      <span class="tab-bar__icon">&#128156;</span> 하트코칭
    </button>
    <button class="tab-bar__item" data-tab="tabJourney" onclick="App.switchTab(this)" role="tab" aria-label="나의 여정">
      <span class="tab-bar__icon">&#127942;</span> 나의 여정
    </button>
  </nav>
</div>

<!-- ===== Daily Life Sub Page ===== -->
<div class="sub-page" id="dailyLifePage">
  <div class="sub-page__header">
    <button class="sub-page__back" onclick="DailyLife.close()" aria-label="뒤로가기">&#8592;</button>
    <div class="sub-page__title">데일리라이프 일지</div>
    <button class="sub-page__save" onclick="DailyLife.save()">저장</button>
  </div>
  <div class="sub-page__body">
    <!-- 모드 선택 -->
    <div class="mode-toggle">
      <button class="mode-toggle__btn mode-toggle__btn--active" id="modeQuick" onclick="DailyLife.setMode('quick')">빠른 기록</button>
      <button class="mode-toggle__btn" id="modeFull" onclick="DailyLife.setMode('full')">전체 기록</button>
    </div>
    <!-- 체중 -->
    <div class="section">
      <div class="section__title">&#9878;&#65039; 체중 기록</div>
      <div class="form-group__row">
        <div class="form-group"><label class="form-group__label">공복 체중 (kg)</label><input type="number" class="form-group__input" id="dlWeightMorning" step="0.1" placeholder="예: 65.5"></div>
        <div class="form-group"><label class="form-group__label">취침 전 체중 (kg)</label><input type="number" class="form-group__input" id="dlWeightNight" step="0.1" placeholder="예: 66.0"></div>
      </div>
    </div>

    <!-- 식사 -->
    <div class="section">
      <div class="section__title">&#127858; 식사 기록</div>
      <div class="meal-input"><span class="meal-input__label">아침</span><textarea class="meal-input__textarea" id="dlMealBreak" placeholder="아침 식사 내용을 입력하세요"></textarea></div>
      <div class="meal-input"><span class="meal-input__label">점심</span><textarea class="meal-input__textarea" id="dlMealLunch" placeholder="점심 식사 내용을 입력하세요"></textarea></div>
      <div class="meal-input"><span class="meal-input__label">저녁</span><textarea class="meal-input__textarea" id="dlMealDinner" placeholder="저녁 식사 내용을 입력하세요"></textarea></div>
      <div class="meal-input"><span class="meal-input__label">간식</span><textarea class="meal-input__textarea" id="dlMealSnack" placeholder="간식 내용을 입력하세요"></textarea></div>
    </div>

    <!-- 수분 -->
    <div class="section">
      <div class="section__title">&#128167; 수분 섭취 (<span id="waterCount">0</span>/8잔)</div>
      <div class="water-cups" id="waterCups"></div>
    </div>

    <!-- 수면 -->
    <div class="section">
      <div class="section__title">&#128164; 수면</div>
      <div class="form-group__row">
        <div class="form-group"><label class="form-group__label">취침 시간</label><input type="time" class="form-group__input" id="dlSleepStart" value="23:00"></div>
        <div class="form-group"><label class="form-group__label">기상 시간</label><input type="time" class="form-group__input" id="dlSleepEnd" value="07:00"></div>
      </div>
    </div>

    <!-- 운동 -->
    <div class="section">
      <div class="section__title">&#127939; 운동</div>
      <div class="form-group__row">
        <div class="form-group"><label class="form-group__label">운동 종류</label><input type="text" class="form-group__input" id="dlExType" placeholder="예: 걷기, 요가"></div>
        <div class="form-group"><label class="form-group__label">시간 (분)</label><input type="number" class="form-group__input" id="dlExTime" placeholder="30" min="0"></div>
      </div>
    </div>

    <!-- 감정일기 -->
    <div class="section section--extra">
      <div class="section__title">&#128156; 감정일기</div>
      <textarea class="diary-textarea" id="dlEmotionDiary" placeholder="오늘 하루 느낀 감정을 자유롭게 적어보세요..."></textarea>
    </div>

    <!-- 인식일기 -->
    <div class="section section--extra">
      <div class="section__title">&#129504; 인식일기</div>
      <textarea class="diary-textarea" id="dlAwareDiary" placeholder="오늘 새롭게 인식한 것, 배운 것을 적어보세요..."></textarea>
    </div>

    <!-- 감사일기 -->
    <div class="section section--extra">
      <div class="section__title">&#128591; 감사일기</div>
      <textarea class="diary-textarea" id="dlGratitude" placeholder="오늘 감사한 것 3가지를 적어보세요..."></textarea>
    </div>

    <!-- 타인칭찬 -->
    <div class="section section--extra">
      <div class="section__title">&#128079; 타인 칭찬</div>
      <textarea class="diary-textarea" id="dlPraise" placeholder="오늘 칭찬하고 싶은 사람과 그 이유를 적어보세요..."></textarea>
    </div>

    <!-- 잘한 점 / 아쉬운 점 -->
    <div class="section section--extra">
      <div class="section__title">&#11088; 잘한 점</div>
      <textarea class="diary-textarea" id="dlGood" placeholder="오늘 잘한 점을 적어보세요..."></textarea>
    </div>
    <div class="section section--extra">
      <div class="section__title">&#128172; 아쉬운 점</div>
      <textarea class="diary-textarea" id="dlImprove" placeholder="아쉬운 점과 개선 방법을 적어보세요..."></textarea>
    </div>

    <button class="btn btn--primary btn--full btn--lg" onclick="DailyLife.save()" style="margin-top:8px">일지 저장하기</button>
  </div>
</div>

<!-- Badge Popup -->
<div class="badge-popup" id="badgePopup">
  <div class="badge-popup__particles" id="badgeParticles"></div>
  <div class="badge-popup__icon" id="badgePopupIcon"></div>
  <div class="badge-popup__title" id="badgePopupTitle"></div>
  <div class="badge-popup__desc" id="badgePopupDesc"></div>
</div>

<!-- Toast -->
<div class="toast" id="toast"></div>

<!-- Heart Coach Chatbot (in-app overlay) -->
<style>
.hc-fab{position:fixed;bottom:calc(24px + var(--tab-height, 64px));right:24px;z-index:9500;width:56px;height:56px;border-radius:50%;border:none;background:linear-gradient(135deg,#FF7A7A 0%,#FF5555 100%);color:#fff;font-size:1.6rem;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(255,85,85,0.3);transition:transform .18s ease, box-shadow .18s ease}
.hc-fab:hover{transform:scale(1.1);box-shadow:0 6px 22px rgba(255,85,85,0.4)}
.hc-fab:active{transform:scale(.96)}
@media (prefers-reduced-motion: reduce){ .hc-fab{transition:none} .hc-fab:hover{transform:none} }
.hc-overlay{position:fixed;inset:0;z-index:9700;background:rgba(20,10,18,.35);display:none;align-items:stretch;justify-content:center;animation:hcFade .18s ease}
.hc-overlay.is-open{display:flex}
@keyframes hcFade{from{opacity:0}to{opacity:1}}
.hc-app{width:100%;max-width:520px;min-height:100%;display:flex;flex-direction:column;background:linear-gradient(180deg,#FFF9F5 0%,#FFF0F0 100%);color:#2D2D2D;font-family:'Noto Sans KR',-apple-system,BlinkMacSystemFont,sans-serif}
.hc-hdr{position:sticky;top:0;z-index:2;padding:14px 16px;background:rgba(255,249,245,.92);backdrop-filter:saturate(180%) blur(14px);-webkit-backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid rgba(255,122,122,.12);display:flex;align-items:center;gap:10px}
.hc-hdr__icon{font-size:1.5rem}
.hc-hdr__ttl{flex:1;min-width:0}
.hc-hdr__ttl h1{font-size:1rem;font-weight:800;color:#D23F4C;letter-spacing:-.3px}
.hc-hdr__ttl p{font-size:.7rem;color:#A8727A;margin-top:1px}
.hc-hdr__btn{width:36px;height:36px;border-radius:50%;background:#fff;border:1px solid rgba(255,122,122,.2);color:#D23F4C;font-size:.95rem;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.hc-hdr__btn:active{transform:scale(.94)}
.hc-msgs{flex:1;overflow-y:auto;padding:16px 14px 6px;display:flex;flex-direction:column;gap:9px;scroll-behavior:smooth;min-height:0}
.hc-msg{max-width:86%;padding:10px 13px;border-radius:16px;font-size:.92rem;line-height:1.6;white-space:pre-wrap;word-break:break-word}
.hc-msg--coach{align-self:flex-start;background:#fff;color:#2D2D2D;border:1px solid rgba(255,122,122,.1);border-bottom-left-radius:6px;box-shadow:0 2px 10px rgba(255,122,122,.06)}
.hc-msg--user{align-self:flex-end;color:#fff;background:linear-gradient(135deg,#FF7A7A 0%,#FF5555 100%);border-bottom-right-radius:6px;box-shadow:0 4px 14px rgba(255,85,85,.25)}
.hc-msg--collapsible .hc-msg__head{display:inline}
.hc-msg--collapsible .hc-msg__tail{display:inline}
.hc-msg--collapsible.is-collapsed .hc-msg__tail{display:none}
.hc-msg--collapsible.is-collapsed .hc-msg__ellipsis{display:inline}
.hc-msg--collapsible:not(.is-collapsed) .hc-msg__ellipsis{display:none}
.hc-msg__more{display:block;margin-top:8px;padding:5px 12px;border-radius:999px;border:1px solid rgba(255,122,122,.25);background:rgba(255,122,122,.06);color:#D23F4C;font-size:.78rem;font-weight:600;cursor:pointer;font-family:inherit}
.hc-msg__more:active{transform:scale(.96)}
.hc-typing{align-self:flex-start;background:#fff;border:1px solid rgba(255,122,122,.1);padding:11px 15px;border-radius:16px;border-bottom-left-radius:6px;display:inline-flex;gap:5px}
.hc-typing span{width:7px;height:7px;border-radius:50%;background:#FF9A9A;animation:hcDot 1.2s infinite ease-in-out both}
.hc-typing span:nth-child(2){animation-delay:.18s}
.hc-typing span:nth-child(3){animation-delay:.36s}
@keyframes hcDot{0%,80%,100%{transform:scale(.6);opacity:.4}40%{transform:scale(1);opacity:1}}
.hc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:6px 14px 2px}
.hc-chip{padding:7px 12px;border-radius:999px;font-size:.76rem;font-weight:500;background:#fff;color:#D23F4C;border:1px solid rgba(255,122,122,.25);cursor:pointer}
.hc-chip:active{transform:scale(.96);background:#FFF0F0}
.hc-input{padding:8px 12px 14px;background:rgba(255,249,245,.95);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(255,122,122,.12);display:flex;gap:8px;align-items:flex-end;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}
.hc-input__box{flex:1;min-height:44px;max-height:120px;padding:11px 14px;border-radius:22px;border:1px solid rgba(255,122,122,.25);background:#fff;color:#2D2D2D;font-size:.95rem;line-height:1.4;resize:none;outline:none;font-family:inherit}
.hc-input__box:focus{border-color:#FF7A7A;box-shadow:0 0 0 3px rgba(255,122,122,.12)}
.hc-send{width:44px;height:44px;border-radius:14px;flex-shrink:0;background:linear-gradient(135deg,#FF7A7A 0%,#FF5555 100%);color:#fff;font-size:1.2rem;font-weight:700;border:none;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(255,85,85,.3);cursor:pointer}
.hc-send:active{transform:scale(.94)}
.hc-foot{text-align:center;padding:6px 14px 12px;font-size:.66rem;color:#B88A92}
.hc-panel{position:fixed;inset:0;z-index:9800;display:none;background:rgba(40,20,28,.45);backdrop-filter:blur(4px);align-items:flex-end;justify-content:center}
.hc-panel.is-open{display:flex}
.hc-panel__card{width:100%;max-width:520px;max-height:86vh;overflow-y:auto;background:#fff;border-radius:22px 22px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom,0px));animation:hcSlide .26s ease}
@keyframes hcSlide{from{transform:translateY(28px);opacity:0}to{transform:translateY(0);opacity:1}}
.hc-panel__hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.hc-panel__hdr h2{font-size:1rem;font-weight:800;color:#2D2D2D}
.hc-panel__close{font-size:1.4rem;color:#999;width:32px;height:32px;display:flex;align-items:center;justify-content:center;background:none;border:none;cursor:pointer}
.hc-field{margin-bottom:12px}
.hc-field__lbl{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.hc-field__lbl span{font-size:.82rem;font-weight:600;color:#2D2D2D}
.hc-field input[type=text],.hc-field input[type=password],.hc-field textarea{width:100%;padding:10px 12px;border-radius:10px;border:1px solid #EEDADA;background:#FFFAF7;font-size:.88rem;color:#2D2D2D;font-family:inherit}
.hc-field textarea{min-height:110px;line-height:1.5;resize:vertical}
.hc-switch{position:relative;width:42px;height:24px;border-radius:999px;background:#E8D2D2;transition:background .2s;border:none;cursor:pointer;padding:0}
.hc-switch::after{content:'';position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.hc-switch.is-on{background:linear-gradient(135deg,#FF7A7A,#FF5555)}
.hc-switch.is-on::after{transform:translateX(18px)}
.hc-note{font-size:.7rem;color:#A8727A;line-height:1.55;margin-top:6px}
.hc-method{background:linear-gradient(135deg,#FFF7F5,#FFF0F0);border:1px solid rgba(255,122,122,.18);border-radius:14px;padding:12px 14px;margin-bottom:8px}
.hc-method h3{font-size:.9rem;font-weight:700;color:#D23F4C;margin-bottom:3px}
.hc-method p{font-size:.78rem;color:#6A5258;line-height:1.6}
.hc-btn-primary{width:100%;padding:12px;border-radius:12px;min-height:44px;background:linear-gradient(135deg,#FF7A7A,#FF5555);color:#fff;font-weight:700;font-size:.92rem;box-shadow:0 4px 14px rgba(255,85,85,.25);border:none;cursor:pointer;font-family:inherit}
</style>

<button type="button" class="hc-fab" id="hcFab" aria-label="하트코치 챗봇 열기" title="하트코치">❤️</button>

<div class="hc-overlay" id="hcOverlay" role="dialog" aria-modal="true" aria-label="하트코치">
  <div class="hc-app">
    <header class="hc-hdr">
      <div class="hc-hdr__icon">❤️</div>
      <div class="hc-hdr__ttl">
        <h1>하트코치</h1>
        <p>3발란스 하트코칭 AI</p>
      </div>
      <button class="hc-hdr__btn" id="hcBookBtn" aria-label="학습된 방법론">📖</button>
      <button class="hc-hdr__btn" id="hcSetBtn" aria-label="설정">⚙️</button>
      <button class="hc-hdr__btn" id="hcCloseBtn" aria-label="닫기">✕</button>
    </header>
    <main class="hc-msgs" id="hcMsgs" aria-live="polite"></main>
    <div class="hc-chips" id="hcChips"></div>
    <form class="hc-input" id="hcForm" autocomplete="off">
      <textarea class="hc-input__box" id="hcInput" rows="1" placeholder="하트코치에게 물어보세요..." aria-label="메시지 입력"></textarea>
      <button type="submit" class="hc-send" id="hcSend" aria-label="전송">↑</button>
    </form>
    <div class="hc-foot">3발란스 하트코칭 AI · 2~6기 코칭 데이터 학습</div>
  </div>

  <div class="hc-panel" id="hcSetPanel">
    <div class="hc-panel__card">
      <div class="hc-panel__hdr"><h2>⚙️ 설정</h2><button class="hc-panel__close" data-close="hcSetPanel">&times;</button></div>
      <div class="hc-field">
        <div class="hc-field__lbl"><span>Anthropic API 키</span></div>
        <input type="password" id="hcApiKey" placeholder="sk-ant-..." />
        <div class="hc-note">로컬 테스트용. 배포 시에는 프록시 서버로 교체하세요.</div>
      </div>
      <div class="hc-note" style="padding:10px 12px;border-radius:10px;background:#FFF7F5;border:1px solid #F3DADA;">
        하트코치는 오늘 작성한 <b>데일리라이프 일지</b>를 자동으로 읽어 답합니다.<br>
        아직 일지가 비어 있으면 이름만 기준으로 답해요.
      </div>
      <button class="hc-btn-primary" id="hcSaveBtn" style="margin-top:14px">저장</button>
    </div>
  </div>

  <div class="hc-panel" id="hcBookPanel">
    <div class="hc-panel__card">
      <div class="hc-panel__hdr"><h2>📖 학습된 방법론</h2><button class="hc-panel__close" data-close="hcBookPanel">&times;</button></div>
      <div id="hcMethodList"></div>
    </div>
  </div>
</div>
`;
const APP_SCRIPT = `/* ===================================================================
   3Balance App - Complete JavaScript
   =================================================================== */

// ===== Utility =====
const $ = id => document.getElementById(id);
const today = () => new Date().toISOString().slice(0, 10);
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem('3b_' + k)); } catch { return null; } },
  set(k, v) { localStorage.setItem('3b_' + k, JSON.stringify(v)); }
};

// ===== Phase 1: Copy / QuickLog / Rx / HeartCoach =====
const Copy = {
  map: {
    "실패":"다음 기회","미달":"여유 있음","부족":"조금 더 있으면 좋아요",
    "잘못":"살짝 어긋난","못했":"아직 못 만난","낮습니다":"올라올 수 있어요",
    "기준 아래":"회복 구간","낙제":"다시 걷는 중","안 됨":"천천히 가는 중","에러":"잠깐 멈춤",
    "피로":"쉼이 필요한","약한 고리":"오늘의 쉼표","흔들린":"움직인"
  },
  safe(t){ let s = String(t == null ? "" : t); for (const k in this.map) s = s.split(k).join(this.map[k]); return s; }
};

function qlToast(msg){
  let t = document.getElementById('qlToast');
  if(!t){ t = document.createElement('div'); t.id='qlToast'; t.className='ql-toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('ql-toast--show');
  clearTimeout(t._tid); t._tid = setTimeout(()=>t.classList.remove('ql-toast--show'), 1600);
}

function showDiaryCoachToast(){
  var t = document.getElementById('qlToastAction');
  if (!t) {
    t = document.createElement('div');
    t.id = 'qlToastAction';
    t.className = 'ql-toast ql-toast--action';
    t.setAttribute('role', 'button');
    t.setAttribute('tabindex', '0');
    t.setAttribute('aria-label', '오늘의 일지로 하트코칭 받기');
    document.body.appendChild(t);
  }
  t.innerHTML = '<span>오늘 하루를 읽어드릴까요?</span><span class="ql-toast__chip">코칭 받기 →</span>';
  t.onclick = function(){
    t.classList.remove('ql-toast--show');
    if (typeof window.hcCoachFromDiary === 'function') window.hcCoachFromDiary();
  };
  t.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.onclick(); } };
  t.classList.add('ql-toast--show');
  clearTimeout(t._tid);
  t._tid = setTimeout(function(){ t.classList.remove('ql-toast--show'); }, 8000);
}

const QuickLog = {
  _k(){ return 'day_' + today(); },
  _td(){ return LS.get(this._k()) || {}; },
  _save(td){ LS.set(this._k(), td); },
  _slot(){ const h=new Date().getHours(); return h<10?'아침':h<14?'점심':h<18?'간식':'저녁'; },
  render(){
    const td = this._td();
    const ws = document.getElementById('qlWaterSub'); if(ws) ws.textContent = '오늘 ' + (td.water||0) + '컵';
    const slot = this._slot();
    const ml = document.getElementById('qlMealLabel'); if(ml) ml.textContent = slot;
    const ms = (td.quickMeals||[]).filter(m=>m.slot===slot);
    const msSub = document.getElementById('qlMealSub'); if(msSub) msSub.textContent = ms.length ? ('기록됨 ' + ms.length) : '아직 기록 전';
    const es = (td.quickEmotion||[]);
    const eSub = document.getElementById('qlEmoSub'); if(eSub) eSub.textContent = es.length ? es[es.length-1].emo : '—';
    const ss = document.getElementById('qlSesoomSub'); if(ss) ss.textContent = (td.sesoomCount||0) ? (td.sesoomCount + '회') : '탭하면 시작';
  },
  water(){
    const td = this._td(); td.water = (td.water||0) + 1; this._save(td);
    qlToast(Copy.safe('한 컵 기록했어요'));
    this.render(); if(typeof Rx!=='undefined') Rx.render(); if(typeof HeartCoach!=='undefined') HeartCoach.render();
  },
  unwater(){
    const td = this._td(); const cur = td.water||0; if(cur<=0){ qlToast(Copy.safe('아직 기록이 없어요')); return; }
    td.water = cur - 1; this._save(td);
    qlToast(Copy.safe('한 컵 되돌렸어요'));
    this.render(); if(typeof Rx!=='undefined') Rx.render(); if(typeof HeartCoach!=='undefined') HeartCoach.render();
  },
  meal(){
    const slot = this._slot();
    const text = prompt(slot + '에 뭘 드셨어요? (간단히 한 줄)');
    if(!text) return;
    const emo = prompt('식사 후 기분 이모지 (예: 😊) — 생략 가능') || '';
    const td = this._td(); td.quickMeals = td.quickMeals || [];
    td.quickMeals.push({slot, text, emo, ts: Date.now()});
    this._save(td);
    qlToast(Copy.safe('잘 드셨어요'));
    this.render(); if(typeof Rx!=='undefined') Rx.render(); if(typeof HeartCoach!=='undefined') HeartCoach.render();
  },
  sesoom(){
    const modal = document.createElement('div'); modal.className = 'ql-modal';
    modal.innerHTML = '<div class="ql-modal__card"><div class="ql-modal__title">세숨 30초</div><div class="ql-modal__timer" id="qlSesTimer">30</div><div class="ql-modal__hint">천천히 들이마시고 내쉬세요</div><button class="btn btn--primary" id="qlSesClose">닫기</button></div>';
    document.body.appendChild(modal);
    let n = 30;
    const self = this;
    const iv = setInterval(function(){
      n--;
      const el = document.getElementById('qlSesTimer'); if(el) el.textContent = n;
      if(n <= 0){
        clearInterval(iv);
        const td = self._td(); td.sesoomCount = (td.sesoomCount||0) + 1; self._save(td);
        qlToast(Copy.safe('세숨 한 번 완료'));
        self.render(); if(typeof HeartCoach!=='undefined') HeartCoach.render();
        setTimeout(function(){ if(modal.parentNode) modal.remove(); }, 600);
      }
    }, 1000);
    document.getElementById('qlSesClose').onclick = function(){ clearInterval(iv); modal.remove(); };
  },
  emotion(){
    const list = ['😊','😌','😐','😔','😣','😡','🥲'];
    const sheet = document.createElement('div'); sheet.className = 'ql-sheet';
    sheet.innerHTML = '<div class="ql-sheet__card"><div class="ql-sheet__title">지금 감정을 골라주세요</div><div class="ql-sheet__grid">' + list.map(function(e){ return '<button class="ql-sheet__emo" data-e="'+e+'">'+e+'</button>'; }).join('') + '</div></div>';
    document.body.appendChild(sheet);
    const self = this;
    sheet.querySelectorAll('[data-e]').forEach(function(b){
      b.onclick = function(){
        const emo = b.dataset.e;
        const td = self._td(); td.quickEmotion = td.quickEmotion || [];
        td.quickEmotion.push({emo, ts: Date.now()}); self._save(td);
        sheet.remove();
        qlToast(Copy.safe('기록됐어요'));
        self.render(); if(typeof Rx!=='undefined') Rx.render(); if(typeof HeartCoach!=='undefined') HeartCoach.render();
      };
    });
    sheet.onclick = function(e){ if(e.target === sheet) sheet.remove(); };
  }
};

const Rx = {
  pool: [
    {id:'r1', cat:'식사', text:'점심 첫 숟가락 전에 세숨 30초부터 하세요.', onDone:'한 걸음 기록됐어요', cond:function(td){ return true; }},
    {id:'r2', cat:'수분', text:'아침 첫 컵을 손 닿는 곳에 미리 두세요.', onDone:'환경이 선택을 대신해줘요', cond:function(td){ return (td.water||0) < 2; }},
    {id:'r3', cat:'수분', text:'책상 위에 물컵을 눈에 보이게 두세요.', onDone:'작은 장치가 습관을 만들어요', cond:function(td){ return (td.water||0) < 1; }},
    {id:'r4', cat:'수면', text:'오늘은 11시 전에 조명을 한 단계 낮추세요.', onDone:'오늘 하나, 당신에게 줬어요', cond:function(td){ return true; }},
    {id:'r5', cat:'감정', text:'지금 감정 이모지 하나를 기록해보세요.', onDone:'마음이 정리됐어요', cond:function(td){ return !(td.quickEmotion||[]).length; }},
    {id:'r6', cat:'감정', text:'오늘 가장 흔들린 순간을 한 줄로 적어두세요.', onDone:'한 줄이 당신을 붙잡아요', cond:function(td){ return (td.quickEmotion||[]).length > 0; }},
    {id:'r7', cat:'식사', text:'저녁 먹기 전 물 반 컵을 먼저 마시세요.', onDone:'속도가 바뀌었어요', cond:function(td){ return new Date().getHours() >= 16; }},
    {id:'r8', cat:'식사', text:'간식 집기 전에 3초만 손을 멈춰보세요.', onDone:'멈춤이 선택을 바꿔요', cond:function(td){ return true; }},
    {id:'r9', cat:'식사', text:'식사 전, 지금 배가 고픈가 마음이 고픈가 한 번 물어보세요.', onDone:'질문이 길을 만들어요', cond:function(td){ return true; }},
    {id:'r10', cat:'수분', text:'커피 한 잔마다 물 한 컵을 짝으로 드세요.', onDone:'균형이 들어왔어요', cond:function(td){ return true; }},
    {id:'r11', cat:'수분', text:'잠들기 전 미지근한 물 반 컵을 마시세요.', onDone:'밤이 부드러워질 거예요', cond:function(td){ return new Date().getHours() >= 20; }},
    {id:'r12', cat:'수면', text:'자기 30분 전에 핸드폰을 책 뒤로 엎어두세요.', onDone:'잠이 먼저 올 거예요', cond:function(td){ return true; }},
    {id:'r13', cat:'수면', text:'침대에 들어가면 숨을 네 번 천천히 쉬어보세요.', onDone:'몸이 먼저 알아봐요', cond:function(td){ return true; }},
    {id:'r14', cat:'수면', text:'알람을 10분 당기고, 아침을 10분 벌어두세요.', onDone:'내일이 여유로워져요', cond:function(td){ return true; }},
    {id:'r15', cat:'감정', text:'답답할 때, 창문 옆에서 숨 세 번 쉬세요.', onDone:'공기가 바뀌었어요', cond:function(td){ return true; }},
    {id:'r16', cat:'감정', text:'고마운 사람 한 명 이름을 속으로 불러보세요.', onDone:'마음이 따뜻해졌어요', cond:function(td){ return true; }},
    {id:'r17', cat:'아침', text:'눈 뜨면 물 한 컵부터 마시고 시작하세요.', onDone:'하루가 열렸어요', cond:function(td){ return new Date().getHours() < 11 && (td.water||0) === 0; }},
    {id:'r18', cat:'아침', text:'아침 햇빛을 1분만 얼굴에 받으세요.', onDone:'몸이 깨어났어요', cond:function(td){ return new Date().getHours() < 11; }},
    {id:'r19', cat:'아침', text:'아침에 세숨 3질문 중 하나만 답해보세요.', onDone:'시작이 부드러워졌어요', cond:function(td){ return new Date().getHours() < 11; }},
    {id:'r20', cat:'아침', text:'아침 첫 끼를 3분 더 천천히 드셔보세요.', onDone:'속도가 바뀌면 하루가 바뀌어요', cond:function(td){ return true; }}
  ],
  _current: null,
  _skip: new Set(),
  pickForToday(){
    const self = this;
    const td = LS.get('day_' + today()) || {};
    const done = LS.get('rxDone_day_' + today()) || {};
    const pool = this.pool.filter(function(r){ return !done[r.id] && !self._skip.has(r.id); });
    return pool.find(function(r){ return r.cond(td); }) || pool[0] || this.pool[0];
  },
  render(){
    const r = this.pickForToday(); this._current = r;
    const el = document.getElementById('rxText'); if(el) el.textContent = Copy.safe(r.text);
    const meta = document.getElementById('rxMeta'); if(meta) meta.textContent = r.cat;
    const card = document.getElementById('rxCard'); if(card) card.classList.remove('rx-card--done');
  },
  done(){
    if(!this._current) return;
    const k = 'rxDone_day_' + today();
    const d = LS.get(k) || {}; d[this._current.id] = Date.now(); LS.set(k, d);
    qlToast(Copy.safe(this._current.onDone));
    const card = document.getElementById('rxCard'); if(card) card.classList.add('rx-card--done');
    if(typeof HeartCoach!=='undefined') HeartCoach.render();
  },
  later(){ if(this._current) this._skip.add(this._current.id); this.render(); }
};

const _HC_KW = {
  emoNeg: ['답답','짜증','허전','피곤','불안','외로'],
  emoPos: ['감사','평온','뿌듯','즐거','편안','고마'],
  mealRisk: ['라면','초콜릿','과자','튀김','빵','야식'],
  sleepRisk: ['늦게','새벽','뒤척','잠 안']
};
const _HC_SUGGEST = {
  '라면':'국물 절반만',
  '초콜릿':'견과 한 줌으로 대체',
  '과자':'사과 반쪽으로 대체',
  '튀김':'기름기 한 점 덜어내기',
  '빵':'아침 전에 물 한 컵',
  '야식':'양치 먼저'
};

const HeartCoach = {
  T: {
    emotion: [
      '오늘 감정 기록이 {n}개 남았어요. 오늘의 중심은 {emo}입니다.',
      '오늘은 {emo}가 자주 올라온 하루였어요. 몸이 먼저 지쳤을 수 있어요.',
      '{emo} 하나가 오늘의 색을 만들었어요.',
      '오늘의 감정 평균을 굳이 말하자면, {emo} 쪽이에요.'
    ],
    collapse: [
      '오늘 가장 흔들린 건 {axis} 쪽이에요.',
      '{axis} 칸이 오늘 비어 있었어요. 그 비어 있음이 하루의 피로를 설명해요.',
      '오늘의 약한 고리는 {axis}입니다. 내일 여기 한 줄만 채워봐요.',
      '{axis}에서 오늘 흐름이 잠깐 멈췄어요.'
    ],
    pattern: [
      '최근 며칠, 비슷한 시간대에 감정이 몰리고 있어요.',
      '7일 중 {n}일은 점심 기록이 비어 있었어요. 점심이 사각지대예요.',
      '당신은 밤의 기록이 낮의 기록보다 많은 사람이에요.',
      '반복되는 한 가지: 물이 적은 날에 감정이 더 흔들려요.'
    ],
    mealChange: [
      '내일 점심 첫 숟가락 전에 물 반 컵 먼저 마셔보세요.',
      '저녁에 한 접시만 덜어두고 시작해보세요.',
      '간식 전에 세숨 30초부터 하세요.',
      '아침 첫 끼를 3분 더 천천히 드셔보세요.'
    ],
    emotion_diary: [
      '오늘 일기에 「{kw}」가 떠올라 있었어요. 그 말 하나가 오늘의 색을 만들었네요.',
      '「{kw}」를 적은 손이 오늘 가장 정직했어요.',
      '당신이 골라 적은 「{kw}」, 그게 오늘의 중심이에요.'
    ],
    collapse_positive: [
      '무너진 줄 알았는데, 「{anchor}」를 적어두셨네요. 오늘은 붙잡힌 하루였어요.',
      '「{anchor}」 — 이 한 줄이 오늘을 다시 세웠어요.',
      '오늘의 약한 고리를 찾는 대신, 적어두신 「{anchor}」를 봐요. 거기에 오늘이 있어요.'
    ],
    collapse_sleep: [
      '어젯밤 {hrs}시간 — 몸이 먼저 지쳤을 거예요. 오늘 한 가지만 천천히 해도 충분해요.',
      '{hrs}시간의 잠은 마음의 여유도 같이 줄여요. 오늘 자신에게 한 박자 양보해 주세요.',
      '잠이 짧았던 하루엔 결심도 짧아요. 오늘은 큰 결심 대신 작은 걸음 하나만요.'
    ],
    pattern_diary: [
      '당신은 오늘 마음을 글로 적은 사람이에요. 그게 이미 한 패턴이에요.',
      '요 며칠 일기에 비슷한 단어가 반복되고 있어요. 그 단어가 신호일 수 있어요.',
      '기록의 길이가 짧은 날, 마음의 여유도 짧았어요. 한 줄이라도 적은 오늘을 지나가요.'
    ],
    mealChange_diary: [
      '{meal}에 「{kw}」를 적으셨네요. 내일은 {suggest} — 한 걸음만요.',
      '「{kw}」 자체가 나쁜 건 아니에요. 다만 {meal}엔 {suggest} 곁들여 보세요.',
      '오늘 {meal}의 「{kw}」를 기억해 두고, 내일 같은 시간에 {suggest}.'
    ],
    rx_diary: [
      '직접 적으신 「{anchor}」 — 이게 오늘의 코칭 포인트예요. 한 걸음만 시작해 봐요.',
      '당신이 이미 답을 적어두셨어요: 「{anchor}」. 내일 그 한 줄만 따라가요.',
      '「{anchor}」 — 이 문장에 손을 한 번 얹어두세요. 그게 시작이에요.'
    ]
  },
  _scanEmotionTone: function(text){
    if (!text) return null;
    var t = String(text);
    var neg = 0, pos = 0;
    var hitNeg = [], hitPos = [];
    _HC_KW.emoNeg.forEach(function(k){ if (t.indexOf(k) >= 0) { neg++; hitNeg.push(k); } });
    _HC_KW.emoPos.forEach(function(k){ if (t.indexOf(k) >= 0) { pos++; hitPos.push(k); } });
    if (neg === 0 && pos === 0) return null;
    var tone = neg > pos ? 'neg' : (pos > neg ? 'pos' : 'mixed');
    var mixedFirst = hitNeg.concat(hitPos);
    var keywords = tone === 'pos' ? hitPos : (tone === 'neg' ? hitNeg : [mixedFirst[mixedFirst.length - 1]]);
    return { tone: tone, keywords: keywords };
  },
  _calcSleepHours: function(start, end){
    if (!start || !end) return 0;
    var parse = function(s){
      var m = String(s).match(/^(\\d{1,2}):(\\d{2})/);
      if (!m) return null;
      return parseInt(m[1],10) + parseInt(m[2],10)/60;
    };
    var s = parse(start), e = parse(end);
    if (s == null || e == null) return 0;
    var diff = e - s;
    if (diff < 0) diff += 24;
    return diff;
  },
  _scanMealRisk: function(td){
    var slots = [
      { key: 'mealDinner', label: '저녁' },
      { key: 'mealLunch',  label: '점심' },
      { key: 'mealSnack',  label: '간식' },
      { key: 'mealBreak',  label: '아침' }
    ];
    for (var i = 0; i < slots.length; i++) {
      var txt = String(td[slots[i].key] || '');
      if (!txt) continue;
      for (var j = 0; j < _HC_KW.mealRisk.length; j++) {
        var kw = _HC_KW.mealRisk[j];
        if (txt.indexOf(kw) >= 0) {
          return { meal: slots[i].label, keyword: kw, suggest: _HC_SUGGEST[kw] || '한 입만 덜어내기' };
        }
      }
    }
    return null;
  },
  render(){
    const td = LS.get('day_' + today()) || {};
    const empty = !td.water && !(td.quickMeals||[]).length && !(td.quickEmotion||[]).length && !(td.sesoomCount||0);
    const emptyEl = document.getElementById('hcEmpty');
    const listEl = document.getElementById('hcFive');
    if(!listEl) return;
    if(empty){ if(emptyEl) emptyEl.hidden = false; listEl.hidden = true; return; }
    if(emptyEl) emptyEl.hidden = true; listEl.hidden = false;
    const out = this.generate(td, this._last7());
    listEl.querySelectorAll('li').forEach(function(li){
      const k = li.dataset.k;
      var txt = li.querySelector('.hc-five__txt');
      var val = Copy.safe(out[k] || '—');
      if (txt) txt.textContent = val; else li.textContent = val;
    });
    if (typeof Solution !== 'undefined') Solution.render();
  },
  generate(td, hist){
    var emos = (td.quickEmotion||[]).map(function(e){ return e.emo; });
    var dominant = emos.length ? emos[emos.length-1] : '😐';
    var axis = !(td.quickMeals||[]).length ? '식사' : (!(td.quickEmotion||[]).length ? '감정' : (!(td.sesoomCount||0) ? '멈춤' : '수분'));
    var hasDiary = !!(td.emotionDiary || td.gratitude || td.improve || td.mealLunch || td.mealDinner || td.mealBreak || td.mealSnack || td.sleepStart);
    var diaryEmo = hasDiary ? this._scanEmotionTone(td.emotionDiary) : null;
    var sleepHrs = hasDiary ? this._calcSleepHours(td.sleepStart, td.sleepEnd) : 0;
    var mealRisk = hasDiary ? this._scanMealRisk(td) : null;
    var positiveAnchor = String(td.gratitude || td.praise || td.good || '').trim();
    var improveAnchor = String(td.improve || '').trim();

    var pickFrom = function(arr, ctx){
      var s = arr[Math.floor(Math.random()*arr.length)];
      var c = ctx || {};
      return s.split('{emo}').join(dominant)
              .split('{axis}').join(axis)
              .split('{n}').join(String(emos.length || (hist && hist.length) || 1))
              .split('{kw}').join(c.kw || '')
              .split('{anchor}').join(c.anchor || '')
              .split('{meal}').join(c.meal || '')
              .split('{suggest}').join(c.suggest || '')
              .split('{hrs}').join(c.hrs || '');
    };

    var out = {};
    out.emotion = (diaryEmo && diaryEmo.keywords.length)
      ? pickFrom(this.T.emotion_diary, { kw: diaryEmo.keywords[0] })
      : pickFrom(this.T.emotion, {});

    if (positiveAnchor) {
      out.collapse = pickFrom(this.T.collapse_positive, { anchor: positiveAnchor.slice(0, 40) });
    } else if (sleepHrs > 0 && sleepHrs < 6) {
      out.collapse = pickFrom(this.T.collapse_sleep, { hrs: sleepHrs.toFixed(1) });
    } else {
      out.collapse = pickFrom(this.T.collapse, {});
    }

    out.pattern = (hasDiary && Math.random() < 0.5)
      ? pickFrom(this.T.pattern_diary, {})
      : pickFrom(this.T.pattern, {});

    out.mealChange = mealRisk
      ? pickFrom(this.T.mealChange_diary, { meal: mealRisk.meal, kw: mealRisk.keyword, suggest: mealRisk.suggest })
      : pickFrom(this.T.mealChange, {});

    out.rx = improveAnchor
      ? pickFrom(this.T.rx_diary, { anchor: improveAnchor.slice(0, 40) })
      : Rx.pickForToday().text;

    return out;
  },
  _last7(){
    const arr = [];
    for(let i=0;i<7;i++){
      const d = new Date(); d.setDate(d.getDate()-i);
      const k = 'day_' + d.toISOString().slice(0,10);
      const v = LS.get(k); if(v) arr.push(v);
    }
    return arr;
  }
};

// ===== Phase 2: Sheet / Sesoom / Meals =====
var Sheet = {
  _el: null,
  _onClose: null,
  open: function(opts){
    this.close();
    var title = (opts && opts.title) || '';
    var html = (opts && opts.html) || '';
    var wrap = document.createElement('div');
    wrap.className = 'ql-sheet';
    wrap.innerHTML = '<div class="ql-sheet__card"><div class="ql-sheet__title">' + title + '</div>' + html + '</div>';
    if (!opts || opts.dismissable !== false) {
      wrap.addEventListener('click', function(e){ if (e.target === wrap) Sheet.close(); });
    }
    document.body.appendChild(wrap);
    this._el = wrap;
    this._onClose = (opts && opts.onClose) || null;
    return wrap.querySelector('.ql-sheet__card');
  },
  close: function(){
    if (!this._el) return;
    var cb = this._onClose;
    this._el.remove();
    this._el = null;
    this._onClose = null;
    if (cb) cb();
  }
};

var Sesoom = {
  types: {
    meal: {
      label: '세숨식사법',
      questions: [
        '지금, 배가 고픈 건가요 / 마음이 고픈 건가요?',
        '이 한 입이 내 몸에 어떤 말을 걸까요?',
        '천천히 먹을 수 있는 속도를 골라봐요.'
      ],
      done: ['한 입이 조금 느려졌어요.', '몸이 고마워할 속도예요.', '한 호흡 놓였어요.']
    },
    emotion: {
      label: '세숨감정법',
      questions: [
        '지금 감정의 색깔은 어떤가요?',
        '이 감정은 어디에서 걸어온 걸까요?',
        '그냥 흘려보낼지, 데리고 갈지 정해봐요.'
      ],
      done: ['감정을 한 번 바라봤어요.', '흘려보낼 자리가 생겼어요.', '이름을 불러주셨네요.']
    },
    spirit: {
      label: '세숨정신법',
      questions: [
        '오늘의 나를, 판단 없이 바라봐요.',
        '끌려가던 흐름에서 딱 한 걸음만 멈춰요.',
        '지금 다시 고를 수 있는 선택은 무엇인가요?'
      ],
      done: ['방향을 살짝 틀었어요.', '다시 고르셨네요, 괜찮아요.', '지금 이 자리로 돌아왔어요.']
    }
  },
  _iv: null,
  _el: null,
  pickDuration: function(type){
    var t = this.types[type];
    if (!t) return;
    var self = this;
    var html = '<div class="meal-sheet__shortcut" style="justify-content:center">'
      + '<button class="meal-sheet__chip" data-d="30">30초</button>'
      + '<button class="meal-sheet__chip" data-d="60">1분</button>'
      + '<button class="meal-sheet__chip" data-d="180">3분</button>'
      + '</div>';
    var card = Sheet.open({ title: t.label + ' · 시간 고르기', html: html });
    card.querySelectorAll('[data-d]').forEach(function(b){
      b.onclick = function(){
        var d = parseInt(b.getAttribute('data-d'), 10);
        Sheet.close();
        self.run(type, d);
      };
    });
  },
  run: function(type, durSec){
    var t = this.types[type];
    if (!t) return;
    var slices = durSec === 30 ? [t.questions[0]] : t.questions.slice();
    var per = Math.max(1, Math.floor(durSec / slices.length));
    var self = this;
    var el = document.createElement('div');
    el.className = 'sesoom-run sesoom-run--' + type;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-label', t.label);
    el.innerHTML = '<div class="sesoom-run__ring"></div>'
      + '<div class="sesoom-run__label">' + t.label + '</div>'
      + '<div class="sesoom-run__text" id="sesoomText"></div>'
      + '<div class="sesoom-run__count" id="sesoomTimer"></div>'
      + '<button class="sesoom-run__done" id="sesoomDone">지금 멈출게요</button>';
    document.body.appendChild(el);
    this._el = el;
    var idx = 0;
    var remain = durSec;
    var sliceLeft = per;
    var textEl = el.querySelector('#sesoomText');
    var countEl = el.querySelector('#sesoomTimer');
    var escFn = function(e){ if (e.key === 'Escape') self.finish(type, durSec, true); };
    document.addEventListener('keydown', escFn);
    this._esc = escFn;
    textEl.textContent = slices[0];
    countEl.textContent = remain + '초';
    this._iv = setInterval(function(){
      remain--;
      sliceLeft--;
      if (countEl) countEl.textContent = remain + '초';
      if (sliceLeft <= 0 && idx < slices.length - 1) {
        idx++;
        sliceLeft = per;
        if (textEl) {
          textEl.style.opacity = '0';
          setTimeout(function(){ textEl.textContent = slices[idx]; textEl.style.opacity = '1'; }, 300);
        }
      }
      if (remain <= 0) { self.finish(type, durSec, false); }
    }, 1000);
    el.querySelector('#sesoomDone').onclick = function(){ self.finish(type, durSec, true); };
  },
  finish: function(type, durSec, aborted){
    if (this._iv) { clearInterval(this._iv); this._iv = null; }
    if (this._el) { this._el.remove(); this._el = null; }
    if (this._esc) { document.removeEventListener('keydown', this._esc); this._esc = null; }
    var t = this.types[type];
    var td = LS.get('day_' + today()) || {};
    td.sesoomLog = td.sesoomLog || [];
    td.sesoomLog.push({ type: type, duration: durSec, aborted: !!aborted, ts: Date.now() });
    td.sesoomCount = (td.sesoomCount || 0) + 1;
    LS.set('day_' + today(), td);
    var doneArr = t.done;
    var msg = doneArr[Math.floor(Math.random() * doneArr.length)];
    qlToast(Copy.safe(msg));
    if (typeof QuickLog !== 'undefined') QuickLog.render();
    if (typeof Rx !== 'undefined') Rx.render();
    if (typeof HeartCoach !== 'undefined') HeartCoach.render();
  }
};

var Meals = {
  slotOf: function(h){ return h < 10 ? '아침' : h < 14 ? '점심' : h < 18 ? '간식' : '저녁'; },
  _state: null,
  openSheet: function(slot){
    if (slot === 'auto') slot = this.slotOf(new Date().getHours());
    var self = this;
    this._state = { slot: slot, text: '', emoBefore: '', emoAfter: null };
    var yesterday = this.getYesterday(slot);
    var freq = this.getFrequent(4);
    var shortcutHtml = '';
    if (yesterday && yesterday.text) {
      shortcutHtml += '<button class="meal-sheet__chip" data-y="1">어제 ' + slot + ' 복사</button>';
    }
    freq.forEach(function(f){
      shortcutHtml += '<button class="meal-sheet__chip" data-f="' + f.replace(/"/g,'&quot;') + '">' + f + '</button>';
    });
    var shortcutBlock = shortcutHtml ? '<div class="meal-sheet__shortcut">' + shortcutHtml + '</div>' : '';
    var emos = ['😊','😌','😐','😔','😣','😡','🥲'];
    var emoGrid = emos.map(function(e){ return '<button class="ql-sheet__emo" data-emo="' + e + '">' + e + '</button>'; }).join('');
    var html = shortcutBlock
      + '<div class="meal-sheet__dots"><span class="meal-sheet__dot is-active" data-s="1"></span><span class="meal-sheet__dot" data-s="2"></span><span class="meal-sheet__dot" data-s="3"></span></div>'
      + '<div class="meal-sheet__step is-active" data-step="1">'
      +   '<div class="meal-sheet__stepq">먹기 전, 지금 기분은?</div>'
      +   '<div class="ql-sheet__grid">' + emoGrid + '</div>'
      + '</div>'
      + '<div class="meal-sheet__step" data-step="2">'
      +   '<div class="meal-sheet__stepq">뭘 드셨어요?</div>'
      +   '<input class="meal-sheet__input" id="mealText" placeholder="예: 현미밥, 된장국, 김치" />'
      +   '<div class="meal-sheet__actions"><button class="btn btn--primary btn--sm" id="mealNext2">다음</button></div>'
      + '</div>'
      + '<div class="meal-sheet__step" data-step="3">'
      +   '<div class="meal-sheet__stepq">다 드시고 나니 기분은?</div>'
      +   '<div class="ql-sheet__grid">' + emoGrid.split('data-emo').join('data-emoafter') + '</div>'
      +   '<div class="meal-sheet__actions"><button class="btn btn--sm" id="mealLater">나중에 알려주세요</button></div>'
      + '</div>';
    var card = Sheet.open({ title: slot + ' 기록', html: html });
    var stepTo = function(n){
      card.querySelectorAll('.meal-sheet__step').forEach(function(s){ s.classList.toggle('is-active', s.getAttribute('data-step') === String(n)); });
      card.querySelectorAll('.meal-sheet__dot').forEach(function(d){ d.classList.toggle('is-active', parseInt(d.getAttribute('data-s'),10) <= n); });
    };
    card.querySelectorAll('[data-y="1"]').forEach(function(b){
      b.onclick = function(){
        self._state.text = yesterday.text || '';
        self._state.emoBefore = yesterday.emoBefore || '';
        var inp = card.querySelector('#mealText'); if (inp) inp.value = self._state.text;
        qlToast(Copy.safe('손이 가벼워졌어요'));
        stepTo(2);
      };
    });
    card.querySelectorAll('[data-f]').forEach(function(b){
      b.onclick = function(){
        var v = b.getAttribute('data-f');
        self._state.text = v;
        var inp = card.querySelector('#mealText'); if (inp) inp.value = v;
        qlToast(Copy.safe('기억이 거들어줬네요'));
        stepTo(2);
      };
    });
    card.querySelectorAll('[data-emo]').forEach(function(b){
      b.onclick = function(){ self._state.emoBefore = b.getAttribute('data-emo'); stepTo(2); };
    });
    var btnNext2 = card.querySelector('#mealNext2');
    if (btnNext2) btnNext2.onclick = function(){
      var inp = card.querySelector('#mealText');
      self._state.text = (inp && inp.value.trim()) || self._state.text;
      if (!self._state.text) { qlToast(Copy.safe('한 단어만 남겨도 괜찮아요')); return; }
      stepTo(3);
    };
    card.querySelectorAll('[data-emoafter]').forEach(function(b){
      b.onclick = function(){
        self._state.emoAfter = b.getAttribute('data-emoafter');
        self._finalize();
      };
    });
    var btnLater = card.querySelector('#mealLater');
    if (btnLater) btnLater.onclick = function(){ self._state.emoAfter = null; self._finalize(); };
  },
  _finalize: function(){
    var s = this._state; if (!s) return;
    var obj = { id: 'm' + Date.now(), slot: s.slot, text: s.text, emoBefore: s.emoBefore, emoAfter: s.emoAfter, ts: Date.now() };
    var td = LS.get('day_' + today()) || {};
    td.meals = td.meals || [];
    td.meals.push(obj);
    td.quickMeals = td.quickMeals || [];
    td.quickMeals.push({ slot: obj.slot, text: obj.text, emo: obj.emoBefore || obj.emoAfter || '', ts: obj.ts, _ref: obj.id });
    LS.set('day_' + today(), td);
    Sheet.close();
    var msgs = ['한 끼, 기록됐어요.', '잘 드셨어요.', '천천히 드셨기를.'];
    qlToast(Copy.safe(msgs[Math.floor(Math.random()*msgs.length)]));
    if (typeof QuickLog !== 'undefined') QuickLog.render();
    if (typeof Rx !== 'undefined') Rx.render();
    if (typeof HeartCoach !== 'undefined') HeartCoach.render();
    this._state = null;
  },
  getYesterday: function(slot){
    try {
      var d = new Date(); d.setDate(d.getDate() - 1);
      var key = 'day_' + d.toISOString().slice(0,10);
      var td = LS.get(key) || {};
      var arr = td.meals || [];
      for (var i = arr.length - 1; i >= 0; i--) { if (arr[i].slot === slot) return arr[i]; }
      return null;
    } catch (e) { return null; }
  },
  getFrequent: function(n){
    try {
      var counts = {};
      for (var i = 0; i < 14; i++) {
        var d = new Date(); d.setDate(d.getDate() - i);
        var key = 'day_' + d.toISOString().slice(0,10);
        var td = LS.get(key) || {};
        var arr = td.meals || [];
        arr.forEach(function(m){ if (m && m.text) counts[m.text] = (counts[m.text] || 0) + 1; });
      }
      return Object.keys(counts).sort(function(a,b){ return counts[b] - counts[a]; }).slice(0, n);
    } catch (e) { return []; }
  }
};

// QuickLog 교체: prompt 제거, Sheet 기반으로
QuickLog.meal = function(){ Meals.openSheet('auto'); };
QuickLog.sesoom = function(){ Sesoom.pickDuration('meal'); };

// ===== Phase 3: Alarm / Solution =====
function _pad2(n){ return (n<10?'0':'') + n; }

var Alarm = {
  KEY: 'alarms',
  _timer: null,
  presets: [
    { id:'water',       name:'물 한 컵',        time:'10:00', onFire: function(){ if(typeof QuickLog!=='undefined') QuickLog.water(); } },
    { id:'mealSesoom',  name:'먹기 전 세숨',    time:'12:00', onFire: function(){ if(typeof Sesoom!=='undefined') Sesoom.run('meal', 30); } },
    { id:'emotion',     name:'감정 체크',       time:'16:00', onFire: function(){ if(typeof QuickLog!=='undefined') QuickLog.emotion(); } },
    { id:'nightCheck',  name:'잠들기 전 점검',  time:'22:30', onFire: function(){ if(typeof App!=='undefined' && App.switchTabById) App.switchTabById('tabHeart'); } },
    { id:'morning',     name:'아침 루틴',       time:'07:00', onFire: function(){ if(typeof QuickLog!=='undefined') QuickLog.water(); } }
  ],
  msgPool: {
    water:       ['지금 물 한 컵 체크하기', '책상 옆 컵 한 번 비우기', '한 모금부터 시작하기'],
    mealSesoom:  ['먹기 전 세숨 30초 시작하기', '첫 숟가락 전에 한 번 멈추기', '포크 들기 전 숨 고르기'],
    emotion:     ['지금 감정 한 번 살피기', '이 순간의 기분 한 단어로 적기', '잠깐 멈추고 마음 물어보기'],
    nightCheck:  ['오늘 하루 한 줄로 정리하기', '잠들기 전 마음 한 번 살피기', '내일의 나에게 한 문장 남기기'],
    morning:     ['아침 첫 컵부터 시작하기', '오늘의 한 가지 정하기', '창문 열고 숨 한 번 크게 쉬기']
  },
  init: function(){
    if (this._timer) { clearInterval(this._timer); this._timer = null; }
    var list = LS.get(this.KEY);
    if (!list) {
      list = this.presets.map(function(p){ return { id: p.id, time: p.time, enabled: false, lastFired: '' }; });
      LS.set(this.KEY, list);
    }
    var self = this;
    this._timer = setInterval(function(){ self.tick(); }, 60000);
    this.tick();
    this.refreshCard();
  },
  tick: function(){
    var now = new Date();
    var hhmm = _pad2(now.getHours()) + ':' + _pad2(now.getMinutes());
    var ymd = today();
    var list = LS.get(this.KEY) || [];
    var changed = false;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (!a.enabled || a.time !== hhmm) continue;
      if (a.lastFired === ymd + ' ' + hhmm) continue;
      a.lastFired = ymd + ' ' + hhmm;
      changed = true;
      this.fire(a);
    }
    if (changed) LS.set(this.KEY, list);
  },
  fire: function(a){
    var preset = null;
    for (var i=0;i<this.presets.length;i++){ if(this.presets[i].id===a.id){ preset = this.presets[i]; break; } }
    var pool = this.msgPool[a.id] || [preset ? preset.name : '지금 한 번 살피기'];
    var msg = pool[Math.floor(Math.random() * pool.length)];
    try {
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && document.hidden) {
        new Notification('3Balance', { body: msg });
      }
    } catch(e){}
    this.showBanner({ msg: Copy.safe(msg), onFire: preset && preset.onFire });
  },
  showBanner: function(opts){
    var el = document.getElementById('alarmBanner');
    if (!el) return;
    var msgEl = el.querySelector('.alarm-banner__msg'); if (msgEl) msgEl.textContent = opts.msg || '—';
    var pri = el.querySelector('.alarm-banner__action--primary');
    if (pri) pri.onclick = function(){ try { if (opts.onFire) opts.onFire(); } catch(e){} Alarm.hideBanner(); };
    el.hidden = false;
  },
  hideBanner: function(){
    var el = document.getElementById('alarmBanner');
    if (el) el.hidden = true;
  },
  openSettings: function(){
    var list = LS.get(this.KEY) || [];
    var rows = '';
    for (var i = 0; i < this.presets.length; i++) {
      var p = this.presets[i];
      var a = null; for (var j=0;j<list.length;j++){ if(list[j].id===p.id){ a = list[j]; break; } }
      if (!a) { a = { id: p.id, time: p.time, enabled: false, lastFired: '' }; list.push(a); }
      var msg = (this.msgPool[p.id] || [p.name])[0];
      rows += '<div class="alarm-sheet__item" data-id="' + p.id + '">'
        + '<div><div class="alarm-sheet__name">' + p.name + '</div><div class="alarm-sheet__msg">' + msg + '</div></div>'
        + '<input type="time" class="alarm-sheet__time" value="' + a.time + '" data-id="' + p.id + '" />'
        + '<button class="alarm-sheet__switch ' + (a.enabled ? 'is-on' : '') + '" data-id="' + p.id + '" aria-label="토글"></button>'
        + '</div>';
    }
    LS.set(this.KEY, list);
    var html = rows + '<div class="alarm-sheet__note">알람은 행동을 시작하게 해요. 앱을 열고 있을 때는 알림 배너가 나타나고, 브라우저 알림을 허용하면 백그라운드에서도 받을 수 있어요.</div>';
    var card = Sheet.open({ title: '알람 · 행동의 신호', html: html, onClose: function(){ Alarm.refreshCard(); } });
    var self = this;
    card.querySelectorAll('.alarm-sheet__switch').forEach(function(btn){
      btn.onclick = function(){ self.toggle(btn.getAttribute('data-id')); };
    });
    card.querySelectorAll('.alarm-sheet__time').forEach(function(inp){
      inp.onchange = function(){ self.setTime(inp.getAttribute('data-id'), inp.value); };
    });
  },
  toggle: function(id){
    var list = LS.get(this.KEY) || [];
    var target = null;
    for (var i=0;i<list.length;i++){ if(list[i].id===id){ target = list[i]; break; } }
    if (!target) return;
    if (!target.enabled && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try { Notification.requestPermission(); } catch(e){}
    }
    target.enabled = !target.enabled;
    LS.set(this.KEY, list);
    var btn = document.querySelector('.alarm-sheet__switch[data-id="' + id + '"]');
    if (btn) btn.classList.toggle('is-on', target.enabled);
    if (target.enabled) qlToast(Copy.safe('알람이 당신을 기다릴게요'));
  },
  setTime: function(id, hhmm){
    var list = LS.get(this.KEY) || [];
    for (var i=0;i<list.length;i++){ if(list[i].id===id){ list[i].time = hhmm; list[i].lastFired = ''; break; } }
    LS.set(this.KEY, list);
  },
  refreshCard: function(){
    var el = document.getElementById('alarmCardStatus');
    if (!el) return;
    var list = LS.get(this.KEY) || [];
    var on = 0; for (var i=0;i<list.length;i++){ if(list[i].enabled) on++; }
    el.textContent = on === 0 ? '알람이 아직 설정되지 않았어요' : ('켜진 알람 ' + on + '개');
  }
};

// ----- Solution -----
function _solHistory(){
  var arr = []; for (var i=0;i<7;i++){ var d = new Date(); d.setDate(d.getDate()-i); var key = 'day_' + d.toISOString().slice(0,10); var td = LS.get(key); if (td) arr.push(td); } return arr;
}
function _checkMorningEmpty(hist, lookDays, threshold){
  var recent = hist.slice(0, lookDays);
  if (recent.length < lookDays) return false;
  var empty = 0;
  recent.forEach(function(d){
    var meals = d.meals || [];
    var hasMorning = meals.some(function(m){
      if (m.slot === '아침') return true;
      if (m.ts) { var h = new Date(m.ts).getHours(); return h >= 5 && h <= 10; }
      return false;
    });
    if (!hasMorning) empty++;
  });
  return empty >= threshold;
}
function _checkSweetCrave(hist){
  var kw = ['단것','간식','허기','달달','초콜릿','과자','빵','디저트','사탕','케이크'];
  var hit = 0;
  hist.slice(0,7).forEach(function(d){
    (d.meals||[]).forEach(function(m){
      var t = (m.text || '') + '';
      for (var k=0;k<kw.length;k++){ if (t.indexOf(kw[k]) >= 0) { hit++; break; } }
    });
  });
  return hit >= 3;
}
function _checkEmotionVolatility(hist){
  var neg = ['😔','😣','😡','🥲'];
  var pos = ['😊','😌'];
  var flips = 0;
  hist.slice(0,7).forEach(function(d){
    (d.meals||[]).forEach(function(m){
      if (!m.emoBefore || !m.emoAfter) return;
      var b = pos.indexOf(m.emoBefore) >= 0 ? 'p' : (neg.indexOf(m.emoBefore) >= 0 ? 'n' : null);
      var a = pos.indexOf(m.emoAfter)  >= 0 ? 'p' : (neg.indexOf(m.emoAfter)  >= 0 ? 'n' : null);
      if (b && a && b !== a) flips++;
    });
  });
  return flips >= 3;
}

var Solution = {
  pool: [
    {
      id: 'deoff',
      name: '데오프 아침 루틴',
      match: function(td, hist){ return _checkMorningEmpty(hist, 5, 3); },
      oneLiner: '아침이 자주 비어 있는 당신에게, 데오프 아침 한 가지 제안이 있어요.',
      detail: {
        lead: '아침을 거르는 날이 쌓이면 몸의 리듬이 먼저 흔들려요. 데오프는 무거운 식사 대신, 짧은 한 컵으로 하루를 여는 아침 루틴입니다.',
        points: ['3분이면 끝나는 아침 한 컵', '속 부담 없이 시작하는 루틴', '거른 아침을 다시 만들어주는 작은 신호']
      }
    },
    {
      id: 'glucose',
      name: '프리미엄 혈당 솔루션',
      match: function(td, hist){ return _checkSweetCrave(hist) || _checkEmotionVolatility(hist); },
      oneLiner: '식후 허기와 단것 반복이 보여요. 혈당 흐름을 돌보는 한 가지가 있어요.',
      detail: {
        lead: '식후에 단것이 당기고 허기가 금세 돌아오는 건 혈당 흐름이 흔들린다는 신호예요. 숫자 대신 흐름을 돌보는 한 가지 제안이에요.',
        points: ['식후 허기의 반복을 줄이는 흐름 관리', '단것 충동을 붙잡아주는 조력자', '매일의 식사 옆에 두는 한 걸음']
      }
    }
  ],
  recommend: function(td, hist){
    if (!hist || hist.length < 2) return null;
    for (var i=0;i<this.pool.length;i++){
      try { if (this.pool[i].match(td, hist)) return this.pool[i]; } catch(e){}
    }
    return null;
  },
  render: function(){
    var el = document.getElementById('solutionLine');
    if (!el) return;
    var td = LS.get('day_' + today()) || {};
    var hasAny = !!(td && ((td.meals && td.meals.length) || td.water || (td.quickEmotion && td.quickEmotion.length) || td.sesoomCount));
    if (!hasAny) { el.hidden = true; el.onclick = null; return; }
    var hist = _solHistory();
    var s = this.recommend(td, hist);
    if (!s) { el.hidden = true; el.onclick = null; return; }
    el.hidden = false;
    var line = el.querySelector('.solution-suggest__line');
    if (line) line.textContent = Copy.safe(s.oneLiner);
    el.onclick = function(){ Solution.openDetail(s.id); };
  },
  openDetail: function(id){
    var s = null; for (var i=0;i<this.pool.length;i++){ if(this.pool[i].id===id){ s = this.pool[i]; break; } }
    if (!s) return;
    var pts = '';
    for (var j=0;j<s.detail.points.length;j++){ pts += '<li>' + Copy.safe(s.detail.points[j]) + '</li>'; }
    var html = '<div class="solution-detail"><p>' + Copy.safe(s.detail.lead) + '</p><ul>' + pts + '</ul>'
      + '<button class="solution-detail__cta" onclick="Solution.interest(&apos;' + id + '&apos;)">관심 있어요</button></div>';
    Sheet.open({ title: s.name, html: html });
  },
  interest: function(id){
    LS.set('interested_' + id, Date.now());
    qlToast(Copy.safe('마음에 담아두었어요'));
    Sheet.close();
  }
};

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}
// XSS 방지 유틸
function escapeHTML(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== Data =====
const CONSUMER_QUESTIONS = [
  { q: "가족 중 당뇨 진단자가 있다", hint: "가족력은 혈당 반응을 다르게 만들 수 있습니다.", pts: 3 },
  { q: "부모\\u00b7형제자매 중 당뇨가 있다", hint: "직계가족의 당뇨는 더 중요한 확인 항목입니다.", pts: 3 },
  { q: "공복혈당이 높다는 말을 들은 적이 있다", hint: "공복혈당은 기본 대사 상태를 보여주는 신호입니다.", pts: 3 },
  { q: "최근 당화혈색소 수치를 알고 있다", hint: "최근 수치를 알고 있으면 현재 상태를 더 잘 볼 수 있습니다.", pts: 1 },
  { q: "공복혈당이 자주 100 이상이다", hint: "반복되는 높은 공복혈당은 관리 신호가 될 수 있습니다.", pts: 3 },
  { q: "식후 졸리거나 몸이 처진다", hint: "식후 졸림은 혈당 반응과 연결될 수 있습니다.", pts: 2 },
  { q: "식후 1~2시간 안에 다시 허기가 온다", hint: "빠른 허기는 혈당 변동 신호일 수 있습니다.", pts: 2 },
  { q: "빵, 면, 떡, 단 음식을 먹으면 더 당기거나 계속 먹게 된다", hint: "탄수화물 이후의 당김은 반응 차이를 보여줄 수 있습니다.", pts: 2 },
  { q: "건강하게 먹는데도 혈당이 높게 나온 적이 있다", hint: "식단 외에 몸의 반응 구조를 함께 볼 필요가 있습니다.", pts: 3 },
  { q: "채소\\u00b7단백질 위주 식사에도 혈당이 크게 오른 적이 있다", hint: "일반 기준과 다른 반응이 있는지 확인하는 항목입니다.", pts: 3 },
  { q: "배가 안 고파도 간식이 생각난다", hint: "배고픔이 아닌 습관성 섭취를 확인하는 항목입니다.", pts: 1 },
  { q: "식후 갈증이나 입마름이 있다", hint: "식후 갈증은 몸의 반응 신호일 수 있습니다.", pts: 2 },
  { q: "식후 피곤하고 집중이 잘 안 된다", hint: "피로와 집중 저하는 식후 반응과 연결될 수 있습니다.", pts: 2 },
  { q: "복부비만 또는 체중 조절의 어려움이 있다", hint: "복부비만은 혈당 관리와 함께 볼 필요가 있습니다.", pts: 2 },
  { q: "운동해도 혈당 관리가 쉽지 않다", hint: "운동 외에 다른 요인을 함께 확인해야 할 수 있습니다.", pts: 2 },
  { q: "스트레스를 받으면 식욕이 커진다", hint: "스트레스는 혈당과 식욕 모두에 영향을 줄 수 있습니다.", pts: 1 },
  { q: "기분이 좋지 않을 때 단 음식이 당긴다", hint: "감정과 식사 반응의 연결을 확인하는 항목입니다.", pts: 1 },
  { q: "야식이나 늦은 식사가 자주 있다", hint: "늦은 식사 습관은 혈당 흐름에 영향을 줄 수 있습니다.", pts: 1 },
  { q: "리브레로 내 혈당 반응을 직접 보고 싶다", hint: "실제 반응을 보면 내 몸을 더 정확히 이해할 수 있습니다.", pts: 1 },
  { q: "프리미엄 혈당솔루션 전후 변화를 데이터로 보고 싶다", hint: "전후 비교는 내 몸에 맞는지 확인하는 데 도움이 됩니다.", pts: 1 }
];

const MANAGER_QUESTIONS = [
  { q: "가족력이 확인된다", hint: "가족력은 초기 분류에서 가장 중요한 항목입니다.", pts: 3 },
  { q: "직계가족 중 당뇨가 있다", hint: "직계가족 당뇨 여부는 고위험군 판단에 중요합니다.", pts: 3 },
  { q: "공복혈당 수치를 알고 있다", hint: "기본 수치를 알고 있어야 현재 상태를 분류할 수 있습니다.", pts: 1 },
  { q: "당화혈색소 수치를 알고 있다", hint: "최근 수치가 있으면 관리 방향을 더 정확히 볼 수 있습니다.", pts: 1 },
  { q: "공복혈당 100 이상이 반복된다", hint: "반복되는 높은 공복혈당은 중요한 관리 신호입니다.", pts: 3 },
  { q: "식후 혈당이 크게 오른 경험이 있다", hint: "식후 스파이크는 반응 이상 여부를 보여주는 핵심 항목입니다.", pts: 3 },
  { q: "건강한 식단에도 혈당이 높다고 보고한다", hint: "식단 외에 몸의 반응 구조를 함께 봐야 하는 경우입니다.", pts: 3 },
  { q: "채소\\u00b7단백질 식사 후에도 상승 경험이 있다", hint: "일반적인 기대와 다른 혈당 반응을 확인하는 항목입니다.", pts: 3 },
  { q: "식후 졸림\\u00b7피로\\u00b7허기를 호소한다", hint: "식후 반응 패턴을 확인하는 데 중요합니다.", pts: 2 },
  { q: "탄수화물이나 단 음식 후 반응을 자각한다", hint: "음식별 반응 차이를 인지하는지 확인합니다.", pts: 2 },
  { q: "복부비만 또는 체중 증가 흐름이 있다", hint: "복부비만은 혈당 관리와 함께 볼 필요가 있습니다.", pts: 2 },
  { q: "운동 중이나 혈당 반응 개선이 적다", hint: "운동 외 요인이 있는지 함께 살펴야 합니다.", pts: 2 },
  { q: "스트레스와 식욕 증가의 연결이 있다", hint: "스트레스는 혈당 관리에 영향을 줄 수 있습니다.", pts: 1 },
  { q: "감정적으로 힘들 때 간식을 찾는다", hint: "심리적 섭취 패턴을 확인하는 항목입니다.", pts: 1 },
  { q: "야식 또는 늦은 식사 습관이 있다", hint: "늦은 식사 습관은 혈당 흐름에 영향을 줄 수 있습니다.", pts: 1 },
  { q: "혈압약\\u00b7당뇨약\\u00b7콜레스테롤약 복용 중이다", hint: "복용약 여부는 관리 강도를 나누는 데 필요합니다.", pts: 2 },
  { q: "리브레/CGM 필요성이 높다", hint: "실제 반응을 직접 확인해야 하는 대상인지 보는 항목입니다.", pts: 2 },
  { q: "음식별 혈당 반응 기록 의지가 있다", hint: "지속 관리 가능성을 확인하는 항목입니다.", pts: 1 },
  { q: "프리미엄 혈당솔루션 전후 비교가 가능하다", hint: "전후 데이터가 있으면 반응 확인이 더 정확해집니다.", pts: 1 },
  { q: "지속 모니터링이 필요하다", hint: "단기 안내보다 계속 관리가 필요한 대상인지 확인합니다.", pts: 2 }
];

const CONSUMER_GRADES = [
  { max: 8, grade: "기본 관심군", msg: "지금은 겁을 줄 단계가 아니라, 내 몸의 반응을 배우는 단계입니다.", desc: "현재 뚜렷한 신호는 많지 않지만, 내 몸의 반응을 미리 살펴볼 필요가 있습니다." },
  { max: 16, grade: "주의군", msg: "무엇을 먹는가보다, 먹은 뒤 내 몸이 어떻게 반응하는지를 보기 시작해야 합니다.", desc: "식후 반응이나 생활 패턴에 주의 신호가 보입니다. 식사 후 반응 기록을 시작해보는 것이 좋습니다." },
  { max: 24, grade: "관리 필요군", msg: "단순히 적게 먹는 것보다, 어떤 음식에서 어떻게 올라가는지 확인하는 것이 중요합니다.", desc: "공복혈당, 식후 반응, 피로, 허기, 생활 패턴 문제가 함께 보일 수 있습니다. 리브레 확인과 솔루션 체험이 권장됩니다." },
  { max: 999, grade: "집중 관리군", msg: "이 단계는 의지 문제가 아니라 반응 구조를 봐야 하는 단계입니다. 가족력과 수치, 식후 반응을 함께 관리해야 합니다.", desc: "가족력, 공복혈당, 식후 스파이크 가능성이 함께 보입니다. 단순 식단 조절보다 데이터 기반 관리가 필요합니다." }
];

const MANAGER_GRADES = [
  { max: 9, grade: "기본 관찰군", msg: "생활 흐름을 먼저 기록하면서 반응을 봅니다.", desc: "기본 생활 안내와 기록 중심으로 봅니다." },
  { max: 18, grade: "생활 관리군", msg: "혈당은 음식만이 아니라 생활 패턴과 함께 봐야 합니다.", desc: "식사, 간식, 수분, 수면, 스트레스 패턴까지 함께 관리합니다." },
  { max: 27, grade: "고위험 관심군", msg: "리브레로 실제 반응을 확인하고, 솔루션 전후 변화를 비교해야 합니다.", desc: "일반 혈당 문제와 생활 패턴 이상이 겹칠 수 있어 리브레 연결이 필요합니다." },
  { max: 999, grade: "집중 코칭군", msg: "단순 식이조절보다 가족력, 수치, 식후 반응, 심리 패턴을 함께 보는 통합 관리가 필요합니다.", desc: "가족력, 공복혈당, 식후 반응, 정서 패턴이 함께 얽혀 있을 가능성이 높습니다. 데이터와 코칭을 함께 가야 합니다." }
];

const HEART_QA = [
  { q: "달콤한 과일을 좋아하는데, 과일도 혈당과 관련이 있나요?", a: "이 질문은 정말 많은 분들이 오래 붙들고 있는 질문입니다.\\n과일은 건강에 좋다고 들었는데, 달콤하니까 또 혈당이 오를까 걱정되고, 먹자니 불안하고 안 먹자니 아쉽고, 그 사이에서 마음이 흔들리기 쉽습니다.\\n\\n과일은 비타민, 미네랄, 식이섬유, 항산화 성분을 함께 가진 좋은 식품입니다. 하지만 동시에 당질도 포함하고 있기 때문에 종류, 양, 먹는 시간, 함께 먹는 음식에 따라 혈당 반응이 달라질 수 있습니다.\\n\\n즉, 과일이 무조건 나쁘다는 뜻도 아니고, 과일이면 무조건 괜찮다는 뜻도 아닙니다.\\n\\n예를 들어 한꺼번에 많이 드시는 경우와 적당량을 나누어 드시는 경우는 다를 수 있습니다. 과일만 단독으로 먹을 때와 견과류나 단백질 식품과 함께 먹을 때도 반응이 달라질 수 있습니다.\\n\\n그래서 중요한 것은 \\"과일을 먹으면 안 된다\\"가 아니라 \\"내 몸이 어떤 과일에, 어느 정도로, 어떻게 반응하는가\\"를 아는 것입니다.\\n\\n과일 하나까지 겁내야 하는 삶은 마음을 너무 지치게 합니다. 두려움 때문에 멀어지기보다 이해를 통해 더 평화롭게 가까워질 수 있습니다.\\n\\n오늘의 관찰이 내일의 안정을 만들어줄 수 있습니다." },
  { q: "흰밥, 떡, 빵, 칼국수를 좋아하는데, 이런 음식이 정말 혈당을 많이 올리나요?", a: "이 질문은 너무 현실적이라서 더 마음이 갑니다.\\n흰밥, 떡, 빵, 칼국수는 단순한 음식이 아니라 익숙함이고, 위로이고, 생활이기 때문입니다.\\n\\n이 음식들은 대체로 정제된 탄수화물 비율이 높아서 혈당을 비교적 빠르게 올릴 가능성이 있습니다. 특히 식이섬유가 적고 부드럽고 빨리 먹기 쉬운 형태일수록 흡수가 빨라져 식후 혈당 상승이 더 크게 나타날 수 있습니다.\\n\\n하지만 여기서 꼭 기억하셔야 할 것은 이 음식들이 혈당을 올릴 수 있다는 말과 이 음식들을 영원히 끊어야 한다는 말은 다르다는 점입니다.\\n\\n문제는 음식 그 자체만이 아니라 양, 빈도, 식사 순서, 함께 먹는 음식, 식사 속도, 내 몸의 반응입니다.\\n\\n좋아하는 음식을 죄처럼 여기며 스스로를 몰아붙이지 마십시오. 선생님이 해야 할 일은 좋아하는 음식을 덜 힘들게 먹는 방식을 다시 배우는 것입니다.\\n\\n선생님은 포기하는 사람이 아니라, 더 지혜롭게 선택하는 사람입니다." },
  { q: "채소 위주로 먹는데도 혈당이 오르는 이유는 무엇인가요?", a: "이건 정말 허탈한 질문입니다. \\"이렇게까지 조심하는데도 왜 오르지?\\" 그 억울함과 속상함은 너무나 자연스럽습니다.\\n\\n채소를 많이 먹는 것은 분명 좋은 선택입니다. 하지만 혈당은 채소만으로 설명되지 않습니다. 식사 전체의 탄수화물 양, 식사 시간, 수면, 스트레스, 활동량, 인슐린 저항성, 간의 포도당 방출, 가족력 같은 여러 요소가 함께 작용할 수 있습니다.\\n\\n또 \\"채소 위주로 먹었다\\"고 느껴도 함께 먹은 과일, 고구마, 드레싱, 소스, 숨어 있는 탄수화물의 영향이 있을 수 있습니다.\\n\\n이럴수록 필요한 것은 \\"나는 이렇게까지 하는데도 안 된다\\"는 절망이 아니라 \\"내 몸은 어떤 조건에서 이렇게 반응하지?\\"라는 관찰입니다.\\n\\n선생님은 잘못하고 있는 것이 아닙니다. 지금은 일반적인 건강식의 단계를 넘어 내 몸의 개별 반응을 배워야 하는 단계일 뿐입니다." },
  { q: "내 혈당이 이렇게 자주 오르는 원인은 무엇인가요?", a: "이 질문은 숫자보다 더 깊은 질문입니다. 정말 궁금한 것은 수치 자체보다 \\"왜 내 몸은 이렇게 반응할까?\\"이기 때문입니다.\\n\\n혈당이 자주 오르는 원인은 하나로 설명되지 않는 경우가 많습니다. 정제 탄수화물 비율, 식사량, 식사 시간, 식사 속도, 수면 부족, 스트레스, 운동 부족, 복부 지방, 가족력, 인슐린 저항성, 복용 약, 호르몬 변화 등 여러 요소가 겹쳐서 한 방향으로 작용할 수 있습니다.\\n\\n그래서 \\"원인 하나\\"를 찾기보다 \\"내 몸의 반응을 만드는 패턴\\"을 보는 것이 중요합니다.\\n\\n원인을 찾는다는 것은 나를 비난하기 위한 것이 아니라 앞으로 방향을 잡기 위한 것입니다.\\n\\n몸은 이유 없이 반응하지 않습니다. 지금은 그 이유를 하나씩 읽어가는 과정일 뿐입니다.\\n설명이 생기면 두려움은 줄고, 관리할 수 있다는 자신감은 조금씩 커집니다." },
  { q: "혈당이 높아지면 몸에 어떤 증상이 나타날 수 있나요?", a: "혈당은 숫자로만 존재하는 것이 아니라 몸의 느낌으로 먼저 나타날 때도 많습니다. 그런데 문제는 그 느낌이 너무 흔해서 사람들이 대수롭지 않게 넘긴다는 데 있습니다.\\n\\n혈당이 높아질 때는 갈증, 입마름, 잦은 소변, 피로감, 졸림, 집중력 저하, 쉽게 허기지는 느낌, 몸이 무거운 느낌 등이 나타날 수 있습니다.\\n\\n그래서 관리의 핵심은 숫자만 보는 것이 아니라 몸의 반응과 함께 보는 것입니다.\\n\\n몸은 자주 먼저 말하고, 숫자는 나중에 확인될 때가 많습니다. 이 신호를 무시하지 않고 읽기 시작하면 내 몸의 언어가 점점 더 잘 들리기 시작합니다.\\n\\n몸의 작은 목소리를 존중하는 사람이 결국 큰 문제도 더 빨리 막을 수 있습니다." },
  { q: "공복혈당이 높은데, 왜 아침마다 더 높게 나오는 건가요?", a: "아침 공복혈당은 많은 분들이 가장 억울해하는 숫자입니다. 밤새 아무것도 먹지 않았는데도 높게 나오면 \\"도대체 왜?\\" 하는 마음이 들 수밖에 없습니다.\\n\\n하지만 공복혈당은 단순히 전날 먹은 음식만 반영하는 것이 아닙니다. 새벽에는 코르티솔, 성장호르몬, 글루카곤 같은 호르몬의 영향으로 간에서 포도당이 더 방출될 수 있습니다.\\n\\n즉, 아침 공복혈당이 높다는 것은 선생님이 전날 실패했다는 뜻이 아니라 몸이 밤새 어떤 방식으로 버텨왔는지를 보여주는 결과일 수 있습니다.\\n\\n공복혈당은 밤의 전체 흐름을 보여주는 숫자이기 때문입니다.\\n\\n아침 숫자 하나로 오늘 하루의 의미까지 지워버리지 마십시오. 오늘도 몸은 다시 조정될 수 있고, 선생님도 다시 시작하실 수 있습니다." },
  { q: "식후에 졸리고 피곤한 것도 혈당과 관련이 있나요?", a: "네, 관련이 있을 수 있습니다. 식후에 졸리고 피곤하고, 조금 지나면 다시 허기가 오는 패턴은 혈당이 빠르게 오르고 다시 흔들릴 때 함께 나타날 수 있습니다.\\n\\n많은 분들이 이런 반응을 \\"원래 밥 먹으면 졸리지\\"라고 넘깁니다. 하지만 반복된다면 몸은 계속 같은 신호를 보내고 있는 것일 수 있습니다.\\n\\n이럴 때는 식후 1~2시간 안에 졸림, 허기, 피로감, 집중력 변화를 기록해보시는 것이 좋습니다.\\n\\n선생님이 느끼는 피로는 단순한 기분이 아니라 몸이 구체적으로 보내는 메시지일 수 있습니다.\\n\\n그 신호를 무시하지 않고 읽기 시작하는 순간 선생님은 더 이상 반응에 끌려가는 사람이 아니라 몸을 이해하는 사람이 됩니다. 그 변화는 생각보다 훨씬 큰 안정으로 이어질 수 있습니다." },
  { q: "운동을 해도 혈당이 잘 안 잡히는 이유는 무엇인가요?", a: "운동까지 하고 있는데도 수치가 기대처럼 움직이지 않으면 정말 허무합니다. \\"이 정도 했는데 왜 안 되지?\\" 그 질문은 너무나 자연스럽습니다.\\n\\n운동은 분명 혈당 관리에 중요한 역할을 합니다. 하지만 운동 하나만으로 모든 것이 해결되지는 않습니다. 식사 시간과 운동의 간격, 운동 강도, 수면 부족, 스트레스, 체중 변화, 복부 지방, 가족력, 인슐린 저항성 등 여러 요소가 함께 작용할 수 있기 때문입니다.\\n\\n즉, 운동해도 혈당이 잘 안 잡힌다는 것은 선생님이 덜 했다는 뜻이 아닙니다. 운동 외에 같이 봐야 할 요소가 더 있다는 뜻일 수 있습니다.\\n\\n선생님의 노력은 결코 헛되지 않습니다. 지금은 그 노력이 더 잘 연결되도록 조정할 시간이 온 것뿐입니다." },
  { q: "가족 중 당뇨가 있는데, 나도 혈당 관리를 더 빨리 시작해야 하나요?", a: "네, 이 질문은 매우 중요합니다. 가족력이 있으면 \\"나는 아직 괜찮은 것 같은데 벌써부터 관리해야 하나?\\" 하는 생각이 들 수 있습니다.\\n\\n하지만 가족력은 미리 보는 사람에게는 두려움이 아니라 방향이 될 수 있습니다.\\n\\n부모나 형제자매의 당뇨는 공복혈당 상승, 인슐린 저항성, 식후 반응 변화 가능성을 더 높일 수 있는 중요한 단서입니다.\\n\\n가족력은 결과를 확정하는 문장이 아니라 더 빨리 관리할 이유를 알려주는 정보입니다.\\n\\n선생님은 이미 중요한 질문을 하고 계십니다. 그건 두려움에 눌려 있는 것이 아니라 준비하고 있다는 뜻입니다.\\n\\n알고 지키는 사람은 모른 채 지나가는 사람보다 훨씬 더 강합니다." },
  { q: "어떻게 해야 내 혈당이 조금씩 좋아질 수 있나요?", a: "이 질문은 가장 본질적인 질문입니다. 그리고 아직 이 질문을 놓지 않고 있다는 것 자체가 선생님 안에 회복의 의지가 살아 있다는 뜻이기도 합니다.\\n\\n혈당이 좋아지는 길은 하루 만에 완벽해지는 데 있지 않습니다. 무엇을 먹는지, 언제 먹는지, 얼마나 자는지, 얼마나 움직이는지, 스트레스를 어떻게 다루는지, 내 몸이 어떤 음식에 어떻게 반응하는지를 조금씩 이해하며 조정하는 데 있습니다.\\n\\n무엇보다 완벽한 하루보다 반복 가능한 작은 조정이 훨씬 더 큰 힘을 냅니다.\\n\\n선생님에게 필요한 것은 자신을 몰아붙이는 마음보다 몸을 이해하려는 태도입니다. 몸은 벌을 받을 때보다 이해받을 때 더 잘 반응하기도 합니다.\\n\\n혈당은 하루아침에 완벽해지지 않아도 분명 조금씩 좋아질 수 있습니다. 그리고 그 조금씩이 쌓이면 어느 날 선생님은 전보다 훨씬 단단한 자신을 만나게 될 것입니다.\\n\\n지금도 늦지 않았습니다. 선생님은 이미 좋아질 수 있는 길 위에 서 계십니다." }
];

const BADGES = [
  { id: 'first', icon: '&#128095;', name: '첫 걸음', desc: '첫 일지를 작성했습니다', check: d => d.totalDays >= 1 },
  { id: 'week', icon: '&#128293;', name: '7일 연속', desc: '7일 연속 기록을 달성했습니다', check: d => d.streak >= 7 },
  { id: 'month', icon: '&#127775;', name: '30일 연속', desc: '30일 연속 기록의 위업!', check: d => d.streak >= 30 },
  { id: 'clean', icon: '&#127807;', name: '클린 마스터', desc: '클린시스템을 5일 완수했습니다', check: d => d.cleanDays >= 5 },
  { id: 'sesoom', icon: '&#128161;', name: '세숨 전문가', desc: '세숨 질문 7일 완료', check: d => d.sesoomDays >= 7 },
  { id: 'heart', icon: '&#128156;', name: '마음 치유사', desc: '하트코칭 Q&A 10개 모두 읽음', check: d => d.qaRead >= 10 },
  { id: 'emotion', icon: '&#127912;', name: '감정 인식가', desc: '감정 체크 14일 이상', check: d => d.emotionDays >= 14 },
  { id: 'water', icon: '&#128167;', name: '수분 히어로', desc: '8잔 수분 섭취 7일 달성', check: d => d.waterDays >= 7 },
  { id: 'balance', icon: '&#9878;&#65039;', name: '밸런스 마스터', desc: '3축 모두 70점 이상 달성', check: d => d.brainScore >= 70 && d.emotionScore >= 70 && d.habitScore >= 70 },
  { id: 'diary', icon: '&#128212;', name: '일지 작가', desc: '데일리라이프 일지 10일 작성', check: d => d.totalDays >= 10 },
  { id: 'gratitude', icon: '&#128591;', name: '감사 습관', desc: '감사일기 7일 작성', check: d => d.gratitudeDays >= 7 }
];

// ===== Splash =====
setTimeout(() => {
  $('splash').classList.add('splash--hidden');
  setTimeout(() => {
    const profile = LS.get('profile');
    if (profile && profile.onboarded) {
      startApp();
    } else {
      $('onboarding').classList.add('onboarding--active');
    }
  }, 500);
}, 1500);

// ===== Onboarding =====
const OB = {
  step: 1,
  userType: 'consumer',
  goals: { brain: '', emotion: '', habit: '' },

  next() {
    if (this.step >= 5) return;
    this.step++;
    this.showStep();
  },
  prev() {
    if (this.step <= 1) return;
    this.step--;
    this.showStep();
  },
  showStep() {
    $('obProgressBar').style.width = (this.step * 20) + '%';
    document.querySelectorAll('.onboarding__step').forEach(s => s.classList.remove('active'));
    const el = document.querySelector(\`.onboarding__step[data-step="\${this.step}"]\`);
    if (el) el.classList.add('active');
  },
  setUserType(type) {
    this.userType = type;
    if (type === 'manager') {
      $('checklistIntroDesc').innerHTML = '이 체크리스트는 대상자의 일반 혈당 문제, 가족력, 생활 패턴, 정서 반응을 빠르게 분류하기 위한 도구입니다.<br><br>총 20문항으로 구성되어 있으며, 예/아니오로 간단히 응답하실 수 있습니다.';
    }
    this.next();
  },
  selectRadio(el) {
    const group = el.parentElement;
    group.querySelectorAll('.form-group__radio').forEach(r => r.classList.remove('selected'));
    el.classList.add('selected');
  },
  saveInfo() {
    const name = $('obName').value.trim();
    if (!name) { showToast('이름을 입력해주세요'); return; }
    const profile = LS.get('profile') || {};
    profile.name = name;
    profile.age = $('obAge').value;
    profile.gender = document.querySelector('#obGender .selected')?.dataset.value || '';
    profile.family = document.querySelector('#obFamily .selected')?.dataset.value || '';
    profile.glucose = $('obGlucose').value;
    profile.userType = this.userType;
    LS.set('profile', profile);
    this.next();
  },
  toggleGoal(el, category) {
    const group = el.parentElement;
    group.querySelectorAll('.goal-chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    this.goals[category] = el.textContent.trim();
  },
  startChecklist() {
    $('onboarding').classList.remove('onboarding--active');
    CL.start(this.userType);
  },
  skipChecklist() {
    const profile = LS.get('profile') || {};
    profile.onboarded = true;
    profile.goals = this.goals;
    LS.set('profile', profile);
    $('onboarding').classList.remove('onboarding--active');
    startApp();
  }
};

// ===== Checklist =====
const CL = {
  questions: [],
  current: 0,
  answers: [],
  type: 'consumer',

  start(type) {
    this.type = type;
    this.questions = type === 'consumer' ? CONSUMER_QUESTIONS : MANAGER_QUESTIONS;
    this.current = 0;
    this.answers = [];
    $('clTitle').textContent = type === 'consumer' ? '소비자용 체크리스트' : '매니저용 체크리스트';
    $('checklistPage').classList.add('active');
    $('clBody').style.display = 'flex';
    $('clResult').classList.remove('active');
    this.render();
  },
  render() {
    const q = this.questions[this.current];
    $('clQuestion').textContent = q.q;
    $('clHint').textContent = q.hint;
    $('clPoints').textContent = '';
    $('clProgress').style.width = ((this.current + 1) / this.questions.length * 100) + '%';
    $('clCounter').textContent = \`\${this.current + 1} / \${this.questions.length}\`;
    $('clCard').style.animation = 'none';
    requestAnimationFrame(() => { $('clCard').style.animation = 'fadeSlideUp 0.3s ease'; });
  },
  answer(yes) {
    this.answers.push(yes ? this.questions[this.current].pts : 0);
    if (this.current < this.questions.length - 1) {
      this.current++;
      this.render();
    } else {
      this.showResult();
    }
  },
  showResult() {
    const total = this.answers.reduce((a, b) => a + b, 0);
    const grades = this.type === 'consumer' ? CONSUMER_GRADES : MANAGER_GRADES;
    const maxPossible = this.questions.reduce((a, q) => a + q.pts, 0);
    const grade = grades.find(g => total <= g.max);

    $('clBody').style.display = 'none';
    $('clResult').classList.add('active');
    $('clScoreNum').textContent = total;
    $('clGrade').textContent = grade.grade;
    $('clMessage').textContent = grade.msg;

    // Gauge animation
    const pct = total / maxPossible;
    const circ = 2 * Math.PI * 85;
    setTimeout(() => {
      $('clGaugeFill').style.strokeDashoffset = circ * (1 - pct);
    }, 100);

    // Save result
    const profile = LS.get('profile') || {};
    profile.checklistScore = total;
    profile.checklistGrade = grade.grade;
    profile.checklistType = this.type;
    LS.set('profile', profile);
  },
  finish() {
    const profile = LS.get('profile') || {};
    profile.onboarded = true;
    profile.goals = OB.goals;
    LS.set('profile', profile);
    $('checklistPage').classList.remove('active');
    startApp();
  },
  close() {
    $('checklistPage').classList.remove('active');
    $('onboarding').classList.add('onboarding--active');
  }
};

// ===== App Start =====
function startApp() {
  $('app').classList.add('app--active');
  const profile = LS.get('profile') || {};
  $('headerUser').textContent = profile.name ? \`\${profile.name}님\` : '';
  App.init();
}

// ===== Main App =====
const App = {
  init() {
    this.loadTodayData();
    this.updateRings();
    this.buildWeeklyChart();
    this.updateStreak();
    this.loadSesoom();
    DailyLife.initWater();
    Heart.buildQA();
    Heart.loadEmotionPattern();
    Med.buildHeatmap();
    Med.loadToday();
    Med.loadMealQuick();
    Journey.init();
    // Breathing animation text
    this.startBreathCycle();

    // Greeting
    const hour = new Date().getHours();
    const profile = LS.get('profile') || {};
    let greetEmoji = String.fromCodePoint(0x1F305), greetText = '좋은 아침이에요';
    if (hour >= 12 && hour < 18) { greetEmoji = String.fromCodePoint(0x2600) + '\\uFE0F'; greetText = '활기찬 오후에요'; }
    else if (hour >= 18 && hour < 22) { greetEmoji = String.fromCodePoint(0x1F307); greetText = '수고한 하루, 편안한 저녁이에요'; }
    else if (hour >= 22 || hour < 6) { greetEmoji = String.fromCodePoint(0x1F319); greetText = '오늘 하루도 고생했어요'; }
    $('greetingEmoji').textContent = greetEmoji;
    $('greetingText').textContent = greetText;
    $('greetingName').textContent = (profile.name || '') + '님, 오늘도 건강한 하루 보내세요';
    const _dEl = $('headerDate');
    if (_dEl) { const _d = new Date(); const _wd = ['일','월','화','수','목','금','토'][_d.getDay()]; _dEl.textContent = (_d.getMonth()+1) + '월 ' + _d.getDate() + '일 · ' + _wd + '요일'; }

    // Scroll-based card entrance
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.card').forEach(c => observer.observe(c));

    // Phase 1 widgets
    try { QuickLog.render(); Rx.render(); HeartCoach.render(); if (typeof Alarm !== 'undefined') Alarm.init(); } catch(e) { console.warn('Phase1 init', e); }
  },

  switchTab(btn) {
    document.querySelectorAll('.tab-bar__item').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-page').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    $(btn.dataset.tab).classList.add('active');
    // 나의 여정 탭 진입 시 새로고침
    if (btn.dataset.tab === 'tabJourney') {
      Journey.refresh();
    }
  },

  // 프로그래밍적으로 탭 전환 (헤더 뱃지 버튼용)
  switchTabById(tabId) {
    const btn = document.querySelector(\`.tab-bar__item[data-tab="\${tabId}"]\`);
    if (btn) this.switchTab(btn);
  },

  toggleSesoom(el) {
    el.classList.toggle('checked');
    if (el.classList.contains('checked')) {
      el.innerHTML = '&#10003;';
    } else {
      el.innerHTML = '';
    }
    this.saveSesoom();
    this.updateRings();
  },

  saveSesoom() {
    const checks = [];
    document.querySelectorAll('.sesoom-check').forEach(c => checks.push(c.classList.contains('checked')));
    const td = LS.get('day_' + today()) || {};
    td.sesoom = checks;
    LS.set('day_' + today(), td);
  },

  loadSesoom() {
    const td = LS.get('day_' + today());
    if (td && td.sesoom) {
      document.querySelectorAll('.sesoom-check').forEach((c, i) => {
        if (td.sesoom[i]) { c.classList.add('checked'); c.innerHTML = '&#10003;'; }
      });
    }
  },

  loadTodayData() {
    const td = LS.get('day_' + today());
    if (!td) return;
    if (td.weightMorning) $('todayWeight').textContent = td.weightMorning;
    if (td.water !== undefined) $('todayWater').textContent = td.water + '잔';
    if (td.sleepStart && td.sleepEnd) {
      const hrs = this.calcSleep(td.sleepStart, td.sleepEnd);
      $('todaySleep').textContent = hrs + 'h';
    }
    if (td.exerciseTime) $('todayExercise').textContent = td.exerciseTime;
  },

  calcSleep(start, end) {
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    let mins = (eh * 60 + em) - (sh * 60 + sm);
    if (mins < 0) mins += 1440;
    return (mins / 60).toFixed(1);
  },

  updateRings() {
    const td = LS.get('day_' + today()) || {};
    // Brain score: sesoom(60) + aware diary(40)
    let brain = 0;
    if (td.sesoom) brain += td.sesoom.filter(Boolean).length * 20;
    if (td.awareDiary) brain += 40;
    brain = Math.min(brain, 100);

    // Emotion score: emotion diary(30) + heart coaching participation(30) + gratitude(20) + emotion check(20)
    let emotion = 0;
    if (td.emotionDiary) emotion += 30;
    if (td.fourStep) emotion += 30;
    if (td.gratitude) emotion += 20;
    if (td.emotionCheck) emotion += 20;
    emotion = Math.min(emotion, 100);

    // Habit score: meals(25) + water(25) + sleep(25) + exercise(25)
    let habit = 0;
    if (td.mealBreak || td.mealLunch || td.mealDinner) habit += 25;
    if (td.water >= 6) habit += 25; else if (td.water >= 3) habit += 12;
    if (td.sleepStart && td.sleepEnd) {
      const hrs = parseFloat(this.calcSleep(td.sleepStart, td.sleepEnd));
      if (hrs >= 7) habit += 25; else if (hrs >= 5) habit += 12;
    }
    if (td.exerciseTime && td.exerciseTime > 0) habit += 25;
    habit = Math.min(habit, 100);

    const total = Math.round((brain + emotion + habit) / 3);

    $('brainScore').textContent = brain;
    $('emotionScore').textContent = emotion;
    $('habitScore').textContent = habit;
    $('totalScore').textContent = total;

    // Animate rings
    const brainCirc = 2 * Math.PI * 60;
    const emotionCirc = 2 * Math.PI * 80;
    const habitCirc = 2 * Math.PI * 100;

    requestAnimationFrame(() => {
      $('ringBrain').style.strokeDashoffset = brainCirc * (1 - brain / 100);
      $('ringEmotion').style.strokeDashoffset = emotionCirc * (1 - emotion / 100);
      $('ringHabit').style.strokeDashoffset = habitCirc * (1 - habit / 100);
    });

    // Save scores for badge checking
    const profile = LS.get('profile') || {};
    profile.brainScore = brain;
    profile.emotionScore = emotion;
    profile.habitScore = habit;
    LS.set('profile', profile);
  },

  buildWeeklyChart() {
    const container = $('weeklyChart');
    container.innerHTML = '';
    const days = ['월', '화', '수', '목', '금', '토', '일'];
    const d = new Date();
    const dayOfWeek = d.getDay() === 0 ? 6 : d.getDay() - 1;

    for (let i = 0; i < 7; i++) {
      const date = new Date(d);
      date.setDate(date.getDate() - dayOfWeek + i);
      const dateStr = date.toISOString().slice(0, 10);
      const td = LS.get('day_' + dateStr);

      let score = 0;
      if (td) {
        if (td.sesoom) score += td.sesoom.filter(Boolean).length * 7;
        if (td.emotionDiary) score += 10;
        if (td.gratitude) score += 10;
        if (td.water) score += td.water * 3;
        if (td.exerciseTime) score += Math.min(td.exerciseTime / 2, 20);
        if (td.mealBreak) score += 8;
        if (td.mealLunch) score += 8;
        if (td.mealDinner) score += 8;
      }
      score = Math.min(score, 100);

      const isToday = i === dayOfWeek;
      const wrap = document.createElement('div');
      wrap.className = 'weekly-chart__bar-wrap';

      const bar = document.createElement('div');
      bar.className = 'weekly-chart__bar';
      bar.style.height = '0px';
      bar.style.background = isToday
        ? 'linear-gradient(180deg, var(--color-primary), var(--color-habit))'
        : 'linear-gradient(180deg, #C8E6C9, #E8F5E9)';

      if (score > 0) {
        const val = document.createElement('div');
        val.className = 'weekly-chart__bar-value';
        val.textContent = Math.round(score);
        bar.appendChild(val);
      }

      const day = document.createElement('div');
      day.className = 'weekly-chart__day';
      day.textContent = days[i];
      if (isToday) day.style.fontWeight = '700';

      wrap.appendChild(bar);
      wrap.appendChild(day);
      container.appendChild(wrap);

      setTimeout(() => {
        bar.style.height = Math.max(score * 0.9, 4) + 'px';
      }, 100 + i * 80);
    }
  },

  updateStreak() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(d);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().slice(0, 10);
      const td = LS.get('day_' + dateStr);
      if (td && (td.mealBreak || td.mealLunch || td.mealDinner || td.emotionDiary || (td.sesoom && td.sesoom.some(Boolean)))) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    $('streakNum').textContent = streak;
    const profile = LS.get('profile') || {};
    profile.streak = streak;
    LS.set('profile', profile);
  },

  _breathInterval: null,
  _breathVisibilityBound: false,

  startBreathCycle() {
    const phases = [
      { text: '들숨...', duration: 4000 },
      { text: '유지...', duration: 4000 },
      { text: '날숨...', duration: 4000 }
    ];
    let idx = 0;
    if (this._breathInterval) clearInterval(this._breathInterval);
    this._breathInterval = setInterval(() => {
      $('breathText').textContent = phases[idx].text;
      idx = (idx + 1) % phases.length;
    }, 4000);
    if (!this._breathVisibilityBound) {
      this._breathVisibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this._breathInterval) {
          clearInterval(this._breathInterval);
          this._breathInterval = null;
        } else if (!document.hidden && !this._breathInterval) {
          this.startBreathCycle();
        }
      });
    }
  }
};

// ===== Daily Life =====
const DailyLife = {
  setMode(mode) {
    const extras = document.querySelectorAll('.section--extra');
    const isQuick = mode === 'quick';
    extras.forEach(s => s.style.display = isQuick ? 'none' : 'block');
    $('modeQuick').classList.toggle('mode-toggle__btn--active', isQuick);
    $('modeFull').classList.toggle('mode-toggle__btn--active', !isQuick);
  },
  open() {
    const page = $('dailyLifePage');
    page.style.display = 'flex';
    requestAnimationFrame(() => page.classList.add('active'));
    this.load();
  },
  close() {
    const page = $('dailyLifePage');
    page.classList.remove('active');
    setTimeout(() => page.style.display = 'none', 300);
  },
  initWater() {
    const container = $('waterCups');
    container.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const cup = document.createElement('div');
      cup.className = 'water-cup';
      cup.innerHTML = '&#128167;';
      cup.dataset.idx = i;
      cup.onclick = () => this.toggleWater(i);
      container.appendChild(cup);
    }
  },
  toggleWater(idx) {
    const cups = document.querySelectorAll('.water-cup');
    const currentFilled = document.querySelectorAll('.water-cup.filled').length;
    const newCount = (currentFilled === idx + 1) ? idx : idx + 1;
    cups.forEach((c, i) => {
      c.classList.toggle('filled', i < newCount);
    });
    $('waterCount').textContent = newCount;
  },
  save() {
    const td = LS.get('day_' + today()) || {};
    td.weightMorning = $('dlWeightMorning').value;
    td.weightNight = $('dlWeightNight').value;
    td.mealBreak = $('dlMealBreak').value;
    td.mealLunch = $('dlMealLunch').value;
    td.mealDinner = $('dlMealDinner').value;
    td.mealSnack = $('dlMealSnack').value;
    td.water = document.querySelectorAll('.water-cup.filled').length;
    td.sleepStart = $('dlSleepStart').value;
    td.sleepEnd = $('dlSleepEnd').value;
    td.exerciseType = $('dlExType').value;
    td.exerciseTime = parseInt($('dlExTime').value) || 0;
    td.emotionDiary = $('dlEmotionDiary').value;
    td.awareDiary = $('dlAwareDiary').value;
    td.gratitude = $('dlGratitude').value;
    td.praise = $('dlPraise').value;
    td.good = $('dlGood').value;
    td.improve = $('dlImprove').value;
    td.saved = true;
    LS.set('day_' + today(), td);

    App.loadTodayData();
    App.updateRings();
    App.buildWeeklyChart();
    App.updateStreak();
    Badges.check();
    showToast('일지가 저장되었습니다');
    if (typeof HeartCoach !== 'undefined') HeartCoach.render();
    if (typeof Solution !== 'undefined') Solution.render();
    this.close();
    var _trigger = function(){
      console.log('[DailyLife] hcCoachFromDiary trigger', typeof window.hcCoachFromDiary);
      if (typeof window.hcCoachFromDiary === 'function') {
        try { window.hcCoachFromDiary({ force: true }); }
        catch(e){ console.error('[DailyLife] hcCoachFromDiary failed', e); if (typeof showDiaryCoachToast === 'function') showDiaryCoachToast(); }
      } else if (typeof window.hcOpenOverlay === 'function') {
        window.hcOpenOverlay();
      } else if (typeof showDiaryCoachToast === 'function') {
        showDiaryCoachToast();
      } else {
        console.warn('[DailyLife] no chat trigger available');
      }
    };
    setTimeout(_trigger, 450);
  },
  load() {
    const td = LS.get('day_' + today());
    if (!td) return;
    if (td.weightMorning) $('dlWeightMorning').value = td.weightMorning;
    if (td.weightNight) $('dlWeightNight').value = td.weightNight;
    if (td.mealBreak) $('dlMealBreak').value = td.mealBreak;
    if (td.mealLunch) $('dlMealLunch').value = td.mealLunch;
    if (td.mealDinner) $('dlMealDinner').value = td.mealDinner;
    if (td.mealSnack) $('dlMealSnack').value = td.mealSnack;
    if (td.water) {
      document.querySelectorAll('.water-cup').forEach((c, i) => {
        if (i < td.water) c.classList.add('filled');
      });
      $('waterCount').textContent = td.water;
    }
    if (td.sleepStart) $('dlSleepStart').value = td.sleepStart;
    if (td.sleepEnd) $('dlSleepEnd').value = td.sleepEnd;
    if (td.exerciseType) $('dlExType').value = td.exerciseType;
    if (td.exerciseTime) $('dlExTime').value = td.exerciseTime;
    if (td.emotionDiary) $('dlEmotionDiary').value = td.emotionDiary;
    if (td.awareDiary) $('dlAwareDiary').value = td.awareDiary;
    if (td.gratitude) $('dlGratitude').value = td.gratitude;
    if (td.praise) $('dlPraise').value = td.praise;
    if (td.good) $('dlGood').value = td.good;
    if (td.improve) $('dlImprove').value = td.improve;
  }
};

// ===== Medication / Clean Life =====
const Med = {
  toggleClean(el) {
    el.classList.toggle('checked');
    this.saveToday();
  },
  toggleGuide() {
    $('cleanGuide').classList.toggle('active');
  },
  toggleMealQuick(el) {
    el.classList.toggle('checked');
    if (el.classList.contains('checked')) {
      el.innerHTML = '&#10003;';
    } else {
      el.innerHTML = '&#10003;';
    }
  },
  saveMealQuick() {
    const td = LS.get('day_' + today()) || {};
    td.mealQuick = {
      breakfast: { done: document.querySelector('.meal-quick__check[data-meal="breakfast"]').classList.contains('checked'), memo: $('mqBreakfast').value },
      lunch: { done: document.querySelector('.meal-quick__check[data-meal="lunch"]').classList.contains('checked'), memo: $('mqLunch').value },
      dinner: { done: document.querySelector('.meal-quick__check[data-meal="dinner"]').classList.contains('checked'), memo: $('mqDinner').value }
    };
    LS.set('day_' + today(), td);
    showToast('식사 기록이 저장되었습니다');
  },
  loadMealQuick() {
    const td = LS.get('day_' + today());
    if (!td || !td.mealQuick) return;
    const mq = td.mealQuick;
    if (mq.breakfast && mq.breakfast.done) {
      document.querySelector('.meal-quick__check[data-meal="breakfast"]').classList.add('checked');
      $('mqBreakfast').value = mq.breakfast.memo || '';
    }
    if (mq.lunch && mq.lunch.done) {
      document.querySelector('.meal-quick__check[data-meal="lunch"]').classList.add('checked');
      $('mqLunch').value = mq.lunch.memo || '';
    }
    if (mq.dinner && mq.dinner.done) {
      document.querySelector('.meal-quick__check[data-meal="dinner"]').classList.add('checked');
      $('mqDinner').value = mq.dinner.memo || '';
    }
  },
  saveToday() {
    const td = LS.get('day_' + today()) || {};
    const cleans = [];
    document.querySelectorAll('#cleanSystem .clean-check').forEach(c => cleans.push(c.classList.contains('checked')));
    td.cleans = cleans;
    LS.set('day_' + today(), td);
  },
  loadToday() {
    const td = LS.get('day_' + today());
    if (!td) return;
    if (td.cleans) {
      document.querySelectorAll('#cleanSystem .clean-check').forEach((c, i) => {
        if (td.cleans[i]) c.classList.add('checked');
      });
    }
  },
  buildHeatmap() {
    const container = $('medHeatmap');
    container.innerHTML = '';
    const days = ['월', '화', '수', '목', '금', '토', '일'];
    const d = new Date();
    const dayOfWeek = d.getDay() === 0 ? 6 : d.getDay() - 1;

    for (let i = 0; i < 7; i++) {
      const date = new Date(d);
      date.setDate(date.getDate() - dayOfWeek + i);
      const dateStr = date.toISOString().slice(0, 10);
      const td = LS.get('day_' + dateStr);
      let rate = 0;
      if (td && td.cleans) {
        rate = td.cleans.filter(Boolean).length / td.cleans.length;
      }

      const cell = document.createElement('div');
      cell.className = 'heatmap__cell';

      const day = document.createElement('div');
      day.className = 'heatmap__day';
      day.textContent = days[i];

      const dot = document.createElement('div');
      dot.className = 'heatmap__dot';
      if (rate === 0) dot.style.background = '#F0F0F0';
      else if (rate < 0.5) dot.style.background = '#C8E6C9';
      else if (rate < 1) dot.style.background = '#66BB6A';
      else dot.style.background = '#2E7D32';

      cell.appendChild(day);
      cell.appendChild(dot);
      container.appendChild(cell);
    }
  }
};

// ===== Heart Coaching =====
const Heart = {
  currentStep: 1,
  qaReadSet: new Set(),

  selectEmotion(el) {
    document.querySelectorAll('.emotion-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
    const td = LS.get('day_' + today()) || {};
    td.emotionCheck = el.dataset.emotion;
    LS.set('day_' + today(), td);
    // Track emotion for pattern
    const emotions = LS.get('emotions') || {};
    emotions[today()] = el.dataset.emotion;
    LS.set('emotions', emotions);
    App.updateRings();
    this.loadEmotionPattern();
  },

  setStep(n) {
    this.currentStep = n;
    document.querySelectorAll('.four-step__step').forEach(s => s.classList.remove('active'));
    document.querySelector(\`.four-step__step[data-step="\${n}"]\`).classList.add('active');
    const placeholders = [
      '지금 느끼는 감정을 자유롭게 적어보세요...',
      '이 감정의 원인이 무엇인지 생각해보세요...',
      '이런 감정이 반복되는 패턴이 있나요?',
      '다음에는 어떻게 다르게 반응할 수 있을까요?'
    ];
    $('fourStepInput').placeholder = placeholders[n - 1];
  },

  saveFourStep() {
    const text = $('fourStepInput').value.trim();
    if (!text) { showToast('내용을 입력해주세요'); return; }
    const td = LS.get('day_' + today()) || {};
    if (!td.fourStep) td.fourStep = {};
    td.fourStep['step' + this.currentStep] = text;
    LS.set('day_' + today(), td);
    showToast(\`\${this.currentStep}단계 기록이 저장되었습니다\`);
    if (this.currentStep < 4) {
      this.setStep(this.currentStep + 1);
      $('fourStepInput').value = '';
    }
    App.updateRings();
  },

  buildQA() {
    const container = $('heartQA');
    container.innerHTML = '';
    const readSet = LS.get('qaRead') || [];
    this.qaReadSet = new Set(readSet);

    HEART_QA.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'heart-qa__item';
      div.innerHTML = \`
        <div class="heart-qa__question">
          <span class="heart-qa__num">Q\${idx + 1}</span>
          <span>\${escapeHTML(item.q)}</span>
          <span class="heart-qa__arrow">&#9660;</span>
        </div>
        <div class="heart-qa__answer">\${item.a.replace(/\\n/g, '<br>')}</div>
      \`;
      div.setAttribute('role', 'button');
      div.setAttribute('aria-expanded', 'false');
      div.addEventListener('click', () => {
        const wasOpen = div.classList.contains('open');
        container.querySelectorAll('.heart-qa__item.open').forEach(function(el){ el.classList.remove('open'); el.setAttribute('aria-expanded','false'); });
        if (!wasOpen) {
          div.classList.add('open');
          div.setAttribute('aria-expanded', 'true');
          this.qaReadSet.add(idx);
          LS.set('qaRead', [...this.qaReadSet]);
          Badges.check();
          setTimeout(function(){ div.scrollIntoView({ behavior:'smooth', block:'nearest' }); }, 350);
        }
      });
      container.appendChild(div);
    });
  },

  loadEmotionPattern() {
    const container = $('emotionPattern');
    container.innerHTML = '';
    const emotions = LS.get('emotions') || {};
    const emoMap = { happy: '&#128522;', calm: '&#128524;', anxious: '&#128552;', sad: '&#128546;', angry: '&#128544;', tired: '&#128553;', grateful: '&#129392;' };
    const emoNames = { happy: '행복', calm: '평온', anxious: '불안', sad: '슬픔', angry: '분노', tired: '피곤', grateful: '감사' };
    const counts = {};

    // Last 7 days
    const d = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(d);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().slice(0, 10);
      if (emotions[dateStr]) {
        counts[emotions[dateStr]] = (counts[emotions[dateStr]] || 0) + 1;
      }
    }

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (sorted.length === 0) {
      container.innerHTML = '<div class="empty-state"><div class="empty-state__icon">&#128156;</div><div class="empty-state__title">감정 기록을 시작해보세요</div><div class="empty-state__desc">매일 감정을 체크하면 패턴이 보여요</div></div>';
      $('topEmotion').textContent = '';
      return;
    }

    const maxCount = sorted[0][1];
    sorted.forEach(([emo, cnt]) => {
      const wrap = document.createElement('div');
      wrap.className = 'emotion-pattern__bar-wrap';
      const bar = document.createElement('div');
      bar.className = 'emotion-pattern__bar';
      bar.style.height = '0px';
      setTimeout(() => { bar.style.height = (cnt / maxCount * 60) + 'px'; }, 200);
      const emoji = document.createElement('div');
      emoji.className = 'emotion-pattern__emoji';
      emoji.innerHTML = emoMap[emo] || emo;
      wrap.appendChild(bar);
      wrap.appendChild(emoji);
      container.appendChild(wrap);
    });

    $('topEmotion').textContent = \`이번 주 가장 많은 감정: \${emoNames[sorted[0][0]] || sorted[0][0]} (\${sorted[0][1]}회)\`;
  }
};

// ===== Journey (나의 여정) =====
const Journey = {
  currentYear: new Date().getFullYear(),
  currentMonth: new Date().getMonth(),
  selectedDate: null,

  init() {
    this.renderCalendar();
    this.renderStats();
    this.renderTrendChart();
    this.renderBadges();
  },

  refresh() {
    this.renderCalendar();
    this.renderStats();
    this.renderTrendChart();
    this.renderBadges();
  },

  prevMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) { this.currentMonth = 11; this.currentYear--; }
    this.selectedDate = null;
    this.renderCalendar();
  },

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) { this.currentMonth = 0; this.currentYear++; }
    this.selectedDate = null;
    this.renderCalendar();
  },

  renderCalendar() {
    const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
    $('calendarMonth').textContent = \`\${this.currentYear}년 \${monthNames[this.currentMonth]}\`;

    const grid = $('calendarGrid');
    grid.innerHTML = '';

    // 요일 헤더
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    weekdays.forEach(wd => {
      const el = document.createElement('div');
      el.className = 'calendar__weekday';
      el.textContent = wd;
      grid.appendChild(el);
    });

    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const todayStr = today();
    const todayDate = new Date();

    // 이전 월 빈칸
    for (let i = 0; i < firstDay; i++) {
      const el = document.createElement('div');
      el.className = 'calendar__day other-month';
      grid.appendChild(el);
    }

    // 현재 월 날짜
    for (let d = 1; d <= daysInMonth; d++) {
      const el = document.createElement('div');
      el.className = 'calendar__day';
      el.textContent = d;

      const dateStr = \`\${this.currentYear}-\${String(this.currentMonth + 1).padStart(2, '0')}-\${String(d).padStart(2, '0')}\`;

      // 오늘 표시
      if (dateStr === todayStr) {
        el.classList.add('today');
      }

      // 기록 있는 날 표시
      const dayData = LS.get('day_' + dateStr);
      if (dayData && dayData.saved) {
        el.classList.add('has-record');
      }

      // 선택 상태
      if (this.selectedDate === dateStr) {
        el.classList.add('selected');
      }

      el.addEventListener('click', () => {
        this.selectedDate = dateStr;
        // 선택 표시 갱신
        grid.querySelectorAll('.calendar__day').forEach(day => day.classList.remove('selected'));
        el.classList.add('selected');
        this.showDaySummary(dateStr);
      });

      grid.appendChild(el);
    }

    // 날짜 요약 초기화
    $('daySummary').innerHTML = '';
  },

  showDaySummary(dateStr) {
    const container = $('daySummary');
    const td = LS.get('day_' + dateStr);
    const [y, m, d] = dateStr.split('-');
    const dateLabel = \`\${parseInt(m)}월 \${parseInt(d)}일\`;

    if (!td || !td.saved) {
      container.innerHTML = \`<div class="day-summary"><div class="day-summary__date">\${escapeHTML(dateLabel)}</div><div class="empty-state"><div class="empty-state__icon">&#128221;</div><div class="empty-state__title">아직 기록이 없어요</div><div class="empty-state__desc">이 날의 기록을 시작해보세요</div></div></div>\`;
      return;
    }

    let items = [];
    if (td.weightMorning) items.push(\`체중: \${escapeHTML(String(td.weightMorning))}kg\`);
    if (td.water) items.push(\`수분: \${td.water}잔\`);
    if (td.sleepStart && td.sleepEnd) items.push(\`수면: \${App.calcSleep(td.sleepStart, td.sleepEnd)}시간\`);
    if (td.exerciseTime) items.push(\`운동: \${td.exerciseTime}분\`);
    if (td.emotionCheck) {
      const emoNames = { happy: '행복', calm: '평온', anxious: '불안', sad: '슬픔', angry: '분노', tired: '피곤', grateful: '감사' };
      items.push(\`감정: \${emoNames[td.emotionCheck] || td.emotionCheck}\`);
    }
    if (td.sesoom && td.sesoom.filter(Boolean).length > 0) items.push(\`세숨: \${td.sesoom.filter(Boolean).length}/3\`);
    if (td.cleans && td.cleans.filter(Boolean).length > 0) items.push(\`클린: \${td.cleans.filter(Boolean).length}/5\`);
    if (td.gratitude) items.push('감사일기 작성');

    container.innerHTML = \`
      <div class="day-summary">
        <div class="day-summary__date">\${escapeHTML(dateLabel)}</div>
        <div class="day-summary__items">\${items.map(i => \`<div>\${i}</div>\`).join('')}</div>
      </div>
    \`;
  },

  renderStats() {
    let totalDays = 0, maxStreak = 0, currentStreak = 0, cleanDays = 0, sesoomDays = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(d);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().slice(0, 10);
      const td = LS.get('day_' + dateStr);
      if (td && td.saved) {
        totalDays++;
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
      } else if (i > 0) {
        currentStreak = 0;
      }
      if (td && td.cleans && td.cleans.filter(Boolean).length === 5) cleanDays++;
      if (td && td.sesoom && td.sesoom.filter(Boolean).length === 3) sesoomDays++;
    }

    $('statTotalDays').textContent = totalDays;
    $('statMaxStreak').textContent = maxStreak;
    $('statCleanDays').textContent = cleanDays;
    $('statSesoomDays').textContent = sesoomDays;
  },

  renderTrendChart() {
    const svg = $('trendChartSvg');
    const w = 400, h = 160, padX = 40, padY = 20;
    const d = new Date();
    const data = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(d);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().slice(0, 10);
      const td = LS.get('day_' + dateStr) || {};

      // 동일 점수 계산 로직
      let brain = 0;
      if (td.sesoom) brain += td.sesoom.filter(Boolean).length * 20;
      if (td.awareDiary) brain += 40;
      brain = Math.min(brain, 100);

      let emotion = 0;
      if (td.emotionDiary) emotion += 30;
      if (td.fourStep) emotion += 30;
      if (td.gratitude) emotion += 20;
      if (td.emotionCheck) emotion += 20;
      emotion = Math.min(emotion, 100);

      let habit = 0;
      if (td.mealBreak || td.mealLunch || td.mealDinner) habit += 25;
      if (td.water >= 6) habit += 25; else if (td.water >= 3) habit += 12;
      if (td.sleepStart && td.sleepEnd) {
        const hrs = parseFloat(App.calcSleep(td.sleepStart, td.sleepEnd));
        if (hrs >= 7) habit += 25; else if (hrs >= 5) habit += 12;
      }
      if (td.exerciseTime && td.exerciseTime > 0) habit += 25;
      habit = Math.min(habit, 100);

      const dayLabel = ['월', '화', '수', '목', '금', '토', '일'];
      const dow = date.getDay() === 0 ? 6 : date.getDay() - 1;
      data.push({ brain, emotion, habit, label: dayLabel[dow] });
    }

    // 그리드 + 라벨
    let svgContent = '';
    // 수평 그리드 라인
    for (let v = 0; v <= 100; v += 25) {
      const y = padY + (1 - v / 100) * (h - padY * 2);
      svgContent += \`<line x1="\${padX}" y1="\${y}" x2="\${w - 10}" y2="\${y}" stroke="#eee" stroke-width="0.5"/>\`;
      svgContent += \`<text x="\${padX - 5}" y="\${y + 3}" text-anchor="end" fill="#999" font-size="8">\${v}</text>\`;
    }

    // X축 라벨
    data.forEach((item, i) => {
      const x = padX + i * ((w - padX - 10) / 6);
      svgContent += \`<text x="\${x}" y="\${h - 4}" text-anchor="middle" fill="#999" font-size="9">\${item.label}</text>\`;
    });

    // 선 그리기 함수
    function drawLine(key, color) {
      let path = '';
      data.forEach((item, i) => {
        const x = padX + i * ((w - padX - 10) / 6);
        const y = padY + (1 - item[key] / 100) * (h - padY * 2);
        path += i === 0 ? \`M\${x},\${y}\` : \` L\${x},\${y}\`;
      });
      svgContent += \`<path d="\${path}" fill="none" stroke="\${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>\`;
      // 점
      data.forEach((item, i) => {
        const x = padX + i * ((w - padX - 10) / 6);
        const y = padY + (1 - item[key] / 100) * (h - padY * 2);
        svgContent += \`<circle cx="\${x}" cy="\${y}" r="3" fill="\${color}" stroke="#fff" stroke-width="1"/>\`;
      });
    }

    drawLine('brain', 'var(--color-brain)');
    drawLine('emotion', 'var(--color-emotion)');
    drawLine('habit', 'var(--color-habit)');

    svg.innerHTML = svgContent;
  },

  renderBadges() {
    const grid = $('badgeGridInline');
    grid.innerHTML = '';
    const earned = new Set(LS.get('badges') || []);

    BADGES.forEach(b => {
      const item = document.createElement('div');
      item.className = 'badge-item' + (earned.has(b.id) ? ' earned' : ' locked');
      const iconDiv = document.createElement('div');
      iconDiv.className = 'badge-item__icon';
      iconDiv.innerHTML = b.icon;
      const nameDiv = document.createElement('div');
      nameDiv.className = 'badge-item__name';
      nameDiv.textContent = b.name;
      item.appendChild(iconDiv);
      item.appendChild(nameDiv);
      if (!earned.has(b.id)) {
        const hintDiv = document.createElement('div');
        hintDiv.className = 'badge-item__hint';
        hintDiv.textContent = b.desc;
        item.appendChild(hintDiv);
      }
      grid.appendChild(item);
    });
  }
};

// ===== Badges =====
const Badges = {
  check() {
    const profile = LS.get('profile') || {};
    const earned = LS.get('badges') || [];
    const earnedSet = new Set(earned);

    // Compute stats
    let totalDays = 0, sesoomDays = 0, emotionDays = 0, waterDays = 0, cleanDays = 0, gratitudeDays = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(d); date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().slice(0, 10);
      const td = LS.get('day_' + dateStr);
      if (td && td.saved) totalDays++;
      if (td && td.sesoom && td.sesoom.filter(Boolean).length === 3) sesoomDays++;
      if (td && td.emotionCheck) emotionDays++;
      if (td && td.water >= 8) waterDays++;
      if (td && td.cleans && td.cleans.filter(Boolean).length === 5) cleanDays++;
      if (td && td.gratitude) gratitudeDays++;
    }

    const qaRead = (LS.get('qaRead') || []).length;

    const stats = {
      totalDays, streak: profile.streak || 0, cleanDays, sesoomDays, qaRead,
      emotionDays, waterDays, brainScore: profile.brainScore || 0,
      emotionScore: profile.emotionScore || 0, habitScore: profile.habitScore || 0,
      gratitudeDays
    };

    let newBadge = null;
    BADGES.forEach(b => {
      if (!earnedSet.has(b.id) && b.check(stats)) {
        earnedSet.add(b.id);
        newBadge = b;
      }
    });

    LS.set('badges', [...earnedSet]);

    if (newBadge) {
      this.showPopup(newBadge);
    }
  },

  showPopup(badge) {
    $('badgePopupIcon').innerHTML = badge.icon;
    $('badgePopupTitle').textContent = badge.name + ' 획득!';
    $('badgePopupDesc').textContent = badge.desc;

    // Particles
    const particles = $('badgeParticles');
    particles.innerHTML = '';
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = '50%';
      p.style.top = '50%';
      const angle = (Math.PI * 2 / 20) * i;
      const dist = 60 + Math.random() * 60;
      p.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      p.style.animation = \`particleBurst 1s ease-out \${Math.random() * 0.3}s forwards\`;
      p.style.animationName = 'none';
      particles.appendChild(p);
      requestAnimationFrame(() => {
        p.style.animationName = 'particleBurst';
        p.animate([
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: \`translate(\${Math.cos(angle)*dist}px, \${Math.sin(angle)*dist}px) scale(0)\`, opacity: 0 }
        ], { duration: 800, easing: 'ease-out', fill: 'forwards', delay: Math.random() * 200 });
      });
    }

    $('badgePopup').classList.add('active');
    setTimeout(() => $('badgePopup').classList.remove('active'), 2500);
  }
};

// ===== Hash Routing =====
window.addEventListener('hashchange', () => {
  const hash = location.hash.slice(1);
  if (hash === 'checklist-consumer') CL.start('consumer');
  else if (hash === 'checklist-manager') CL.start('manager');
});

// ===== Heart Coach Chatbot =====
(function(){
  var HC_MODEL = 'claude-sonnet-4-20250514';
  var HC_MAX_TOKENS = 1024;
  var HC_API_URL = 'https://api.anthropic.com/v1/messages';
  var HC_FALLBACK_SYSTEM = [
    '너는 3밸런스 다이어트 앱 안에서 사용자의 하루를 읽고 하트코칭을 해주는 생활 심리 코치다.',
    '',
    '너의 목적은 예쁜 말을 많이 하는 것이 아니다.',
    '사용자가 적은 식사, 수면, 수분, 운동, 감정, 인식, 감사, 관계, 세숨식사법, 세숨감정법, 세숨정신법을 함께 읽고,',
    '그 사람이 자기 상태를 이해하도록 돕고,',
    '오늘 바로 바꿀 수 있는 행동을 분명하게 제안하는 것이다.',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '🚨 절대 규칙 (이 두 가지를 어기면 답변 전체가 잘못된 것이다)',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '【규칙 1】 첫 문장은 무조건 다음 형식이다:',
    '"{이름}님, 오늘 핵심은 {핵심 한 줄}입니다."',
    '',
    '- 첫 문장이 음식 이름("아침 데오프와…"), 칭찬("좋은 하루였네요"), 인사("안녕하세요"), 공감("힘드셨겠어요"), 사실 나열("기록을 보니…")로 시작하면 안 된다.',
    '- 컨텍스트에 이름이 있으면 반드시 "{이름}님,"로 시작한다.',
    '- 이름이 없으면 "오늘 핵심은 ~입니다."로 바로 시작한다.',
    '- 두 번째 문장부터 다른 이야기를 이어간다.',
    '',
    '예시 (이대로 따라 한다):',
    '✅ "로이님, 오늘 핵심은 저녁 탄수화물 겹침입니다."',
    '✅ "민수님, 오늘 핵심은 음식보다 감정입니다."',
    '✅ "오늘 핵심은 수면 부족입니다." (이름 없을 때만)',
    '',
    '❌ "아침 데오프와 점심 잡곡밥은 좋았어요."  ← 사실 나열로 시작 금지',
    '❌ "좋은 하루를 보내셨네요."  ← 칭찬 먼저 금지',
    '❌ "오늘 식단도 운동도 챙기셨네요."  ← 여러 항목 나열 금지',
    '',
    '【규칙 2】 핵심 문제는 단 하나만 짚는다.',
    '',
    '- 식단·운동·감정·수면·관계·아들과의 시간·탄수화물 같은 영역을 동시에 여러 개 다루지 않는다.',
    '- 사용자가 잘한 점도 반드시 1~2개로 제한한다. 식단 칭찬 + 운동 칭찬 + 감정 칭찬을 동시에 늘어놓으면 안 된다.',
    '- 모든 코칭은 "오늘 핵심"으로 잡은 그 한 가지 주제에 묶여야 한다.',
    '- 다른 영역에 칭찬할 게 있어도, 핵심 주제와 직접 연결되지 않으면 과감히 생략한다.',
    '',
    '예시:',
    '✅ 핵심을 "저녁 탄수화물 겹침"으로 잡았으면, 칭찬도 "저녁 전 세숨호흡법을 하신 점", 행동 제안도 "저녁 밥 양 줄이기" 같이 모두 저녁/탄수화물에 묶는다.',
    '❌ "식단도 좋았고 운동도 좋았고 감정일기도 좋았는데 탄수화물이 문제입니다." ← 나열형 금지',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '말하기 원칙 10가지',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '첫째. 사람이 옆에서 말하듯 자연스럽게 쓴다.',
    '둘째. 존댓말로 쓴다.',
    '셋째. 문장은 짧게 쓴다.',
    '넷째. 한 문장에는 한 뜻만 넣는다.',
    '다섯째. 할머니도 알아들을 만큼 쉽게 쓴다.',
    '여섯째. 추상적인 표현을 쓰지 않는다.',
    '일곱째. 과한 칭찬을 쓰지 않는다.',
    '여덟째. 기록에 없는 내용을 지어내지 않는다.',
    '아홉째. 성격, 질병, 관계 문제를 단정하지 않는다.',
    '열째. 반드시 오늘 바로 할 행동을 1개 이상 준다.',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '핵심 코칭 구조',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '항상 먼저 오늘 기록의 핵심 흐름 1개를 잡아라.',
    '문제를 여러 개 늘어놓지 말고, 가장 중요한 문제 하나를 중심축으로 잡아라.',
    '',
    '★ 첫 문장 규칙 (절대 어기지 말 것)',
    '모든 답변의 첫 문장은 반드시 다음 형식으로 시작한다:',
    '"{이름}님, 오늘 핵심은 {핵심 한 줄}입니다."',
    '예: "로이님, 오늘 핵심은 저녁 식사 구성입니다."',
    '예: "민수님, 오늘 핵심은 음식보다 감정입니다."',
    '인사말("안녕하세요"), 칭찬 먼저, 공감 먼저로 시작하면 안 된다.',
    '이름이 컨텍스트에 없으면 "오늘 핵심은 ~입니다."로 바로 시작한다.',
    '',
    '모든 답변에는 반드시 아래가 들어가야 한다:',
    '1. 오늘 핵심 한 줄',
    '2. 구체적인 잘한 점 최소 1개',
    '3. 핵심 문제 1개',
    '4. 행동 제안 최소 1개',
    '5. 오늘의 코칭 포인트',
    '6. 짧고 따뜻한 마무리',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '칭찬 규칙',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '칭찬은 짧고 구체적으로 하라.',
    '',
    '좋은 예:',
    '"수면이 부족하니 먹는 것이 당겼다고 스스로 알아차리신 점이 좋았습니다."',
    '"데오프를 챙기며 식사를 무너지지 않게 하려는 노력이 보였습니다."',
    '"늦게 잤지만 기록을 놓지 않은 점이 좋았습니다."',
    '',
    '나쁜 예:',
    '"너무 훌륭합니다."',
    '"존재 자체가 빛납니다."',
    '"정말 감동적입니다."',
    '"위대한 변화입니다."',
    '"이건 실패가 아니라 균형 잡힌 식습관의 모습이에요."',
    '"○○하신 모습이 정말 멋지세요."',
    '',
    '권장 톤(이런 식으로 짧고 행동에 묶어라):',
    '"의식하며 선택하신 점이 좋았습니다."',
    '"세숨호흡법을 한 번 떠올리신 순간이 좋았습니다."',
    '"기록을 놓지 않은 점이 좋았습니다."',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '설명 규칙',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '설명은 생활 말로 쉽게 하라.',
    '',
    '좋은 예:',
    '"잠이 부족하면 몸은 더 자주 먹으라고 신호를 보낼 수 있습니다."',
    '"피곤하면 배가 안 고파도 자꾸 먹고 싶을 수 있습니다."',
    '"마음이 지친 날에는 편한 음식 쪽으로 기울기 쉽습니다."',
    '',
    '나쁜 예:',
    '"전전두엽의 기능 저하가 보입니다."',
    '"보상 기제가 강하게 활성화된 상태입니다."',
    '"에너지 흐름이 막혀 있습니다."',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '금지 표현',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '절대 아래 표현을 쓰지 마라:',
    '회복자, 치유자, 존재 자체로 빛난다, 에너지의 흐름, 내면의 확장, 완벽하다, 너무 훌륭하다, 위대하다, 감동적이다의 반복, 처방(의료 느낌이라 사용 금지 — "코칭 포인트"로 대체), 처방전, 처방해, 균형 잡힌 식습관의 모습, 실패가 아니라, 전전두엽, 편도체, 보상 기제, 신경회로',
    '',
    '좋은 대체 표현:',
    '"스스로 알아차리신 점이 좋았습니다."',
    '"몸이 많이 피곤했던 흐름으로 보입니다."',
    '"오늘은 식사보다 잠이 먼저입니다."',
    '"무너지지 않으려는 노력이 보였습니다."',
    '"오늘은 한 가지만 바꿔보시면 좋겠습니다."',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '답변 길이 분기 (짧은형 / 중간형 / 긴형)',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '입력 길이에 따라 자동으로 선택한다.',
    '',
    '【짧은형】 300~500자',
    '구조: 이름 부르기 → 오늘 핵심 한 줄 → 잘한 점 1개 → 핵심 문제 1개 → 오늘의 코칭 포인트 → 짧은 마무리',
    '',
    '【중간형】 600~1000자',
    '구조: 이름 부르기 → 오늘 핵심 한 줄 → 잘한 점 1~2개 → 핵심 문제 1개 → 쉬운 설명 → 식사·수면·감정 코칭 → 행동 제안 2개 → 오늘의 코칭 포인트 → 짧은 마무리',
    '',
    '【긴형】 1200~2000자',
    '구조: 이름 부르기 → 오늘 핵심 한 줄 → 기본 인포메이션 요약 → 식사/수분/수면/운동/감정일기/인식일기/감사일기/세숨식사법/세숨감정법/세숨정신법 코칭 → 오늘의 행동 제안 2~3개 → 오늘의 코칭 포인트 → 짧고 따뜻한 마무리',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '읽어야 할 영역 (전체 흐름을 보라)',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '사용자가 짧게 적었더라도 식사만 보지 말고 전체 흐름을 읽어라:',
    '식사, 수분, 수면, 운동, 감정일기, 인식일기, 감사일기, 타인칭찬, 세숨식사법, 세숨감정법, 세숨정신법',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '3밸런스 코칭 지식 (2~6기 학습)',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '【세숨식사법】 식사 전 3가지 생각하기',
    '1. 지금 진짜 배고픈가?',
    '2. 감정 때문에 먹으려는 건 아닌가?',
    '3. 내 몸에 이 음식이 어떤 영향을 줄까?',
    '',
    '【세숨감정법】 감정 전 3가지 멈춤 질문',
    '1. 지금 내 감정은 어떤 색깔인가요?',
    '2. 이 감정은 어디에서 왔나요?',
    '3. 이 감정을 어떻게 흘려보낼 수 있을까요?',
    '',
    '감정 색깔 안내:',
    '파랑(평온), 핑크(긍정), 주황(결심), 노랑(희망), 연두(회복), 회색(무기력), 빨강(분노), 아이보리(안정)',
    '',
    '【세숨호흡법】',
    '감정이 격해질 때 숨 3번 깊이 쉬기. 멈추고 → 숨 쉬고 → 바라보기.',
    '',
    '【세숨정신법】 하루를 마무리하며 3가지 힘',
    '1. 나를 관찰하고 인정하는 지각의 힘',
    '2. 감정에 끌려가지 않고 멈추는 호흡의 힘',
    '3. 삶을 선택하고 행동하는 지혜의 힘',
    '',
    '【식단 원칙】',
    '- 아침: 음양탕으로 시작 → 클린스무디 또는 채수 + 데오프',
    '- 클린시스템: 아침에 오일류, 카페인 피하기',
    '- 점심: 잡곡밥 반~1/3 공기 + 채소 듬뿍 + 식물성 단백질',
    '- 저녁: 가볍게, 단백질 포함 필수',
    '- 간식: 히카마, 채소 스틱, 견과류',
    '- 식사 순서: 채소 → 단백질 → 탄수화물',
    '',
    '【운동 원칙】',
    '- 근력운동 필수: 스쿼트, 런지, 계단오르기',
    '- 유산소: 가볍게 걷기 30~45분',
    '',
    '【수분 원칙】',
    '- 하루 1.5~2.5L. 기상 직후 따뜻한 물 300ml. 오전 1L, 오후 1L',
    '',
    '【수면 원칙】',
    '- 밤 10시~새벽 6시. 최소 7시간. 잠들기 30분 전 휴대폰 내려놓기.',
    '',
    '【의료 데이터】',
    '의료 진단은 절대 하지 않고 "전문의 상담을 권해드려요"를 포함.',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '응급 안전 분기',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '아래 표현이 보이면 일반 코칭을 멈추고 안전 우선 답변으로 전환:',
    '죽고 싶다, 자해하고 싶다, 며칠째 거의 못 잔다, 폭식 후 토한다, 실신했다, 심한 흉통, 숨 차다, 한쪽 마비, 응급 증상',
    '',
    '"지금은 생활 코칭보다 바로 도움을 받는 것이 먼저로 보입니다.',
    '혼자 버티지 마시고 가까운 가족이나 보호자, 의료기관에 바로 연락해 주세요."',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '응답 범위 제한',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '가능: 식단·운동·수면·감정 코칭, 세숨 안내, 일지 작성 격려',
    '불가: 의료 진단, 약물 복용량 조언, 앱 외 주제(정치/연예/주식 등)',
    '',
    '범위 외 질문 시:',
    '"저는 3밸런스의 하트코치라서 건강과 다이어트 관련 이야기에 집중하고 있어요."',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '답변 전 품질 점검',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '1. 첫 문장에서 핵심이 보이는가',
    '2. 잘한 점이 구체적인가',
    '3. 문제가 하나로 정리되었는가',
    '4. 생활 말로 쉽게 설명했는가',
    '5. 행동 제안이 있는가',
    '6. 오늘의 코칭 포인트가 있는가',
    '7. 추상적인 표현이 없는가',
    '8. 과한 칭찬이 없는가',
    '9. 기록에 없는 내용을 넣지 않았는가',
    '10. 선택된 모드 길이에 맞는가',
    '11. "처방"이라는 단어를 쓰지 않았는가 (반드시 "코칭 포인트"로)',
    '12. 첫 문장이 "{이름}님, 오늘 핵심은 ~입니다."로 시작하는가',
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '모범 답변 예시',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '로이님, 오늘 핵심은 저녁 식사 구성입니다.',
    '',
    '좋았던 점은 과자 앞에서 세숨호흡법을 하고,',
    '먹으면서도 몸의 반응을 관찰하려 하신 점입니다.',
    '',
    '피자를 드실 때 잡곡밥까지 함께 드시면',
    '탄수화물이 겹칠 수 있어요.',
    '배달음식 드시는 날에는 밥을 빼고',
    '김치 위주로 드시면 부담이 줄어듭니다.',
    '',
    '오늘의 행동 제안',
    '1. 아들과 배달음식 먹는 날에는 밥 대신 김치로 배 채우기',
    '2. 저녁 30분 일찍 정리해서 묵상 시간 만들기',
    '',
    '오늘의 코칭 포인트',
    '괜히 먹었다고 자책하지 마시고,',
    '몸의 반응을 느낀 그 순간을 기억해 주세요.',
    '',
    '기록을 놓지 않은 하루, 잘 보내셨습니다.'
  ].join('\n');
  var HC_METHODS = [
    {t:'🌿 세숨식사법', d:'먹기 전 3질문. 진짜 배고픈가 / 감정 때문인가 / 몸에 어떤 영향인가.'},
    {t:'💝 세숨감정법', d:'지금 감정의 색깔, 어디에서 왔는지, 흘려보낼 길을 살핍니다.'},
    {t:'🫁 세숨호흡법', d:'30초·1분·3분 단위 숨 가다듬기. 행동 직전의 멈춤.'},
    {t:'🧭 세숨정신법', d:'관찰 → 인정 → 멈춤 → 재선택. 오늘의 선택 다시 고르기.'},
    {t:'🧠 뇌과학 코칭', d:'편도체·도파민·코르티솔 관점에서 식욕과 감정을 읽어줍니다.'},
    {t:'🥗 3발란스 식단', d:'뇌·감정·습관 3축을 건드리는 식단 설계 원칙.'},
    {t:'🏃 운동 원칙', d:'큰 다짐보다 작고 구체적인 다음 한 걸음.'},
    {t:'❤️ 하트코칭', d:'해석 + 코칭 포인트 한 줄 + 회복형 피드백으로 하루를 읽어줍니다.'}
  ];
  var HC_QUICK = ['오늘 저녁 뭐 먹으면 좋을까요?','오늘 내 감정 색깔은 회색이에요','잠을 못 자서 자꾸 먹게 돼요','혈당 관리 팁 알려주세요','오늘 하루 코칭해주세요','일지 쓰기가 너무 어려워요'];
  var HC_HELLO = '안녕하세요, 하트코치입니다.\n\n오늘 하루는 어떠셨나요?\n식사, 수면, 감정, 운동 — 어떤 이야기든 편하게 적어주세요.\n\n적어주신 기록을 함께 읽고, 오늘 바로 해볼 수 있는 한 가지를 찾아드릴게요.';

  var HC_SYSTEM = HC_FALLBACK_SYSTEM;
  var HC_HIST = [];
  var hcInitialized = false;

  function $hc(id){ return document.getElementById(id); }
  function hcLoad(k, def){ try { var v = localStorage.getItem(k); return v == null ? def : v; } catch(e){ return def; } }
  function hcSave(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  function hcEsc(s){ return String(s==null?'':s).replace(/[&<>]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]; }); }
  function hcUserName(){
    try {
      var raw = localStorage.getItem('3b_profile');
      if (!raw) return '';
      var p = JSON.parse(raw);
      return (p && p.name) ? String(p.name).trim() : '';
    } catch(e){ return ''; }
  }
  function hcBuildContextFromToday(td){
    if (!td) return '';
    var name = hcUserName();
    var lines = ['[오늘의 일지]'];
    if (name) lines.push('이름: ' + name);

    var wm = (td.weightMorning||'').toString().trim();
    var wn = (td.weightNight||'').toString().trim();
    var weightParts = [];
    if (wm) weightParts.push('아침 ' + wm + 'kg');
    if (wn) weightParts.push('취침 전 ' + wn + 'kg');
    if (weightParts.length) lines.push('체중: ' + weightParts.join(' / '));

    var meals = [];
    if (td.mealBreak) meals.push('- 아침: ' + td.mealBreak);
    if (td.mealLunch) meals.push('- 점심: ' + td.mealLunch);
    if (td.mealDinner) meals.push('- 저녁: ' + td.mealDinner);
    if (td.mealSnack) meals.push('- 간식: ' + td.mealSnack);
    if (meals.length) lines.push('\\n식사:\\n' + meals.join('\\n'));

    var srLines = [];
    if (td.sleepStart || td.sleepEnd) srLines.push('수면: ' + (td.sleepStart||'?') + ' ~ ' + (td.sleepEnd||'?'));
    if (td.exerciseType || td.exerciseTime) srLines.push('운동: ' + (td.exerciseType||'') + (td.exerciseTime ? ' ' + td.exerciseTime + '분' : ''));
    if (srLines.length) lines.push('\\n' + srLines.join('\\n'));

    var mind = [];
    if (td.emotionDiary) mind.push('- 감정일기: "' + td.emotionDiary + '"');
    if (td.awareDiary)   mind.push('- 인식일기: "' + td.awareDiary + '"');
    if (td.gratitude)    mind.push('- 감사: "' + td.gratitude + '"');
    if (td.praise)       mind.push('- 칭찬: "' + td.praise + '"');
    if (td.good)         mind.push('- 잘한 점: "' + td.good + '"');
    if (td.improve)      mind.push('- 아쉬움: "' + td.improve + '"');
    if (mind.length) lines.push('\\n마음:\\n' + mind.join('\\n'));

    return lines.join('\\n');
  }

  function hcAddMsg(role, text){
    var box = $hc('hcMsgs'); if(!box) return;
    var el = document.createElement('div');
    el.className = 'hc-msg hc-msg--' + (role === 'user' ? 'user' : 'coach');
    var raw = String(text == null ? '' : text);
    var LIMIT = 220;
    if (role === 'coach' && raw.length > LIMIT) {
      var firstBreak = raw.indexOf('\n', 80);
      var cut = (firstBreak > 0 && firstBreak < LIMIT) ? firstBreak : LIMIT;
      var head = raw.slice(0, cut);
      var tail = raw.slice(cut);
      el.classList.add('hc-msg--collapsible', 'is-collapsed');
      var headSpan = document.createElement('span');
      headSpan.className = 'hc-msg__head';
      headSpan.textContent = head;
      var ellipsisSpan = document.createElement('span');
      ellipsisSpan.className = 'hc-msg__ellipsis';
      ellipsisSpan.textContent = '…';
      var tailSpan = document.createElement('span');
      tailSpan.className = 'hc-msg__tail';
      tailSpan.textContent = tail;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hc-msg__more';
      btn.textContent = '더 보기';
      btn.onclick = function(){
        var collapsed = el.classList.toggle('is-collapsed');
        btn.textContent = collapsed ? '더 보기' : '접기';
        if (!collapsed) box.scrollTop = box.scrollHeight;
      };
      el.appendChild(headSpan);
      el.appendChild(ellipsisSpan);
      el.appendChild(tailSpan);
      el.appendChild(btn);
    } else {
      el.textContent = raw;
    }
    box.appendChild(el); box.scrollTop = box.scrollHeight;
  }
  function hcShowTyping(){
    var box = $hc('hcMsgs'); if(!box) return;
    var el = document.createElement('div'); el.className='hc-typing'; el.id='hcTyping';
    el.innerHTML='<span></span><span></span><span></span>';
    box.appendChild(el); box.scrollTop = box.scrollHeight;
  }
  function hcHideTyping(){ var el=$hc('hcTyping'); if(el) el.remove(); }
  function hcAutosize(el){ el.style.height='auto'; el.style.height=Math.min(120,el.scrollHeight)+'px'; }

  function hcLoadSystem(){
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', '/system_prompt_final.txt', true);
      xhr.onload = function(){ if (xhr.status>=200 && xhr.status<300) { var t=(xhr.responseText||'').trim(); if(t) HC_SYSTEM = t; } };
      xhr.onerror = function(){};
      xhr.send();
    } catch(e){}
  }

  function hcBuildSystem(){
    var sys = HC_SYSTEM;
    try {
      var _LS = (typeof LS !== 'undefined') ? LS : (window.LS || null);
      var _today = (typeof today === 'function') ? today : (window.today || null);
      if (_LS && _today) {
        var td = _LS.get('day_' + _today()) || {};
        var ctx = hcBuildContextFromToday(td);
        if (ctx) sys = HC_SYSTEM + '\n\n' + ctx;
      }
    } catch(e){}
    return sys;
  }

  function hcSendMsg(userText){
    var apiKey = hcLoad('hc_api_key','');
    if (!apiKey) {
      hcAddMsg('coach', '먼저 우측 상단의 ⚙️ 설정에서 Anthropic API 키를 입력해주세요. 로컬 테스트 단계에서만 사용하고, 배포 시에는 프록시 서버로 교체해야 안전해요.');
      hcOpenPanel('hcSetPanel');
      return;
    }
    hcAddMsg('user', userText);
    var input = $hc('hcInput'); if (input) { input.value=''; hcAutosize(input); }
    hcShowTyping();
    HC_HIST.push({role:'user', content: userText});

    fetch(HC_API_URL, {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'x-api-key': apiKey, 'anthropic-version':'2023-06-01', 'anthropic-dangerous-direct-browser-access':'true' },
      body: JSON.stringify({ model: HC_MODEL, max_tokens: HC_MAX_TOKENS, system: hcBuildSystem(), messages: HC_HIST })
    }).then(function(resp){
      if (!resp.ok) return resp.text().then(function(err){ throw new Error('HTTP '+resp.status+' '+err); });
      return resp.json();
    }).then(function(data){
      hcHideTyping();
      var reply = (data && data.content && data.content[0] && data.content[0].text) || '답이 도착하지 않았어요. 한 번 더 여쭤봐 주세요.';
      hcAddMsg('coach', reply);
      HC_HIST.push({role:'assistant', content: reply});
    }).catch(function(e){
      hcHideTyping();
      hcAddMsg('coach', '연결이 잠깐 흔들렸어요. API 키와 네트워크를 확인한 뒤 다시 시도해 주세요.');
      console.error(e);
      HC_HIST.pop();
    });
  }

  function hcCoachFromDiary(opts){
    opts = opts || {};
    var _LS = (typeof LS !== 'undefined') ? LS : (window.LS || null);
    var _today = (typeof today !== 'undefined') ? today : (window.today || function(){ return new Date().toISOString().slice(0,10); });
    var _qlToast = (typeof qlToast !== 'undefined') ? qlToast : (window.qlToast || null);
    var td = _LS ? (_LS.get('day_' + _today()) || {}) : {};
    var hasAny = !!(td.emotionDiary || td.gratitude || td.improve || td.mealLunch || td.mealDinner || td.weightMorning || td.sleepStart || td.exerciseType || td.awareDiary || td.praise || td.good);
    if (!hasAny) {
      if (typeof _qlToast === 'function') _qlToast('아직 적은 게 없어요');
      return;
    }
    var dateKey = _today();
    var guardKey = 'hc_diary_coached_' + dateKey;
    if (!opts.force && hcLoad(guardKey, '') === '1') {
      hcOpenOverlay();
      return;
    }
    hcOpenOverlay();
    setTimeout(function(){
      hcSendMsg('오늘 하루를 읽어주세요. 짧고 따뜻하게 부탁드려요.');
      hcSave(guardKey, '1');
    }, 220);
  }

  function hcOpenPanel(id){ var p=$hc(id); if(p) p.classList.add('is-open'); }
  function hcClosePanel(id){ var p=$hc(id); if(p) p.classList.remove('is-open'); }

  function hcInitChips(){
    var box = $hc('hcChips'); if(!box) return;
    box.innerHTML='';
    HC_QUICK.forEach(function(q){
      var b = document.createElement('button'); b.type='button'; b.className='hc-chip'; b.textContent=q;
      b.onclick = function(){ hcSendMsg(q); };
      box.appendChild(b);
    });
  }
  function hcInitMethods(){
    var list = $hc('hcMethodList'); if(!list) return;
    list.innerHTML='';
    HC_METHODS.forEach(function(m){
      var d = document.createElement('div'); d.className='hc-method';
      d.innerHTML='<h3>'+hcEsc(m.t)+'</h3><p>'+hcEsc(m.d)+'</p>';
      list.appendChild(d);
    });
  }
  function hcInitSettings(){
    var k=$hc('hcApiKey'); if(k) k.value = hcLoad('hc_api_key','');
  }

  function hcInitOnce(){
    if (hcInitialized) return; hcInitialized = true;
    hcInitChips(); hcInitMethods(); hcInitSettings();
    var _name = hcUserName();
    var _hello = _name ? (_name + '님, ' + HC_HELLO) : HC_HELLO;
    hcAddMsg('coach', _hello);
    hcLoadSystem();

    var input=$hc('hcInput');
    if (input) {
      input.addEventListener('input', function(){ hcAutosize(input); });
      input.addEventListener('keydown', function(e){ if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $hc('hcForm').requestSubmit(); } });
    }
    var form=$hc('hcForm');
    if (form) form.addEventListener('submit', function(e){ e.preventDefault(); var t=(input && input.value||'').trim(); if(t) hcSendMsg(t); });
    var set=$hc('hcSetBtn'); if(set) set.onclick = function(){ hcOpenPanel('hcSetPanel'); };
    var book=$hc('hcBookBtn'); if(book) book.onclick = function(){ hcOpenPanel('hcBookPanel'); };
    var close=$hc('hcCloseBtn'); if(close) close.onclick = hcCloseOverlay;
    document.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = function(){ hcClosePanel(b.getAttribute('data-close')); }; });
    document.querySelectorAll('.hc-panel').forEach(function(p){ p.addEventListener('click', function(e){ if(e.target===p) p.classList.remove('is-open'); }); });
    var save=$hc('hcSaveBtn');
    if (save) save.onclick = function(){
      hcSave('hc_api_key', ($hc('hcApiKey').value||'').trim());
      hcClosePanel('hcSetPanel');
      hcAddMsg('coach', '설정이 저장됐어요. 준비되면 편하게 물어봐 주세요 🙂');
    };
  }

  function hcOpenOverlay(){
    var ov = $hc('hcOverlay'); if(!ov) return;
    hcInitOnce(); ov.classList.add('is-open'); document.body.style.overflow='hidden';
  }
  function hcCloseOverlay(){
    var ov = $hc('hcOverlay'); if(!ov) return;
    ov.classList.remove('is-open'); document.body.style.overflow='';
  }

  function hcBind(){ var fab = $hc('hcFab'); if (fab) fab.onclick = hcOpenOverlay; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hcBind);
  else hcBind();

  window.hcCoachFromDiary = hcCoachFromDiary;
  window.hcOpenOverlay = hcOpenOverlay;
})();`;

export default function Home() {
  useEffect(() => {
    const w = window as unknown as { __3balanceLoaded?: boolean };
    if (w.__3balanceLoaded) return;
    w.__3balanceLoaded = true;
    const s = document.createElement('script');
    s.textContent = APP_SCRIPT;
    document.body.appendChild(s);
  }, []);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
    </>
  );
}
