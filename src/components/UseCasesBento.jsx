import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  Crosshair,
  GlobeLock,
  Layers,
  PackageCheck,
  ShieldCheck
} from 'lucide-react';
import { SectionReveal, SpotlightCard } from './UiPrimitives';

const GAMES = [
  {
    id: 'rust-mod',
    name: 'Rust Modded',
    tier: 'LITE',
    priceRu: '1\u00A0100\u00A0₽',
    priceEn: '$12',
    ac: 'Oxide / Carbon / uMod',
    win24: 'Native 24H2',
    noteRu: 'Полностью работает на Lite (1\u00A0100\u00A0₽) на любой Windows\u00A010/11 24H2. Можно проверить на бесплатном Trial 24ч.',
    noteEn: 'Fully supported on Lite ($12) across Windows 10/11 24H2. Test with the free 24h Trial first.'
  },
  {
    id: 'rust-off',
    name: 'Rust Official',
    tier: 'ELITE',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    ac: 'Facepunch · EAC',
    win24: 'BootBypass SMSS',
    noteRu: 'Требуется Elite (2\u00A0800\u00A0₽) с ядерным Ring-0 драйвером и AMD CPU спуфом. На 24H2 работает через BootBypass.',
    noteEn: 'Requires Elite ($30) with Ring-0 kernel driver and AMD CPU spoof. Uses BootBypass on Windows 11 24H2.'
  },
  {
    id: 'cs2',
    name: 'CS2 / GTA Online',
    tier: 'LITE',
    priceRu: '280\u00A0₽+',
    priceEn: '$3+',
    ac: 'VAC / Social Club',
    win24: 'Native 24H2',
    noteRu: 'Подходит базовый тариф Lite (от 280\u00A0₽) + очистка кешей Steam и браузеров в Round 2.',
    noteEn: 'Lite edition (from $3) plus Round 2 Steam & browser trace cleanup covers both games.'
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    tier: 'ELITE',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    ac: 'EA App · EAC',
    win24: 'BootBypass SMSS',
    noteRu: 'Требуется Elite с Kernel драйвером. Перед запуском закрой EA App и отключи HVCI.',
    noteEn: 'Requires Elite kernel driver. Close EA App and disable HVCI before launching.'
  },
  {
    id: 'fortnite',
    name: 'Fortnite*',
    tier: 'ELITE',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    ac: 'EAC (кроме турниров)',
    win24: 'BootBypass SMSS',
    noteRu: 'Поддерживается на Elite (кроме турнирных режимов). Secure Boot и TPM 2.0 оставляй включёнными.',
    noteEn: 'Supported on Elite (excluding tournament playlists). Keep Secure Boot and TPM 2.0 enabled.'
  },
  {
    id: 'delta',
    name: 'Delta Force',
    tier: 'ELITE',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    ac: 'ACE Anti-Cheat',
    win24: 'BootBypass SMSS',
    noteRu: 'Работает на Elite с Ring-0 обходом. Закрой ACE-Tray перед запуском лаунчера NYRIX.',
    noteEn: 'Supported on Elite Ring-0 bypass. Close ACE-Tray before launching NYRIX.'
  }
];

/*
 * 21st.dev Bento Grid with micro-UI widgets + motion.dev Game Compatibility Console
 */
export function UseCasesBento({ lang }) {
  const ru = lang === 'ru';
  const [selectedGame, setSelectedGame] = useState('rust-off');
  const [activeSlot, setActiveSlot] = useState(1);

  const curGame = GAMES.find((g) => g.id === selectedGame) || GAMES[1];

  return (
    <section id="audience" className="py-24 border-t border-white/10">
      <div className="wrap">
        <SectionReveal>
          <div className="flex items-end justify-between gap-6 flex-wrap mb-11">
            <div>
              <div className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.12em] text-[#a6ff00] mb-2">
                {ru ? '03 // СЦЕНАРИИ И ИГРЫ' : '03 // USE CASES & GAMES'}
              </div>
              <h2 className="font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-extrabold uppercase tracking-tight">
                {ru ? 'ДЛЯ КОГО СДЕЛАН NYRIX' : 'BUILT FOR EVERY WORKFLOW'}
              </h2>
            </div>
            <div className="hidden lg:block hazard-bar flex-1 max-w-[360px] mb-2" aria-hidden="true" />
          </div>
        </SectionReveal>

        {/* 21st.dev Bento Cards with dedicated micro-UI telemetry headers */}
        <SectionReveal delay={0.04} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          {/* Card 01: Gaming */}
          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">01 // GAMING</span>
                <Crosshair className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2.5 mb-4 bg-[#070a0b] border border-white/10 flex items-center justify-between gap-1.5 font-mono-tech text-[10px]">
                <span className="px-1.5 py-0.5 bg-[#a6ff00]/15 text-[#a6ff00] font-bold">EAC</span>
                <span className="px-1.5 py-0.5 bg-white/[0.05] text-[#cfd8d2]">VAC</span>
                <span className="px-1.5 py-0.5 bg-white/[0.05] text-[#cfd8d2]">ACE</span>
                <span className="text-[#7c8a82] ml-auto">30s</span>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'Rust и шутеры' : 'Rust & Shooters'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Поймал бан на сервере — NYRIX обновляет HWID за 30\u00A0секунд. Lite закрывает Oxide/Carbon/uMod и CS2, Elite — Facepunch, Apex, Fortnite и Delta Force.'
                  : 'Refresh hardware IDs in 30\u00A0seconds. Lite handles Oxide/Carbon/uMod & CS2; Elite covers Facepunch, Apex, Fortnite and Delta Force.'}
              </p>
            </div>
          </SpotlightCard>

          {/* Card 02: Multi-Account interactive 5-slot Vault widget */}
          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">02 // MULTI-ACC</span>
                <Layers className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2 mb-4 bg-[#070a0b] border border-white/10 grid grid-cols-5 gap-1 font-mono-tech text-[10px]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onMouseEnter={() => setActiveSlot(n)}
                    onClick={() => setActiveSlot(n)}
                    className={`py-1 font-bold transition-colors cursor-pointer ${
                      activeSlot === n
                        ? 'bg-[#a6ff00] text-[#060708]'
                        : 'bg-white/[0.04] text-[#8d9a93] hover:text-white'
                    }`}
                  >
                    P{n}
                  </button>
                ))}
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'Мультиаккаунтинг' : 'Multi-Account Vault'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'До 5\u00A0раздельных профилей в HWID Vault на одной машине. Антифрод и анти-спам платформ не связывают сессии между собой.'
                  : 'Keep up to 5\u00A0isolated hardware profiles on one PC so anti-fraud systems never link separate sessions.'}
              </p>
            </div>
          </SpotlightCard>

          {/* Card 03: Resale Steam */}
          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">03 // RESALE</span>
                <PackageCheck className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2.5 mb-4 bg-[#070a0b] border border-white/10 flex items-center justify-between gap-2 font-mono-tech text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-[#a6ff00] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a6ff00]" />
                  CLEAN HWID
                </span>
                <span className="text-[#9aa7a0]">0 TRACES</span>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'Ресейл Steam' : 'Steam Resale'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Свежий аппаратный профиль под каждую сделку — покупатель получает аккаунт без следов прошлого железа и кешей.'
                  : 'Fresh hardware profile for every handoff so accounts stay clean of prior machine caches and tokens.'}
              </p>
            </div>
          </SpotlightCard>

          {/* Card 04: VPN & Affiliate */}
          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">04 // VPN & AFFILIATE</span>
                <GlobeLock className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2.5 mb-4 bg-[#070a0b] border border-white/10 flex items-center justify-between gap-1.5 font-mono-tech text-[10px] text-[#cfd8d2]">
                <span>MAC</span>
                <span className="text-[#a6ff00]">·</span>
                <span>GUID</span>
                <span className="text-[#a6ff00]">·</span>
                <span>SMBIOS</span>
                <span className="text-[#a6ff00] ml-auto font-bold">ROTATE</span>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'VPN / Affiliate' : 'VPN / Affiliate'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Сброс привязки устройства для VPN-сервисов и партнёрских сетей без переустановки Windows.'
                  : 'Reset machine bindings for VPN tools and affiliate networks without reinstalling Windows.'}
              </p>
            </div>
          </SpotlightCard>
        </SectionReveal>

        {/* Interactive 21st.dev Game & Anti-Cheat Compatibility Console */}
        <SectionReveal delay={0.07}>
          <SpotlightCard innerClassName="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
              <span className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#a6ff00]" />
                {ru ? 'Проверка совместимости — выбери свою игру:' : 'Compatibility check — pick your game:'}
              </span>
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#080a0c] border border-white/12">
                {GAMES.map((g) => {
                  const active = g.id === selectedGame;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGame(g.id)}
                      className={`relative z-10 px-3 py-1.5 font-mono-tech text-[11.5px] font-bold transition-colors cursor-pointer ${
                        active ? 'text-[#060708]' : 'text-[#cfd8d2] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="game-compat-pill"
                          transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                          className="absolute inset-0 -z-10 bg-[#a6ff00]"
                        />
                      )}
                      {g.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={curGame.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.16 }}
                className="p-4 sm:p-5 bg-[#070a0b] border border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
                  <div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3.5">
                      <div className="px-3 py-2 bg-[#0d1114] border border-white/10">
                        <div className="font-mono-tech text-[10px] uppercase text-[#7f8c85]">
                          {ru ? 'Рекомендуемый тариф' : 'Recommended Tier'}
                        </div>
                        <div className="font-mono-tech text-[12.5px] font-bold text-[#a6ff00] mt-0.5">
                          NYRIX {curGame.tier} · {ru ? curGame.priceRu : curGame.priceEn}
                        </div>
                      </div>
                      <div className="px-3 py-2 bg-[#0d1114] border border-white/10">
                        <div className="font-mono-tech text-[10px] uppercase text-[#7f8c85]">
                          {ru ? 'Античит' : 'Anti-Cheat'}
                        </div>
                        <div className="font-mono-tech text-[12.5px] font-bold text-white mt-0.5">
                          {curGame.ac}
                        </div>
                      </div>
                      <div className="px-3 py-2 bg-[#0d1114] border border-white/10">
                        <div className="font-mono-tech text-[10px] uppercase text-[#7f8c85]">
                          Windows 11 24H2
                        </div>
                        <div className="font-mono-tech text-[12.5px] font-bold text-[#dce5df] mt-0.5">
                          {curGame.win24}
                        </div>
                      </div>
                    </div>
                    <p className="text-[14.5px] text-[#c5cfc9]">{ru ? curGame.noteRu : curGame.noteEn}</p>
                  </div>

                  <a
                    href="#pricing"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[#a6ff00]/50 bg-[#a6ff00]/12 hover:bg-[#a6ff00] hover:text-[#060708] font-mono-tech text-[11.5px] font-bold uppercase text-[#a6ff00] transition-colors whitespace-nowrap"
                  >
                    <span>{ru ? `Смотреть ${curGame.tier}` : `See ${curGame.tier}`}</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
}
