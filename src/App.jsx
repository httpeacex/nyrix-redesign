import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Menu,
  Sparkles,
  X,
  Zap
} from 'lucide-react';
import { CyberBackground } from './components/CyberBackground';
import {
  AnimatedPrice,
  ChamferButton,
  CompatibilityMarquee,
  MotionTabs,
  SectionReveal,
  SpotlightCard
} from './components/UiPrimitives';
import { LauncherShowcase } from './components/LauncherShowcase';
import { ShadcnAreaChart } from './components/ShadcnAreaChart';
import { KernelPipelineHub } from './components/KernelPipelineHub';
import { EditionsAndFlow } from './components/EditionsAndFlow';
import { UseCasesBento } from './components/UseCasesBento';
import { FooterPaymentMarks, PaymentMethods } from './components/PaymentMethods';
import { FaqAccordion } from './components/FaqAccordion';

const PRICES = {
  ru: {
    '1':  { days: '01', lite: '280',      liteSub: '1\u00A0день · разовый запуск',    elite: '750',      eliteSub: '1\u00A0день · Kernel + AMD',    cur: '₽' },
    '7':  { days: '07', lite: '650',      liteSub: '7\u00A0дней · ≈93\u00A0₽/день',   elite: '1\u00A0400', eliteSub: '7\u00A0дней · ≈200\u00A0₽/день', cur: '₽' },
    '30': { days: '30', lite: '1\u00A0100', liteSub: '30\u00A0дней · ≈37\u00A0₽/день', elite: '2\u00A0800', eliteSub: '30\u00A0дней · ≈93\u00A0₽/день', cur: '₽' }
  },
  en: {
    '1':  { days: '01', lite: '3',  liteSub: '1\u00A0day · single reset',   elite: '8',  eliteSub: '1\u00A0day · Kernel + AMD',  cur: '$' },
    '7':  { days: '07', lite: '7',  liteSub: '7\u00A0days · $1.00/day',    elite: '15', eliteSub: '7\u00A0days · $2.14/day',    cur: '$' },
    '30': { days: '30', lite: '12', liteSub: '30\u00A0days · $0.40/day',   elite: '30', eliteSub: '30\u00A0days · $1.00/day',   cur: '$' }
  }
};

export default function App() {
  const [lang, setLang] = useState('ru');
  const [period, setPeriod] = useState('30');
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [trialUsed, setTrialUsed] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const bgWordY = useTransform(heroScroll, [0, 1], [0, -28]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!/(^|\.)nyrix\.ru$/i.test(window.location.hostname) && !window.NYRIX_ENABLE_API) return;
    fetch('/api/trial/web-status', { method: 'POST', credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && d.used) setTrialUsed(true); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setMenuOpen(false); setModal(null); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const ids = ['launcher', 'tiers', 'audience', 'pricing', 'faq'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const pack = PRICES[lang][period];
  const ru = lang === 'ru';

  const navItems = [
    { href: '#launcher', label: ru ? 'Лаунчер' : 'Launcher' },
    { href: '#tiers', label: ru ? 'Lite / Elite' : 'Compare' },
    { href: '#audience', label: ru ? 'Для кого' : 'Use cases' },
    { href: '#pricing', label: ru ? 'Тарифы' : 'Pricing' },
    { href: '#faq', label: 'FAQ' }
  ];

  return (
    <MotionConfig reducedMotion="user">
      {/* 21st.dev + motionsites.ai Spatial Interactive Background */}
      <CyberBackground />

      <a
        href="#top"
        className="fixed -top-20 left-4 z-[200] bg-[#a6ff00] text-[#060708] px-4 py-2 font-mono-tech text-xs font-bold focus:top-4"
      >
        {ru ? 'Перейти к содержимому' : 'Skip to content'}
      </a>

      {/* FIXED GLASS HEADER + motion.dev Scroll Progress Hairline */}
      <header className="fixed inset-x-0 top-0 h-[72px] z-50 bg-[#050607]/85 backdrop-blur-xl border-b border-white/10">
        <div className="wrap h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 shrink-0">
            <a href="#top" className="inline-flex items-center gap-2.5 font-display text-[19px] font-extrabold tracking-widest text-white">
              <span className="w-8 h-8 inline-flex items-center justify-center hud-brackets">
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <polygon points="14,1 26,8 26,20 14,27 2,20 2,8" stroke="#a6ff00" strokeWidth="2" fill="rgba(166,255,0,0.14)" />
                  <path d="M9.5 19V9L18.5 19V9" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="square" />
                </svg>
              </span>
              NYRIX
            </a>

            <div className="inline-flex border border-white/20 p-0.5 bg-white/[0.03]" role="group" aria-label="Язык">
              {['ru', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`min-w-[34px] h-[26px] px-2 font-mono-tech text-[11px] font-bold uppercase transition-colors ${
                    lang === code ? 'bg-[#a6ff00] text-[#060708]' : 'text-[#8e9a93] hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <nav aria-label="Основная навигация" className="hidden lg:block">
            <ul className="flex items-center gap-6 list-none m-0 p-0">
              {navItems.map((it) => {
                const isActive = activeSection === it.href;
                return (
                  <li key={it.href}>
                    <a
                      href={it.href}
                      className={`font-mono-tech text-[12px] font-semibold uppercase tracking-wider transition-colors whitespace-nowrap group relative py-1.5 ${
                        isActive ? 'text-white' : 'text-[#cfd8d2] hover:text-white'
                      }`}
                    >
                      {it.label}
                      <span className="text-[#a6ff00] ml-1">+</span>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-bar"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]"
                        />
                      ) : (
                        <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#a6ff00] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
                      )}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href="https://nyrix.ru/guide.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#cfd8d2] hover:text-[#a6ff00] transition-colors whitespace-nowrap"
                >
                  {ru ? 'Гайд' : 'Guide'}
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setModal('cabinet')}
              className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 border border-[#a6ff00]/50 bg-[#a6ff00]/12 hover:bg-[#a6ff00] hover:text-[#060708] font-mono-tech text-[11.5px] font-bold uppercase tracking-wider text-white transition-colors hud-brackets whitespace-nowrap"
            >
              {ru ? 'Кабинет' : 'Account'}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Меню навигации"
              className="lg:hidden w-11 h-11 border border-white/20 inline-flex items-center justify-center text-white"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {/* motion.dev Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-[#a6ff00]/40 via-[#a6ff00] to-white shadow-[0_0_12px_#a6ff00]"
        />
      </header>

      {/* MOBILE FULL-SCREEN DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[#050607]/98 backdrop-blur-xl p-6 flex flex-col justify-between lg:hidden"
          >
            <ul className="flex flex-col gap-1 list-none p-0 m-0">
              {navItems.map((it, idx) => (
                <li key={it.href}>
                  <a
                    href={it.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between min-h-[54px] border-b border-white/10 font-display text-[16px] font-bold uppercase"
                  >
                    <span>{it.label}</span>
                    <span className="font-mono-tech text-xs text-[#a6ff00]">0{idx + 1}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://nyrix.ru/guide.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between min-h-[54px] border-b border-white/10 font-display text-[16px] font-bold uppercase"
                >
                  <span>{ru ? 'Гайд перед запуском' : 'Pre-launch Guide'}</span>
                  <ExternalLink className="w-4 h-4 text-[#a6ff00]" />
                </a>
              </li>
            </ul>
            <ChamferButton full onClick={() => { setMenuOpen(false); setModal('cabinet'); }}>
              {ru ? 'Взять триал 24ч / Кабинет' : 'Claim 24h Trial / Account'}
            </ChamferButton>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="top" className="relative z-10">
        {/* ==================== SECTION 1: HERO (CLEAN 3D POP-OUT HAZMAT STAGE + TOP TRIAL WINDOW) ==================== */}
        <section ref={heroRef} className="min-h-[100svh] pt-[96px] pb-12 flex items-center relative overflow-hidden">
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-[44px_minmax(0,4.8fr)_minmax(0,7.2fr)] gap-8 items-center">
              {/* Behance Vertical Left HUD Rail */}
              <aside className="hidden lg:flex flex-col items-center gap-6 py-4 border-r border-white/10 lime-rail" aria-label="Быстрые разделы">
                <a href="#launcher" className="font-mono-tech text-[11px] font-bold tracking-[0.15em] uppercase text-[#8e9a93] hover:text-[#a6ff00] transition-colors">
                  <b className="text-[#a6ff00] mb-1">+</b> {ru ? 'ЛАУНЧЕР' : 'LAUNCHER'}
                </a>
                <a href="#tiers" className="font-mono-tech text-[11px] font-bold tracking-[0.15em] uppercase text-[#8e9a93] hover:text-[#a6ff00] transition-colors">
                  <b className="text-[#a6ff00] mb-1">+</b> {ru ? 'ЗАЩИТА' : 'DEFENSE'}
                </a>
                <a href="#pricing" className="font-mono-tech text-[11px] font-bold tracking-[0.15em] uppercase text-[#8e9a93] hover:text-[#a6ff00] transition-colors">
                  <b className="text-[#a6ff00] mb-1">+</b> {ru ? 'ТАРИФЫ' : 'PRICING'}
                </a>
                <a href="https://nyrix.ru/guide.html" target="_blank" rel="noopener noreferrer" className="font-mono-tech text-[11px] font-bold tracking-[0.15em] uppercase text-[#8e9a93] hover:text-[#a6ff00] transition-colors">
                  <b className="text-[#a6ff00] mb-1">+</b> {ru ? 'ГАЙД' : 'GUIDE'}
                </a>
              </aside>

              {/* REDESIGNED HERO VISUAL STAGE — Native HD Kick Hazmat cleanly fitted INSIDE the chamfered studio window */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center justify-center order-2 lg:order-none"
              >
                {/* Architectural Chamfered Studio Window containing the HD Cutout Kick Hazmat */}
                <div className="relative w-full max-w-[440px]">
                  <div className="p-[1px] chamfer-lg bg-gradient-to-b from-[#a6ff00]/50 via-white/14 to-[#a6ff00]/28 shadow-[0_28px_72px_rgba(0,0,0,0.78)]">
                    <div
                      className="relative chamfer-lg overflow-hidden h-[465px] sm:h-[520px] bg-[#080b0c]"
                      style={{
                        background:
                          'radial-gradient(ellipse 68% 56% at 52% 46%, rgba(166,255,0,0.14) 0%, rgba(18,28,16,0.52) 50%, #080b0c 85%)'
                      }}
                    >
                      {/* Top thin hazard stripe accent */}
                      <div className="hazard-bar--thin absolute top-0 inset-x-0 z-20 opacity-90" aria-hidden="true" />

                      {/* Oversized subtle backdrop editorial typography */}
                      <motion.div
                        style={{ y: bgWordY }}
                        aria-hidden="true"
                        className="absolute inset-x-0 top-20 text-center pointer-events-none select-none z-0"
                      >
                        <div className="font-display text-[92px] sm:text-[108px] font-extrabold leading-none tracking-tighter text-white/[0.04]">
                          RUST
                        </div>
                      </motion.div>

                      {/* Clean top telemetry labels — clear of helmet and rifle barrel */}
                      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between font-mono-tech text-[10.5px] tracking-wider">
                        <span className="text-[#8e9b93] font-semibold">UNIT 01</span>
                        <span className="px-2.5 py-1 bg-[#070a0b]/90 border border-[#a6ff00]/45 text-[#a6ff00] font-bold">
                          EAC · OXIDE
                        </span>
                      </div>

                      {/* Native HD Kick Hazmat scaled cleanly to fit inside the studio window */}
                      <img
                        src="./media/hero-rust-hazmat.png"
                        alt="Персонаж Rust в защитном костюме Kick Hazmat"
                        width={409}
                        height={814}
                        decoding="async"
                        fetchPriority="high"
                        className="absolute left-[51%] -translate-x-1/2 bottom-[42px] h-[calc(100%-64px)] w-auto max-w-[92%] object-contain object-bottom z-10 pointer-events-none select-none"
                      />

                      {/* Soft dark grounding gradient behind bottom dock */}
                      <div
                        className="absolute inset-x-0 bottom-[42px] h-14 pointer-events-none z-[15]"
                        style={{
                          background: 'linear-gradient(to top, rgba(8,11,12,0.88) 0%, transparent 100%)'
                        }}
                      />

                      {/* Integrated opaque status dock cleanly grounding the bottom edge */}
                      <div className="absolute inset-x-0 bottom-0 z-20 h-[44px] px-4 border-t border-white/10 bg-[#080b0c] flex items-center justify-between font-mono-tech text-[11px]">
                        <span className="inline-flex items-center gap-2 text-[#e4ede7] font-semibold">
                          <span className="w-2 h-2 rounded-full bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]" />
                          HWID SPOOF READY
                        </span>
                        <span className="text-[#a6ff00] font-bold">RUST · WIN 11 24H2</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Headline + TOP TRIAL 24H WINDOW + Launcher Preview Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="order-1 lg:order-none"
              >
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#a6ff00]/10 border border-[#a6ff00]/45 font-mono-tech text-[11.5px] font-bold uppercase tracking-wider mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#a6ff00] shadow-[0_0_10px_#a6ff00]" aria-hidden="true" />
                  <span>{ru ? 'СИСТЕМА АКТИВНА · WINDOWS 11 24H2 · v3.9.22' : 'SYSTEM ACTIVE · WINDOWS 11 24H2 · v3.9.22'}</span>
                </div>

                <h1 className="font-display text-[clamp(34px,4.2vw,58px)] leading-[1.03] font-extrabold uppercase tracking-[-0.025em] mb-4">
                  {ru ? 'HWID СПУФЕР' : 'HWID SPOOFER'}
                </h1>

                <div className="flex items-center gap-3.5 mb-4">
                  <span className="px-3.5 py-1.5 bg-[#a6ff00] text-[#060708] font-display text-[12.5px] font-extrabold tracking-wide whitespace-nowrap">
                    NYRIX v3.9
                  </span>
                  <div className="hazard-bar flex-1" aria-hidden="true" />
                </div>

                <p className="text-[16.5px] leading-relaxed text-[#c6d0ca] max-w-[56ch] mb-5">
                  {ru
                    ? 'Поймал бан в Rust, CS2 или Apex — запустил NYRIX, перезагрузился и зашёл с чистым железом. 30\u00A0секунд работы на Windows\u00A010/11 24H2 без переустановки системы.'
                    : 'Caught a hardware ban in Rust, CS2 or Apex — run NYRIX, reboot, and play on a clean machine in 30\u00A0seconds on Windows\u00A010/11 24H2 without reinstalling OS.'}
                </p>

                {/* DEDICATED TOP TRIAL 24H WINDOW (21st.dev BorderBeam + Shimmer CTA) */}
                <SpotlightCard beam featured className="mb-5" innerClassName="p-5">
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="px-2.5 py-1 bg-[#a6ff00] text-[#060708] font-mono-tech text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        {ru ? 'БЕСПЛАТНЫЙ ТРИАЛ 24 ЧАСА' : 'FREE 24H TRIAL'}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#a6ff00] font-semibold inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a6ff00]" />
                        {trialUsed
                          ? (ru ? 'Уже использован на этом ПК' : 'Already used on this PC')
                          : (ru ? 'Доступен на этом ПК' : 'Available on this PC')}
                      </span>
                    </div>
                    <div className="font-display text-[22px] font-extrabold leading-none whitespace-nowrap">
                      0<em className="not-italic text-[#a6ff00] ml-1">{ru ? '₽' : '$'}</em>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4 font-mono-tech text-[11.5px] text-[#d5dfd9]">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#a6ff00] shrink-0" />
                      {ru ? 'Все функции Lite' : 'Full Lite features'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#a6ff00] shrink-0" />
                      {ru ? 'Без привязки карты' : 'No card required'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#a6ff00] shrink-0" />
                      {ru ? 'Откат Revert 1 клик' : '1-click Revert'}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <ChamferButton onClick={() => setModal('cabinet')} full wrapClassName="sm:w-auto" className="sm:w-auto">
                      <Sparkles className="w-4 h-4" />
                      <span>{ru ? 'Взять триал 24ч' : 'Claim 24h Trial'}</span>
                    </ChamferButton>
                    <ChamferButton variant="secondary" href="#pricing" full wrapClassName="sm:w-auto" className="sm:w-auto">
                      <span className="pr-1">{ru ? 'Тарифы от 280\u00A0₽' : 'Plans from $3'}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </ChamferButton>
                  </div>
                </SpotlightCard>

                {/* Quick Clickable Launcher Screenshot Preview Strip right in the Hero */}
                <div className="flex flex-wrap items-stretch gap-3">
                  <a
                    href="#launcher"
                    className="flex-1 min-w-[260px] flex items-center gap-3.5 p-2.5 pr-4 border border-white/15 bg-[#0a0d0f]/90 backdrop-blur-md hover:border-[#a6ff00] transition-colors group"
                  >
                    <img
                      src="./media/launcher-screen-1-main.png"
                      alt="Превью скриншота лаунчера NYRIX"
                      className="w-24 h-14 object-cover border border-[#a6ff00]/40 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    <div className="min-w-0">
                      <div className="font-display text-[11.5px] font-bold uppercase text-white group-hover:text-[#a6ff00] transition-colors">
                        {ru ? 'Скриншоты лаунчера NYRIX' : 'NYRIX Launcher Screens'}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[#88948d] mt-0.5">
                        {ru ? '3 экрана интерфейса + интерактивный тест ↓' : '3 UI screens + live interactive sandbox ↓'}
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://t.me/nyrix_support_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-3.5 py-2 border border-white/12 bg-[#0a0d0f]/90 backdrop-blur-md hover:border-[#a6ff00]/60 transition-colors"
                  >
                    <svg width="40" height="40" viewBox="0 0 21 21" fill="#ffffff" aria-hidden="true">
                      <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2zM14 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2zM0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z" />
                      <rect x="9" y="1" width="2" height="2" /><rect x="11" y="3" width="2" height="2" /><rect x="9" y="5" width="2" height="2" />
                      <rect x="1" y="9" width="2" height="2" /><rect x="5" y="9" width="3" height="2" /><rect x="9" y="9" width="3" height="3" fill="#a6ff00" />
                      <rect x="14" y="9" width="2" height="2" /><rect x="18" y="9" width="3" height="2" /><rect x="9" y="14" width="2" height="2" />
                      <rect x="13" y="13" width="2" height="3" /><rect x="16" y="14" width="2" height="2" /><rect x="19" y="13" width="2" height="4" />
                      <rect x="9" y="18" width="4" height="2" /><rect x="15" y="18" width="2" height="3" /><rect x="18" y="19" width="3" height="2" />
                    </svg>
                    <div className="font-mono-tech text-[10.5px] leading-snug text-[#8b9891]">
                      <strong className="block text-white text-[11px]">TELEGRAM</strong>
                      @nyrix_support_bot
                    </div>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 21st.dev / recent.design Hardware & Anti-Cheat Compatibility Marquee */}
        <CompatibilityMarquee />

        {/* ==================== SECTION 2: LAUNCHER SCREENSHOTS + SHADCN AREA CHART + 21ST.DEV ANIMATED BEAM HUB ==================== */}
        <section id="launcher" className="py-24">
          <div className="wrap">
            <SectionReveal>
              <div className="flex items-end justify-between gap-6 flex-wrap mb-11">
                <div>
                  <div className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.12em] text-[#a6ff00] mb-2">
                    {ru ? '01 // ИНТЕРФЕЙС ЛАУНЧЕРА И ТЕЛЕМЕТРИЯ' : '01 // DESKTOP LAUNCHER & TELEMETRY'}
                  </div>
                  <h2 className="font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-extrabold uppercase tracking-tight">
                    {ru ? 'КАК ВЫГЛЯДИТ ЛАУНЧЕР NYRIX' : 'INSIDE THE NYRIX LAUNCHER'}
                  </h2>
                  <p className="text-[16px] text-[#939e97] max-w-[62ch] mt-2">
                    {ru
                      ? 'Смотри 3 экрана десктопного лаунчера (Защита, 5 профилей HWID Vault, Очистка + Revert) или протестируй интерактивный спуфер прямо здесь.'
                      : 'Inspect all 3 desktop launcher screens (Protection, 5-profile HWID Vault, Cleaner + Revert) or test the interactive spoofer sandbox.'}
                  </p>
                </div>
                <div className="hidden xl:block hazard-bar flex-1 max-w-[300px] mb-2" aria-hidden="true" />
              </div>
            </SectionReveal>

            <SectionReveal delay={0.04} className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-6 items-stretch mb-6">
              <LauncherShowcase lang={lang} />
              <ShadcnAreaChart lang={lang} />
            </SectionReveal>

            {/* Upgraded 21st.dev AnimatedBeam CPU Hub */}
            <SectionReveal delay={0.07}>
              <KernelPipelineHub lang={lang} />
            </SectionReveal>
          </div>
        </section>

        {/* ==================== SECTION 3: 21ST.DEV + SHADCN EDITIONS MATRIX, 3-STEP LAUNCH TIMELINE & CHECKLIST ==================== */}
        <EditionsAndFlow lang={lang} onOpenCabinet={() => setModal('cabinet')} />

        {/* ==================== SECTION 4: 21ST.DEV BENTO USE CASES & INTERACTIVE GAME CONSOLE ==================== */}
        <UseCasesBento lang={lang} />

        {/* ==================== SECTION 5: PRICING & PAYMENT (ROLLING DIGITS + SAVINGS BADGE) ==================== */}
        <section id="pricing" className="py-24 border-t border-white/10">
          <div className="wrap">
            <SectionReveal>
              <div className="flex items-end justify-between gap-6 flex-wrap mb-11">
                <div>
                  <div className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.12em] text-[#a6ff00] mb-2">
                    {ru ? '04 // ТАРИФЫ И ОПЛАТА' : '04 // PRICING & CHECKOUT'}
                  </div>
                  <h2 className="font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-extrabold uppercase tracking-tight">
                    {ru ? 'ТАРИФЫ' : 'PRICING'}
                  </h2>
                </div>

                <MotionTabs
                  layoutId="pricing-period-pill"
                  value={period}
                  onChange={setPeriod}
                  items={[
                    { value: '1', label: ru ? '1 день' : '1 day' },
                    { value: '7', label: ru ? '7 дней' : '7 days' },
                    { value: '30', label: ru ? '30 дней' : '30 days', badge: '-60%' }
                  ]}
                />
              </div>
            </SectionReveal>

            <SectionReveal delay={0.04} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-9">
              <SpotlightCard innerClassName="p-7 flex flex-col justify-between min-h-[430px] relative">
                <span className="pointer-events-none select-none absolute right-3 top-6 font-display text-[110px] font-extrabold leading-none text-white/[0.05]">24</span>
                <div>
                  <span className="inline-block font-mono-tech text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 border border-white/15 bg-white/[0.04] text-[#cfd8d2] mb-3.5">
                    01 // 24 ЧАСА
                  </span>
                  <h3 className="font-display text-[22px] font-extrabold uppercase mb-2">TRIAL</h3>
                  <div className="font-display text-[40px] font-extrabold leading-none whitespace-nowrap mb-1.5">
                    <AnimatedPrice value="0" currency={pack.cur} />
                  </div>
                  <div className="font-mono-tech text-[12px] text-[#8d9992] mb-5 whitespace-nowrap">
                    {ru ? '24\u00A0часа · один раз на ПК' : '24\u00A0hours · once per PC'}
                  </div>
                  <ul className="hud-list">
                    <li>Все функции тарифа Lite без оплаты</li>
                    <li>Сброс дисков, SMBIOS, MAC и следов</li>
                    <li>Без привязки банковской карты</li>
                  </ul>
                </div>
                <div className="mt-6">
                  <ChamferButton variant="secondary" full onClick={() => setModal('cabinet')}>
                    {ru ? 'Взять триал 24ч' : 'Claim 24h Trial'}
                  </ChamferButton>
                </div>
              </SpotlightCard>

              <SpotlightCard beam featured innerClassName="p-7 flex flex-col justify-between min-h-[430px] relative">
                <div className="hazard-bar--thin absolute top-0 inset-x-0" aria-hidden="true" />
                <span className="pointer-events-none select-none absolute right-3 top-6 font-display text-[110px] font-extrabold leading-none text-[#a6ff00]/[0.09]">
                  {pack.days}
                </span>
                <div>
                  <span className="inline-block font-mono-tech text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 bg-[#a6ff00] text-[#060708] mb-3.5">
                    02 // {ru ? 'ВЫГОДНЕЕ ВСЕГО' : 'MOST POPULAR'}
                  </span>
                  <h3 className="font-display text-[22px] font-extrabold uppercase mb-2">LITE</h3>
                  <div className="font-display text-[40px] font-extrabold leading-none whitespace-nowrap mb-1.5">
                    <AnimatedPrice value={pack.lite} currency={pack.cur} />
                  </div>
                  <div className="font-mono-tech text-[12px] text-[#9eb0a5] mb-5 whitespace-nowrap">
                    {pack.liteSub}
                  </div>
                  <ul className="hud-list">
                    <li>Rust Modded, CS2, GTA, мультиаккаунтинг</li>
                    <li>Multi-profile HWID Vault (до 5&nbsp;профилей)</li>
                    <li>Discord anti-link cleanup и очистка браузеров</li>
                    <li>Любая Windows&nbsp;10/11, включая 24H2</li>
                    <li>Автообновления · hourly channel</li>
                  </ul>
                </div>
                <div className="mt-6">
                  <ChamferButton full onClick={() => setModal('cabinet')}>
                    {ru ? 'Купить Lite' : 'Buy Lite'}
                  </ChamferButton>
                </div>
              </SpotlightCard>

              <SpotlightCard innerClassName="p-7 flex flex-col justify-between min-h-[430px] relative">
                <span className="pointer-events-none select-none absolute right-3 top-6 font-display text-[110px] font-extrabold leading-none text-white/[0.05]">
                  {pack.days}
                </span>
                <div>
                  <span className="inline-block font-mono-tech text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 border border-white/15 bg-white/[0.04] text-[#cfd8d2] mb-3.5">
                    03 // KERNEL + AMD
                  </span>
                  <h3 className="font-display text-[22px] font-extrabold uppercase mb-2">ELITE</h3>
                  <div className="font-display text-[40px] font-extrabold leading-none whitespace-nowrap mb-1.5">
                    <AnimatedPrice value={pack.elite} currency={pack.cur} />
                  </div>
                  <div className="font-mono-tech text-[12px] text-[#8d9992] mb-5 whitespace-nowrap">
                    {pack.eliteSub}
                  </div>
                  <ul className="hud-list">
                    <li>Всё из Lite плюс ядерный Kernel Driver</li>
                    <li>Rust Official, Apex, Fortnite*, Delta Force</li>
                    <li>Premium AMD CPU спуф в комплекте</li>
                    <li>Windows&nbsp;10/11 · 24H2 через BootBypass</li>
                    <li>Приоритетная поддержка · ответ &lt;1ч</li>
                  </ul>
                </div>
                <div className="mt-6">
                  <ChamferButton variant="secondary" full onClick={() => setModal('cabinet')}>
                    {ru ? 'Купить Elite' : 'Buy Elite'}
                  </ChamferButton>
                </div>
              </SpotlightCard>
            </SectionReveal>

            <SectionReveal delay={0.07}>
              <PaymentMethods lang={lang} onOpenCabinet={() => setModal('cabinet')} />
            </SectionReveal>
          </div>
        </section>

        {/* ==================== SECTION 6: SHADCN/UI + MOTION.DEV INTERACTIVE FAQ ACCORDION ==================== */}
        <FaqAccordion lang={lang} />
      </main>

      {/* CLOSING & FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-gradient-to-b from-transparent to-[#040506] pt-20 pb-10">
        <div className="wrap">
          <SpotlightCard beam className="mb-14" innerClassName="p-7 sm:p-9 flex items-center justify-between gap-6 flex-wrap">
            <div>
              <h2 className="font-display text-[clamp(22px,2.8vw,34px)] font-extrabold uppercase mb-2">
                {ru ? 'ГОТОВ ЗАЙТИ С ЧИСТОЙ МАШИНОЙ?' : 'READY FOR A CLEAN MACHINE?'}
              </h2>
              <p className="text-[16px] text-[#bfc9c3] max-w-[54ch]">
                {ru
                  ? 'Проверь работу NYRIX на бесплатном Trial 24\u00A0часа — все функции Lite, сброс за 30\u00A0секунд и откат Revert.'
                  : 'Test NYRIX with the free 24-hour Trial — full Lite edition, 30-second reset, and 1-click Revert.'}
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <ChamferButton onClick={() => setModal('cabinet')}>
                {ru ? 'Взять триал 24ч' : 'Claim 24h Trial'}
              </ChamferButton>
              <ChamferButton variant="secondary" href="#pricing">
                {ru ? 'Выбрать тариф' : 'View Pricing'}
              </ChamferButton>
            </div>
          </SpotlightCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 pb-9 border-b border-white/10">
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5 font-display text-[19px] font-extrabold tracking-widest text-white">
                <span className="w-8 h-8 inline-flex items-center justify-center hud-brackets">
                  <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <polygon points="14,1 26,8 26,20 14,27 2,20 2,8" stroke="#a6ff00" strokeWidth="2" fill="rgba(166,255,0,0.14)" />
                    <path d="M9.5 19V9L18.5 19V9" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="square" />
                  </svg>
                </span>
                NYRIX
              </a>
              <p className="mt-3.5 text-[14px] text-[#98a49d] max-w-[44ch] leading-relaxed">
                Утилита для сброса HWID между сессиями: modded игровые серверы, мультиаккаунтинг, ресейл аккаунтов, сброс VPN / Affiliate. Ответственность за использование лежит на владельце ключа.
              </p>
              <FooterPaymentMarks />
            </div>

            <div>
              <h3 className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-[#a6ff00] mb-3.5">Навигация</h3>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0 text-[14.5px] text-[#c2cdc6]">
                <li><a href="#launcher" className="hover:text-[#a6ff00]">Лаунчер и телеметрия</a></li>
                <li><a href="#tiers" className="hover:text-[#a6ff00]">Lite или Elite</a></li>
                <li><a href="#audience" className="hover:text-[#a6ff00]">Для кого</a></li>
                <li><a href="#pricing" className="hover:text-[#a6ff00]">Тарифы и оплата</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-[#a6ff00] mb-3.5">Документы</h3>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0 text-[14.5px] text-[#c2cdc6]">
                <li><a href="https://nyrix.ru/guide.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#a6ff00]">Гайд перед запуском</a></li>
                <li><a href="https://nyrix.ru/terms.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#a6ff00]">Пользовательское соглашение</a></li>
                <li><a href="https://nyrix.ru/privacy.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#a6ff00]">Политика конфиденциальности</a></li>
                <li><a href="https://nyrix.ru/offer.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#a6ff00]">Публичная оферта</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-[#a6ff00] mb-3.5">Поддержка</h3>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0 text-[14.5px] text-[#c2cdc6]">
                <li><a href="https://t.me/nyrix_support_bot" target="_blank" rel="noopener noreferrer" className="hover:text-[#a6ff00]">Telegram: @nyrix_support_bot</a></li>
                <li><a href="https://nyrix.ru/account/login.html" target="_blank" rel="noopener noreferrer" className="hover:text-[#a6ff00]">Личный кабинет</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex items-center justify-between gap-4 flex-wrap font-mono-tech text-[12px] text-[#85918a]">
            <span>NYRIX · HWID спуфер · 2026</span>
            <span>CYBERSHIELD LIME · motion.dev + shadcn/ui + 21st.dev · *Fortnite кроме турниров</span>
          </div>
        </div>
      </footer>

      {/* ACCOUNT / TRIAL MODAL */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px]"
            >
              <SpotlightCard beam innerClassName="p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="font-display text-[17px] font-extrabold uppercase">
                    {ru ? 'ЛИЧНЫЙ КАБИНЕТ И TRIAL 24Ч' : 'NYRIX ACCOUNT & 24H TRIAL'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    aria-label="Закрыть"
                    className="w-9 h-9 border border-white/20 hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[15px] text-[#c3cdc7] mb-4">
                  {ru
                    ? 'Выдача ключей, активация бесплатного Trial на 24\u00A0часа и скачивание лаунчера работают через кабинет на nyrix.ru.'
                    : 'License keys, 24h Trial activation, and launcher downloads live in your nyrix.ru account portal.'}
                </p>
                <div className="p-3.5 bg-[#060809] border border-white/10 font-mono-tech text-[12px] text-[#a6ff00] leading-relaxed mb-5">
                  API: GET /api/auth/me · POST /api/trial/web-status<br />
                  Portal: https://nyrix.ru/account/login.html<br />
                  Support: @nyrix_support_bot
                </div>
                <ChamferButton full href="https://nyrix.ru/account/login.html">
                  {ru ? 'Перейти в кабинет nyrix.ru' : 'Open nyrix.ru Portal'}
                  <ExternalLink className="w-4 h-4" />
                </ChamferButton>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
