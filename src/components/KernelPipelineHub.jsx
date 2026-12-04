import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, HardDrive, Layers, Network, ShieldCheck, Terminal } from 'lucide-react';
import { SpotlightCard } from './UiPrimitives';

const LANES = [
  {
    id: 'disk',
    idx: '01',
    icon: HardDrive,
    titleRu: 'Диски и материнская плата',
    titleEn: 'Drives & Motherboard',
    tags: 'NVMe Disk · SMBIOS · Motherboard',
    badge: 'SPOOFED',
    detailRu: 'Подмена серийных номеров NVMe/SATA, таблиц SMBIOS Type 1/2/3 и UUID материнской платы.',
    detailEn: 'Spoofs NVMe/SATA serials, SMBIOS Type 1/2/3 tables, and motherboard UUID.',
    path: 'M 468 128 C 536 128, 548 44, 634 44'
  },
  {
    id: 'net',
    idx: '02',
    icon: Network,
    titleRu: 'Сеть, GPU и процессор AMD',
    titleEn: 'Network, GPU & AMD CPU',
    tags: 'MAC Address · GPU PCI · AMD CPU',
    badge: 'MASKED',
    detailRu: 'Смена сетевого MAC, маскировка GPU PCI идентификаторов и Premium AMD Hypervisor CPU спуф в Elite.',
    detailEn: 'Rotates network MAC, masks GPU PCI IDs, and enables Premium AMD Hypervisor CPU spoof in Elite.',
    path: 'M 468 128 L 634 128'
  },
  {
    id: 'traces',
    idx: '03',
    icon: Layers,
    titleRu: 'Следы лаунчеров и ОС',
    titleEn: 'App Traces & OS Caches',
    tags: 'Steam · Discord · Браузеры · USBSTOR',
    badge: 'CLEANED',
    detailRu: 'Round 2 очистка Chrome/Edge/Opera Local State, Discord Anti-Link Storage, кешей Steam и реестра Enum\\USBSTOR.',
    detailEn: 'Round 2 cleanup of Chrome/Edge/Opera Local State, Discord Anti-Link Storage, Steam caches, and Enum\\USBSTOR.',
    path: 'M 468 128 C 536 128, 548 212, 634 212'
  }
];

/*
 * 21st.dev AnimatedBeam + CpuArchitecture Interactive Hub Component
 */
export function KernelPipelineHub({ lang }) {
  const ru = lang === 'ru';
  const [activeId, setActiveId] = useState('disk');
  const activeLane = LANES.find((l) => l.id === activeId) || LANES[0];

  return (
    <SpotlightCard innerClassName="p-6 sm:p-7">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
        <div>
          <div className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]" />
            {ru ? 'АРХИТЕКТУРА СБРОСА' : 'KERNEL RESET ARCHITECTURE'}
            <span className="text-[#7c8881] font-medium">// ANIMATED BEAM HUB</span>
          </div>
          <p className="font-mono-tech text-[11px] text-[#839089] mt-1">
            {ru
              ? 'Наведи или кликни на контур справа — увидишь какие идентификаторы очищает NYRIX'
              : 'Hover or click any contour on the right to inspect what NYRIX resets'}
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono-tech text-[11px]">
          <span className="px-2.5 py-1 bg-[#a6ff00]/12 border border-[#a6ff00]/45 text-[#a6ff00] font-bold">
            BOOTBYPASS · SMSS
          </span>
          <span className="px-2.5 py-1 bg-white/[0.03] border border-white/12 text-[#b8c4bd]">
            ~30 СЕК
          </span>
        </div>
      </div>

      {/* Desktop 3-Zone AnimatedBeam Stage */}
      <div className="relative grid grid-cols-1 lg:grid-cols-[240px_1fr_370px] gap-6 lg:gap-0 items-center min-h-[256px]">
        {/* Animated SVG Beam Fibers connecting Left -> Center CPU -> 3 Right Nodes (Desktop) */}
        <svg
          viewBox="0 0 960 256"
          fill="none"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="beamActive" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a6ff00" stopOpacity="0" />
              <stop offset="45%" stopColor="#a6ff00" stopOpacity="1" />
              <stop offset="70%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#a6ff00" stopOpacity="0" />
            </linearGradient>
            <filter id="beamGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left 2 input tracks -> Center CPU */}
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

          {/* Center CPU -> 3 Right Output Tracks */}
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

        {/* LEFT COLUMN: 2 Glass Input Nodes */}
        <div className="relative z-10 flex flex-col gap-4">
          <div className="p-4 bg-[#0b0e10]/95 border border-white/14 hover:border-[#a6ff00]/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 shrink-0 bg-[#a6ff00]/12 border border-[#a6ff00]/45 text-[#a6ff00] inline-flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[12.5px] font-bold uppercase text-white">Лаунчер NYRIX</div>
                <div className="font-mono-tech text-[10.5px] text-[#86938c] mt-0.5">Ключ · 5 профилей Vault</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#0b0e10]/95 border border-white/14 hover:border-[#a6ff00]/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 shrink-0 bg-white/[0.05] border border-white/18 text-[#d4ded8] inline-flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#a6ff00]" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-[12.5px] font-bold uppercase text-white">BIOS Pre-Check</div>
                <div className="font-mono-tech text-[10.5px] text-[#86938c] mt-0.5">Secure Boot ON · TPM 2.0</div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: 21st.dev Glowing CPU Core Node */}
        <div className="relative z-10 flex items-center justify-center py-4 lg:py-0">
          <div className="relative flex items-center justify-center">
            {/* Soft concentric pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.32, 0.12, 0.32] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-48 h-48 rounded-full border border-[#a6ff00]/30 pointer-events-none"
            />
            <div className="absolute w-36 h-36 rounded-full bg-[#a6ff00]/12 blur-2xl pointer-events-none" />

            {/* PCB pins top & bottom */}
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

            {/* Chamfered Kernel Processor Hub */}
            <div className="border-beam-wrap chamfer w-[212px]">
              <div className="border-beam-spinner" aria-hidden="true" />
              <div className="relative z-10 chamfer bg-[#0b0f0c] px-5 py-4 text-center">
                <div className="w-10 h-10 mx-auto mb-2.5 bg-[#a6ff00] text-[#060708] inline-flex items-center justify-center chamfer shadow-[0_0_24px_rgba(166,255,0,0.4)]">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="font-display text-[13.5px] font-extrabold uppercase tracking-wide text-white">
                  KERNEL RING-0
                </div>
                <div className="font-mono-tech text-[10.5px] text-[#a6ff00] mt-1">
                  AMD / Intel · Win 11 24H2
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 3 Interactive Output Contour Cards */}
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
                className={`w-full text-left p-3.5 border transition-all duration-200 flex items-center justify-between gap-3 ${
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

      {/* Live Selected Contour Detail Strip */}
      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4 flex-wrap font-mono-tech text-[11.5px]">
        <div className="text-[#d3ddd7]">
          <span className="text-[#a6ff00] font-bold mr-2">[{activeLane.idx} // {activeLane.badge}]</span>
          {ru ? activeLane.detailRu : activeLane.detailEn}
        </div>
        <span className="text-[#7c8881] shrink-0">SHA-256 Revert Backup</span>
      </div>
    </SpotlightCard>
  );
}
