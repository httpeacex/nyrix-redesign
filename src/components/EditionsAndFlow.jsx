import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Cpu,
  KeyRound,
  Layers,
  Minus,
  Play,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Zap
} from 'lucide-react';
import { ChamferButton, MotionTabs, SectionReveal, SpotlightCard } from './UiPrimitives';

const MATRIX_ROWS = [
  {
    featureRu: 'Rust Modded (Oxide / Carbon / uMod), CS2, GTA',
    featureEn: 'Rust Modded (Oxide / Carbon / uMod), CS2, GTA',
    lite: true,
    elite: true
  },
  {
    featureRu: 'Rust Official (Facepunch), Apex, Fortnite*, Delta Force',
    featureEn: 'Rust Official (Facepunch), Apex, Fortnite*, Delta Force',
    lite: false,
    elite: true
  },
  {
    featureRu: 'Поддержка Windows 10 / 11 24H2',
    featureEn: 'Windows 10 / 11 24H2 Support',
    liteTextRu: 'Нативно',
    liteTextEn: 'Native',
    eliteTextRu: 'BootBypass',
    eliteTextEn: 'BootBypass'
  },
  {
    featureRu: 'Multi-profile HWID Vault (до 5 профилей, Hot Swap)',
    featureEn: 'Multi-profile HWID Vault (up to 5 profiles, Hot Swap)',
    lite: true,
    elite: true
  },
  {
    featureRu: 'Очистка следов Steam, Discord, браузеров, USBSTOR',
    featureEn: 'Steam, Discord, browser & USBSTOR trace cleaner',
    lite: true,
    elite: true
  },
  {
    featureRu: 'Ядерный драйвер Kernel Ring-0 (AMD / Intel)',
    featureEn: 'Kernel Ring-0 driver (AMD / Intel)',
    lite: false,
    elite: true
  },
  {
    featureRu: 'Premium AMD Hypervisor CPU спуф в комплекте',
    featureEn: 'Premium AMD Hypervisor CPU spoof included',
    lite: false,
    elite: true
  },
  {
    featureRu: 'Приоритетная поддержка (<1ч) + Early Access билды',
    featureEn: 'Priority support (<1h) + Early Access builds',
    lite: false,
    elite: true
  }
];

const CHECKLIST_ITEMS = [
  {
    id: 'hvci',
    icon: Cpu,
    titleRu: 'HVCI // Memory Integrity',
    titleEn: 'HVCI // Memory Integrity',
    badge: 'OFF',
    descRu: 'Отключить в «Изоляции ядра» Windows перед запуском Elite',
    descEn: 'Disable in Windows Core Isolation before launching Elite'
  },
  {
    id: 'bios',
    icon: ShieldCheck,
    titleRu: 'Secure Boot + TPM 2.0',
    titleEn: 'Secure Boot + TPM 2.0',
    badge: 'ON',
    descRu: 'Оставить включёнными в BIOS — античиты проверяют их статус',
    descEn: 'Keep enabled in BIOS — modern anti-cheats verify trust state'
  },
  {
    id: 'clean',
    icon: Trash2,
    titleRu: 'Чистка следов',
    titleEn: 'Close Apps & USB',
    badge: 'CLEAN',
    descRu: 'Закрыть Steam, Discord, браузеры и вытащить USB-накопители',
    descEn: 'Close Steam, Discord, browsers and unplug external USB drives'
  },
  {
    id: 'revert',
    icon: RotateCcw,
    titleRu: 'Откат // Revert',
    titleEn: 'Rollback // Revert',
    badge: 'AUTO',
    descRu: 'Возврат исходных серийников в 1 клик внутри лаунчера',
    descEn: 'Restore original hardware serials in 1 click inside launcher'
  }
];

/*
 * 21st.dev + shadcn/ui + motionsites.ai Editions, Comparison Matrix, Launch Timeline & Interactive Pre-Launch Checklist
 */
export function EditionsAndFlow({ lang, onOpenCabinet }) {
  const ru = lang === 'ru';
  const [view, setView] = useState('cards'); // 'cards' | 'matrix'
  const [activeStep, setActiveStep] = useState(0);
  const [checked, setChecked] = useState({ hvci: true, bios: true, clean: true, revert: true });

  const steps = [
    {
      num: '01',
      stepRu: 'ШАГ 01',
      stepEn: 'STEP 01',
      icon: KeyRound,
      metaRu: '~15 сек · без карты',
      metaEn: '~15s · no card',
      titleRu: 'Ключ или Trial\u00A024ч',
      titleEn: 'License or 24h Trial',
      bodyRu: (
        <>
          Зарегистрируйся на сайте и купи ключ в{' '}
          <button
            type="button"
            onClick={onOpenCabinet}
            className="text-[#a6ff00] underline underline-offset-4 cursor-pointer"
          >
            личном кабинете
          </button>{' '}
          (или активируй бесплатный Trial на 24&nbsp;часа вверху страницы).
        </>
      ),
      bodyEn: (
        <>
          Create an account and pick a key in the{' '}
          <button
            type="button"
            onClick={onOpenCabinet}
            className="text-[#a6ff00] underline underline-offset-4 cursor-pointer"
          >
            user portal
          </button>{' '}
          (or activate the free 24h Trial at the top of the page).
        </>
      )
    },
    {
      num: '02',
      stepRu: 'ШАГ 02',
      stepEn: 'STEP 02',
      icon: Play,
      metaRu: 'Admin · Round 2 Clean',
      metaEn: 'Admin · Round 2 Clean',
      titleRu: 'Запуск лаунчера',
      titleEn: 'Run the Launcher',
      bodyRu:
        'Скачай актуальный билд из кабинета, закрой игры, Steam, Discord, браузеры и запусти NYRIX от имени Администратора.',
      bodyEn:
        'Download the latest build from your portal, close games, Steam, Discord and browsers, then run NYRIX as Administrator.'
    },
    {
      num: '03',
      stepRu: 'ШАГ 03',
      stepEn: 'STEP 03',
      icon: Zap,
      metaRu: 'Reboot · SHA-256 Backup',
      metaEn: 'Reboot · SHA-256 Backup',
      titleRu: 'Перезагрузка и игра',
      titleEn: 'Reboot & Play Clean',
      bodyRu:
        'Вставь ключ, нажми «Запустить полную защиту» и перезагрузи ПК — 30\u00A0секунд, и система выходит с чистым HWID.',
      bodyEn:
        'Paste your key, click "Start Full Protection" and reboot — 30\u00A0seconds later Windows boots with a clean HWID.'
    }
  ];

  const readyCount = Object.values(checked).filter(Boolean).length;
  const toggleCheck = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section id="tiers" className="py-24 border-t border-white/10">
      <div className="wrap">
        <SectionReveal>
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <div className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.12em] text-[#a6ff00] mb-2">
                {ru ? '02 // ВЫБОР ВЕРСИИ И ЗАПУСК' : '02 // EDITIONS & LAUNCH FLOW'}
              </div>
              <h2 className="font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-extrabold uppercase tracking-tight">
                {ru ? 'LITE ИЛИ ELITE — КАК ПОЛЬЗОВАТЬСЯ' : 'LITE VS ELITE — HOW IT WORKS'}
              </h2>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <MotionTabs
                compact
                layoutId="editions-view-mode"
                value={view}
                onChange={setView}
                items={[
                  { value: 'cards', label: ru ? 'Обзор веток' : 'Overview' },
                  { value: 'matrix', label: ru ? 'Таблица сравнения' : 'Compare Matrix' }
                ]}
              />
            </div>
          </div>
        </SectionReveal>

        {/* PART A: Editions Overview OR shadcn/ui Comparison Matrix */}
        <AnimatePresence mode="wait">
          {view === 'cards' ? (
            <motion.div
              key="editions-cards"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10"
            >
              <SpotlightCard innerClassName="p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/15 bg-white/[0.04] font-mono-tech text-[10.5px] font-bold uppercase tracking-wider text-[#cfd8d2]">
                      <Layers className="w-3.5 h-3.5 text-[#a6ff00]" />
                      USER-MODE · HWID VAULT
                    </span>
                    <span className="font-mono-tech text-[12.5px] font-bold text-[#a6ff00] whitespace-nowrap">
                      {ru ? 'от 280\u00A0₽ (1д) · 1\u00A0100\u00A0₽ (30д)' : 'from $3 (1d) · $12 (30d)'}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] font-extrabold uppercase mb-2.5">NYRIX LITE</h3>
                  <p className="text-[15.5px] text-[#bfc9c3] mb-5">
                    {ru
                      ? 'Для большинства игр и рабочих задач. Полностью работает на любой Windows\u00A010/11, включая самую новую 24H2.'
                      : 'Built for modded servers, softer anti-cheats and daily multi-account workflows on Windows 10/11 24H2.'}
                  </p>
                  <ul className="hud-list">
                    <li>Rust на моддовых серверах — modded (Oxide / Carbon / uMod)</li>
                    <li>CS2, GTA Online и мягкие community-античиты</li>
                    <li>Несколько аккаунтов на одной машине без связки</li>
                    <li>Ресейл Steam, сброс привязки VPN и партнёрских сетей</li>
                    <li><strong>Multi-profile HWID Vault</strong> — до 5&nbsp;профилей с hot swap</li>
                    <li>Discord anti-link cleanup и очистка следов браузеров</li>
                    <li>Faster update channel — ежечасная проверка обновлений</li>
                  </ul>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3 flex-wrap">
                  <span className="font-mono-tech text-[11px] text-[#839089]">WIN 10 / 11 24H2 · NATIVE</span>
                  <a href="#pricing" className="font-mono-tech text-[11.5px] font-bold uppercase text-[#a6ff00] hover:underline">
                    {ru ? 'Тарифы Lite ↓' : 'See Lite plans ↓'}
                  </a>
                </div>
              </SpotlightCard>

              <SpotlightCard beam featured innerClassName="p-7 flex flex-col justify-between relative">
                <div className="hazard-bar--thin absolute top-0 inset-x-0" aria-hidden="true" />
                <div>
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#a6ff00] text-[#060708] font-mono-tech text-[10.5px] font-extrabold uppercase tracking-wider">
                      <Cpu className="w-3.5 h-3.5" />
                      RING-0 KERNEL · AMD CPU
                    </span>
                    <span className="font-mono-tech text-[12.5px] font-bold text-[#a6ff00] whitespace-nowrap">
                      {ru ? 'от 750\u00A0₽ (1д) · 2\u00A0800\u00A0₽ (30д)' : 'from $8 (1d) · $30 (30d)'}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] font-extrabold uppercase mb-2.5">NYRIX ELITE</h3>
                  <p className="text-[15.5px] text-[#bfc9c3] mb-5">
                    {ru
                      ? 'Всё из Lite плюс ядерный драйвер для жёстких античитов, Premium AMD CPU спуф в комплекте и приоритетная поддержка. Windows\u00A011 24H2 — через BootBypass.'
                      : 'Everything in Lite plus Ring-0 kernel driver for strict anti-cheats, Premium AMD CPU spoof and <1h Telegram support.'}
                  </p>
                  <ul className="hud-list">
                    <li>Rust на официальных серверах Facepunch</li>
                    <li>Apex Legends, Fortnite (кроме турниров), Delta Force</li>
                    <li><strong>Kernel driver</strong> (AMD / Intel anti-cheat bypass)</li>
                    <li><strong>Premium AMD hypervisor CPU спуф</strong> — включён в комплект</li>
                    <li><strong>Приоритетная поддержка</strong> — ответ до 1&nbsp;часа в Telegram</li>
                    <li>Ранний доступ (Early access) на новые обходы и билды</li>
                  </ul>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3 flex-wrap">
                  <span className="font-mono-tech text-[11px] text-[#a6ff00]">WIN 11 24H2 · BOOTBYPASS</span>
                  <a href="#pricing" className="font-mono-tech text-[11.5px] font-bold uppercase text-[#a6ff00] hover:underline">
                    {ru ? 'Тарифы Elite ↓' : 'See Elite plans ↓'}
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ) : (
            <motion.div
              key="editions-matrix"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mb-10"
            >
              <SpotlightCard innerClassName="p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[580px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/12 bg-[#080b0d]">
                        <th className="py-4 px-5 font-mono-tech text-[11px] uppercase tracking-wider text-[#8e9b93]">
                          {ru ? 'Параметр / Контур защиты' : 'Capability / Layer'}
                        </th>
                        <th className="py-4 px-5 font-display text-[13px] font-extrabold uppercase text-white w-[160px] text-center">
                          LITE
                          <span className="block font-mono-tech text-[10.5px] font-semibold text-[#8e9b93] mt-0.5">
                            {ru ? '1 100 ₽ / 30д' : '$12 / 30d'}
                          </span>
                        </th>
                        <th className="py-4 px-5 font-display text-[13px] font-extrabold uppercase text-[#a6ff00] bg-[#a6ff00]/[0.07] border-l border-[#a6ff00]/25 w-[180px] text-center">
                          ELITE
                          <span className="block font-mono-tech text-[10.5px] font-semibold text-[#d3e6a8] mt-0.5">
                            {ru ? '2 800 ₽ / 30д' : '$30 / 30d'}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {MATRIX_ROWS.map((row, idx) => (
                        <tr
                          key={idx}
                          className="border-b last:border-b-0 border-white/8 hover:bg-white/[0.025] transition-colors"
                        >
                          <td className="py-3.5 px-5 text-[14.5px] text-[#dce5df]">
                            {ru ? row.featureRu : row.featureEn}
                          </td>
                          <td className="py-3.5 px-5 text-center">
                            {row.liteTextRu ? (
                              <span className="inline-block px-2 py-0.5 bg-white/[0.05] border border-white/12 font-mono-tech text-[11px] text-[#cfd8d2]">
                                {ru ? row.liteTextRu : row.liteTextEn}
                              </span>
                            ) : row.lite ? (
                              <span className="inline-flex items-center justify-center w-6 h-6 bg-[#a6ff00]/12 border border-[#a6ff00]/40 text-[#a6ff00]">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-6 h-6 text-[#59645e]">
                                <Minus className="w-4 h-4" />
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-5 text-center bg-[#a6ff00]/[0.045] border-l border-[#a6ff00]/20">
                            {row.eliteTextRu ? (
                              <span className="inline-block px-2 py-0.5 bg-[#a6ff00]/16 border border-[#a6ff00]/45 font-mono-tech text-[11px] font-bold text-[#a6ff00]">
                                {ru ? row.eliteTextRu : row.eliteTextEn}
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-6 h-6 bg-[#a6ff00] text-[#060708]">
                                <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-5 py-4 border-t border-white/10 bg-[#080b0d] flex items-center justify-between gap-4 flex-wrap">
                  <span className="font-mono-tech text-[11px] text-[#839089]">
                    {ru
                      ? 'Не уверен, какая версия нужна? Начни с бесплатного Trial 24ч на базе Lite.'
                      : 'Unsure which edition fits? Test with the free 24h Lite Trial first.'}
                  </span>
                  <ChamferButton onClick={onOpenCabinet} className="min-h-[40px] px-5 text-[11px]">
                    {ru ? 'Открыть кабинет / Trial 24ч' : 'Open Portal / 24h Trial'}
                  </ChamferButton>
                </div>
              </SpotlightCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PART B: motionsites.ai Connected 3-Step Interactive Launch Timeline */}
        <SectionReveal delay={0.05} className="mb-8">
          <div className="hidden md:flex items-center justify-between gap-4 mb-4 px-1">
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#8e9b93]">
              {ru ? 'ПОРЯДОК ЗАПУСКА // 3 ШАГА ДО ЧИСТОГО HWID' : 'LAUNCH SEQUENCE // 3 STEPS TO CLEAN HWID'}
            </span>
            <div className="flex-1 max-w-[420px] h-1 bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-[#a6ff00] shadow-[0_0_12px_#a6ff00]"
                animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              />
            </div>
            <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">
              0{activeStep + 1} / 03
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = idx === activeStep;
              return (
                <div
                  key={s.num}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className="cursor-pointer"
                >
                  <SpotlightCard
                    featured={isActive}
                    innerClassName={`p-6 transition-colors ${
                      isActive ? 'ring-1 ring-[#a6ff00]/45' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-8 h-8 inline-flex items-center justify-center border transition-colors ${
                            isActive
                              ? 'bg-[#a6ff00] text-[#060708] border-[#a6ff00]'
                              : 'bg-white/[0.04] text-[#a6ff00] border-white/15'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="font-display text-[12px] font-extrabold text-[#a6ff00]">
                          {ru ? s.stepRu : s.stepEn}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[10.5px] px-2 py-0.5 bg-white/[0.04] border border-white/10 text-[#9aa7a0]">
                        {ru ? s.metaRu : s.metaEn}
                      </span>
                    </div>
                    <h3 className="font-display text-[17px] font-bold mb-2 text-white">
                      {ru ? s.titleRu : s.titleEn}
                    </h3>
                    <p className="text-[15px] text-[#b8c4bd] leading-relaxed">
                      {ru ? s.bodyRu : s.bodyEn}
                    </p>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </SectionReveal>

        {/* PART C: 21st.dev / shadcn/ui Interactive Pre-Launch Readiness Checklist */}
        <SectionReveal delay={0.08}>
          <div className="p-5 bg-[#0a0d0f]/90 border border-white/10">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
              <div className="font-mono-tech text-[11.5px] font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]" />
                {ru ? 'ЧЕК-ЛИСТ ПЕРЕД ЗАПУСКОМ' : 'PRE-LAUNCH SYSTEM CHECKLIST'}
                <span className="text-[#7c8982] font-normal hidden sm:inline">
                  {ru ? '· кликни, чтобы отметить' : '· click items to toggle'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-24 h-1.5 bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#a6ff00]"
                    animate={{ width: `${(readyCount / CHECKLIST_ITEMS.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                </div>
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00] whitespace-nowrap">
                  {readyCount}/{CHECKLIST_ITEMS.length} {ru ? 'ГОТОВО' : 'READY'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {CHECKLIST_ITEMS.map((item) => {
                const Icon = item.icon;
                const isDone = checked[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    aria-pressed={isDone}
                    className={`text-left p-4 border transition-all cursor-pointer ${
                      isDone
                        ? 'bg-[#0f1411] border-[#a6ff00]/35 border-l-2 border-l-[#a6ff00]'
                        : 'bg-[#080a0c] border-white/10 border-l-2 border-l-white/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold uppercase tracking-wider text-[#a6ff00]">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.badge}</span>
                      </span>
                      <span
                        className={`w-5 h-5 inline-flex items-center justify-center border transition-colors ${
                          isDone
                            ? 'bg-[#a6ff00] border-[#a6ff00] text-[#060708]'
                            : 'border-white/25 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    </div>
                    <div className="font-mono-tech text-[11.5px] font-bold text-white mb-1">
                      {ru ? item.titleRu : item.titleEn}
                    </div>
                    <div className="text-[13.5px] text-[#c2cdc6] leading-snug">
                      {ru ? item.descRu : item.descEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
