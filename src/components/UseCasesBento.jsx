import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  Crosshair,
  GlobeLock,
  Layers,
  Radio,
  ShieldCheck
} from 'lucide-react';
import { SectionReveal, SpotlightCard } from './UiPrimitives';

const GAMES = [
  {
    id: 'rust',
    name: 'Rust',
    tier: 'PRO',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    api: 'DirectX 12 · Unity',
    focus: '1% Low & 3D V-Cache',
    noteRu: 'Снимает микрофризы на густонаселённых серверах, настраивает CPU Affinity под Ryzen X3D / Intel и очищает устаревшие шейдеры.',
    noteEn: 'Smooths micro-stutters on high-pop servers with Ryzen X3D / Intel CPU affinity tuning and DX12 shader cache cleanup.'
  },
  {
    id: 'cs2',
    name: 'CS2',
    tier: 'LITE',
    priceRu: '1\u00A0100\u00A0₽',
    priceEn: '$12',
    api: 'DirectX 11 · Source 2',
    focus: 'Low Input Latency',
    noteRu: 'Подходит базовый тариф Lite (от 280\u00A0₽): фиксация игрового плана питания, очистка кеша и стабильный фреймтайм на 240–360 Гц.',
    noteEn: 'Lite edition (from $3) locks power state, clears shader clutter and delivers consistent frame pacing for 240–360Hz monitors.'
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    tier: 'PRO',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    api: 'DirectX 12',
    focus: 'Timer 0.5ms + QoS',
    noteRu: 'Рекомендуется Pro: приоритет GPU MSI Mode, точный таймер 0.50 ms и сетевой стек TCP/UDP без скачков пинга в файтах.',
    noteEn: 'Pro recommended: GPU MSI Mode priority, 0.50 ms timer lock and low-jitter TCP/UDP network tuning.'
  },
  {
    id: 'fortnite',
    name: 'Fortnite',
    tier: 'PRO',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    api: 'Performance / DX12',
    focus: 'Endgame Frame Pacing',
    noteRu: 'Стабилизирует 1% Low в поздних зонах и убирает подгрузки текстур за счёт очистки кешей и отключения парковки ядер.',
    noteEn: 'Stabilizes late-game 1% Low FPS and eliminates texture hitches via shader cache reset and core unparking.'
  },
  {
    id: 'delta',
    name: 'Delta Force',
    tier: 'PRO',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    api: 'DirectX 12 · UE5',
    focus: 'UE5 Stutter Fix',
    noteRu: 'Оптимизирует планировщик потоков и шейдерный кеш Unreal Engine 5 для ровного FPS на больших картах.',
    noteEn: 'Tunes thread scheduling and Unreal Engine 5 shader caching for steady frame times on large maps.'
  },
  {
    id: 'tarkov',
    name: 'Tarkov',
    tier: 'PRO',
    priceRu: '2\u00A0800\u00A0₽',
    priceEn: '$30',
    api: 'DirectX 11 · Unity',
    focus: 'RAM & Physical Cores',
    noteRu: 'Выделяет физические ядра CPU и очищает фоновую нагрузку на ОЗУ — заметно плавнее прицеливание на Streets и Lighthouse.',
    noteEn: 'Prioritizes physical CPU cores and frees background RAM overhead for smoother scoping on heavy maps.'
  }
];

/*
 * 21st.dev Bento Grid with micro-UI widgets + motion.dev Game Profile Console
 */
export function UseCasesBento({ lang }) {
  const ru = lang === 'ru';
  const [selectedGame, setSelectedGame] = useState('rust');
  const [activeSlot, setActiveSlot] = useState(1);

  const curGame = GAMES.find((g) => g.id === selectedGame) || GAMES[0];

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
                {ru ? 'ДЛЯ КОГО СДЕЛАН NYRIX' : 'BUILT FOR EVERY GAMER'}
              </h2>
            </div>
            <div className="hidden lg:block hazard-bar flex-1 max-w-[360px] mb-2" aria-hidden="true" />
          </div>
        </SectionReveal>

        {/* 21st.dev Bento Cards with dedicated micro-UI telemetry headers */}
        <SectionReveal delay={0.04} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">01 // SHOOTERS</span>
                <Crosshair className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2.5 mb-4 bg-[#070a0b] border border-white/10 flex items-center justify-between gap-1.5 font-mono-tech text-[10px]">
                <span className="px-1.5 py-0.5 bg-[#a6ff00]/15 text-[#a6ff00] font-bold">DX12</span>
                <span className="px-1.5 py-0.5 bg-white/[0.05] text-[#cfd8d2]">1% LOW</span>
                <span className="px-1.5 py-0.5 bg-white/[0.05] text-[#cfd8d2]">0.5MS</span>
                <span className="text-[#7c8a82] ml-auto">30s</span>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'Rust и шутеры' : 'Rust & Shooters'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Убираем микрофризы и просадки 1% Low в Rust, CS2, Apex, Fortnite и Delta Force без разгона и риска для железа.'
                  : 'Eliminates micro-stutters and 1% Low drops in Rust, CS2, Apex, Fortnite and Delta Force with safe OS tuning.'}
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">02 // PRESETS</span>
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
                {ru ? '5 профилей Vault' : '5-Slot Preset Vault'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Отдельные пресеты P1–P5 под соревновательные шутеры, стрим, монтаж и тихий ночной режим в 1 клик.'
                  : 'Store up to 5 tailored profiles (P1–P5) for competitive play, streaming, editing and quiet mode with 1-click swap.'}
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">03 // STREAMING</span>
                <Radio className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2.5 mb-4 bg-[#070a0b] border border-white/10 flex items-center justify-between gap-2 font-mono-tech text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-[#a6ff00] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a6ff00]" />
                  NVENC P6
                </span>
                <span className="text-[#9aa7a0]">0 DROPS</span>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'Стримы и OBS' : 'Streaming & OBS'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Разделение приоритетов CPU и резерв GPU-кодировщика NVENC: трансляция на Kick или Twitch идёт без просадок FPS.'
                  : 'Splits CPU threads and reserves NVENC encoder headroom so Kick or Twitch streams stay smooth at high FPS.'}
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard innerClassName="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-mono-tech text-[11px] font-bold text-[#a6ff00]">04 // NETWORK</span>
                <GlobeLock className="w-4 h-4 text-[#a6ff00]" />
              </div>
              <div className="p-2.5 mb-4 bg-[#070a0b] border border-white/10 flex items-center justify-between gap-1.5 font-mono-tech text-[10px] text-[#cfd8d2]">
                <span>TCP</span>
                <span className="text-[#a6ff00]">·</span>
                <span>UDP</span>
                <span className="text-[#a6ff00]">·</span>
                <span>QOS</span>
                <span className="text-[#a6ff00] ml-auto font-bold">LOW PING</span>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2">
                {ru ? 'Стабильный пинг' : 'Low-Jitter Network'}
              </h3>
              <p className="text-[14.5px] text-[#b8c4bd] leading-relaxed">
                {ru
                  ? 'Тонкая настройка буферов сетевой карты, отключение Nagle и приоритет игровых пакетов без сторонних прокси.'
                  : 'Optimizes NIC buffers, disables Nagle delay and prioritizes game traffic natively without extra tunnels.'}
              </p>
            </div>
          </SpotlightCard>
        </SectionReveal>

        {/* Interactive 21st.dev Game Optimization Console */}
        <SectionReveal delay={0.07}>
          <SpotlightCard innerClassName="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
              <span className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#a6ff00]" />
                {ru ? 'Подбор пресета — выбери свою игру:' : 'Preset matcher — pick your game:'}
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
                          {ru ? 'Графический API' : 'Graphics API'}
                        </div>
                        <div className="font-mono-tech text-[12.5px] font-bold text-white mt-0.5">
                          {curGame.api}
                        </div>
                      </div>
                      <div className="px-3 py-2 bg-[#0d1114] border border-white/10">
                        <div className="font-mono-tech text-[10px] uppercase text-[#7f8c85]">
                          {ru ? 'Фокус пресета' : 'Tuning Focus'}
                        </div>
                        <div className="font-mono-tech text-[12.5px] font-bold text-[#dce5df] mt-0.5">
                          {curGame.focus}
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
