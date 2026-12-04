import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, HardDrive, Layers, Network, ShieldCheck, Terminal } from 'lucide-react';
import { SpotlightCard } from './UiPrimitives';

const LANES = [
  {
    id: 'cpu',
    idx: '01',
    icon: HardDrive,
    titleRu: 'CPU, таймер и питание',
    titleEn: 'CPU, Timer & Power',
    tags: 'Timer 0.5ms · Core Parking · Power Plan',
    badge: 'TUNED',
    detailRu: 'Фиксация системного таймера 0.50 ms, снятие парковки ядер Ryzen X3D / Intel P-Core и выделенный игровой план питания.',
    detailEn: 'Locks Windows high-res timer to 0.50 ms, disables core parking for Ryzen X3D / Intel P-Cores and enables low-latency power profile.',
    path: 'M 468 128 C 536 128, 548 44, 634 44'
  },
  {
    id: 'net',
    idx: '02',
    icon: Network,
    titleRu: 'GPU IRQ, ввод и сеть',
    titleEn: 'GPU IRQ, Input & Network',
    tags: 'MSI Mode · TCP/UDP QoS · Low Input Lag',
    badge: 'BOOSTED',
    detailRu: 'Приоритет прерываний видеокарты (MSI Mode), отключение задержки Nagle и QoS-маршрутизация игрового трафика.',
    detailEn: 'Configures GPU MSI interrupt priority, disables Nagle delay and optimizes NIC TCP/UDP packet pacing.',
    path: 'M 468 128 L 634 128'
  },
  {
    id: 'cache',
    idx: '03',
    icon: Layers,
    titleRu: 'Шейдеры и кеш игр',
    titleEn: 'Shaders & Game Caches',
    tags: 'DX12 Cache · NVIDIA/AMD · Steam · Temp',
    badge: 'CLEANED',
    detailRu: 'Автоматическая очистка устаревших шейдеров DirectX 12, кешей Steam/Epic и временных файлов ОС после крупных патчей.',
    detailEn: 'Cleans stale DirectX 12 / GPU shader caches, Steam/Epic temp data and background clutter after game patches.',
    path: 'M 468 128 C 536 128, 548 212, 634 212'
  }
];

/*
 * 21st.dev AnimatedBeam + CpuArchitecture Interactive Hub Component
 */
export function KernelPipelineHub({ lang }) {
  const ru = lang === 'ru';
  const [activeId, setActiveId] = useState('cpu');
  const activeLane = LANES.find((l) => l.id === activeId) || LANES[0];

  return (
    <SpotlightCard innerClassName="p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
        <div>
          <div className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]" />
            {ru ? 'АРХИТЕКТУРА ОПТИМИЗАЦИИ' : 'OPTIMIZATION ARCHITECTURE'}
            <span className="text-[#7c8881] font-medium">// ANIMATED BEAM HUB</span>
          </div>
          <p className="font-mono-tech text-[11px] text-[#839089] mt-1">
            {ru
              ? 'Наведи или кликни на контур справа — увидишь какие подсистемы ускоряет NYRIX'
              : 'Hover or click any contour on the right to inspect what NYRIX tunes'}
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono-tech text-[11px]">
          <span className="px-2.5 py-1 bg-[#a6ff00]/12 border border-[#a6ff00]/45 text-[#a6ff00] font-bold">
            TIMER · 0.50 MS
          </span>
          <span className="px-2.5 py-1 bg-white/[0.03] border border-white/12 text-[#b8c4bd]">
            ~30 СЕК
          </span>
        </div>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-[240px_1fr_370px] gap-6 lg:gap-0 items-center min-h-[256px]">
        <svg
          viewBox="0 0 960 256"
          fill="none"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        >
          <defs>
            <filter id="beamGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path d="M 232 76 C 288 76, 300 128, 356 128" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M 232 180 C 288 180, 300 128, 356 128" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path
            d="M 232 76 C 288 76, 300 128, 356 128"
            stroke="#a6ff00"
            strokeWidth="2.2"
            strokeLinecap="round"
            filter="url(#beamGlow)"
            className="pulse-path"
          />
          <path
            d="M 232 180 C 288 180, 300 128, 356 128"
            stroke="#a6ff00"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#beamGlow)"
            className="pulse-path pulse-path-2"
          />

          {LANES.map((lane, idx) => {
            const isSel = lane.id === activeId;
            return (
              <g key={lane.id}>
                <path
                  d={lane.path}
                  stroke={isSel ? 'rgba(166,255,0,0.45)' : 'rgba(255,255,255,0.12)'}
                  strokeWidth={isSel ? '2' : '1.4'}
                />
                <path
                  d={lane.path}
                  stroke="#a6ff00"
                  strokeWidth={isSel ? '2.8' : '1.8'}
                  strokeLinecap="round"
                  filter="url(#beamGlow)"
                  className={`pulse-path ${idx === 1 ? 'pulse-path-2' : idx === 2 ? 'pulse-path-3' : ''}`}
                  opacity={isSel ? 1 : 0.45}
                />
              </g>
            );
          })}
        </svg>

        <div className="relative z-10 flex flex-col gap-4">
          <div className="p-4 bg-[#0b0e10]/95 border border-white/14 hover:border-[#a6ff00]/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 shrink-0 bg-[#a6ff00]/12 border border-[#a6ff00]/45 text-[#a6ff00] inline-flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[12.5px] font-bold uppercase text-white">Лаунчер NYRIX</div>
                <div className="font-mono-tech text-[10.5px] text-[#86938c] mt-0.5">5 игровых профилей</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#0b0e10]/95 border border-white/14 hover:border-[#a6ff00]/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 shrink-0 bg-white/[0.05] border border-white/18 text-[#d4ded8] inline-flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#a6ff00]" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[12.5px] font-bold uppercase text-white">System Pre-Check</div>
                <div className="font-mono-tech text-[10.5px] text-[#86938c] mt-0.5">XMP / EXPO · Game Mode</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-center py-4 lg:py-0">
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.32, 0.12, 0.32] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-48 h-48 rounded-full border border-[#a6ff00]/30 pointer-events-none"
            />
            <div className="absolute w-36 h-36 rounded-full bg-[#a6ff00]/12 blur-2xl pointer-events-none" />

            <div className="absolute -top-2.5 flex gap-2" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <span key={n} className="w-1 h-2.5 bg-[#a6ff00]/55" />
              ))}
            </div>
            <div className="absolute -bottom-2.5 flex gap-2" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <span key={n} className="w-1 h-2.5 bg-[#a6ff00]/55" />
              ))}
            </div>

            <div className="border-beam-wrap chamfer w-[212px]">
              <div className="border-beam-spinner" aria-hidden="true" />
              <div className="relative z-10 chamfer bg-[#0b0f0c] px-5 py-4 text-center">
                <div className="w-10 h-10 mx-auto mb-2.5 bg-[#a6ff00] text-[#060708] inline-flex items-center justify-center chamfer shadow-[0_0_24px_rgba(166,255,0,0.4)]">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="font-display text-[13.5px] font-extrabold uppercase tracking-wide text-white">
                  NYRIX ENGINE
                </div>
                <div className="font-mono-tech text-[10.5px] text-[#a6ff00] mt-1">
                  AMD / Intel · Win 11 24H2
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-3">
          {LANES.map((lane) => {
            const Icon = lane.icon;
            const isSel = lane.id === activeId;
            return (
              <button
                key={lane.id}
                type="button"
                onMouseEnter={() => setActiveId(lane.id)}
                onClick={() => setActiveId(lane.id)}
                className={`w-full text-left p-3.5 border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                  isSel
                    ? 'bg-[#a6ff00]/10 border-[#a6ff00] shadow-[0_0_24px_rgba(166,255,0,0.12)]'
                    : 'bg-[#0b0e10]/95 border-white/12 hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-9 h-9 shrink-0 inline-flex items-center justify-center border transition-colors ${
                      isSel
                        ? 'bg-[#a6ff00] text-[#060708] border-[#a6ff00]'
                        : 'bg-white/[0.04] text-[#98a69e] border-white/15'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[12px] font-bold text-white truncate">
                      <span className="text-[#a6ff00] font-mono-tech mr-1.5">{lane.idx}</span>
                      {ru ? lane.titleRu : lane.titleEn}
                    </div>
                    <div className="font-mono-tech text-[10.5px] text-[#8d9a92] truncate mt-0.5">
                      {lane.tags}
                    </div>
                  </div>
                </div>
                <span
                  className={`shrink-0 font-mono-tech text-[9.5px] font-bold px-2 py-0.5 border ${
                    isSel
                      ? 'bg-[#a6ff00]/20 border-[#a6ff00] text-[#a6ff00]'
                      : 'bg-white/[0.03] border-white/15 text-[#7f8c84]'
                  }`}
                >
                  {lane.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4 flex-wrap font-mono-tech text-[11.5px]">
        <div className="text-[#d3ddd7]">
          <span className="text-[#a6ff00] font-bold mr-2">[{activeLane.idx} // {activeLane.badge}]</span>
          {ru ? activeLane.detailRu : activeLane.detailEn}
        </div>
        <span className="text-[#7c8881] shrink-0">SHA-256 Revert Snapshot</span>
      </div>
    </SpotlightCard>
  );
}
