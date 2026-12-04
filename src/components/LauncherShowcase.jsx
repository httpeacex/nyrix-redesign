import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, RotateCcw, ShieldCheck, Terminal, X } from 'lucide-react';
import { ChamferButton, MotionTabs, SpotlightCard } from './UiPrimitives';

const SCREENS = [
  {
    id: 'main',
    num: '01',
    tabRu: '01 // Главный экран',
    tabEn: '01 // Main Screen',
    titleRu: 'Оптимизация 6 системных слоёв и live-лог в одном окне',
    titleEn: 'Full 6-layer system tuning with live execution log',
    src: './media/launcher-screen-1-main.png'
  },
  {
    id: 'vault',
    num: '02',
    tabRu: '02 // Профили (5)',
    tabEn: '02 // Presets (5)',
    titleRu: 'До 5 сохранённых игровых профилей с переключением Hot Swap',
    titleEn: 'Up to 5 saved game presets with 1-click Hot Swap',
    src: './media/launcher-screen-2-vault.png'
  },
  {
    id: 'clean',
    num: '03',
    tabRu: '03 // Кеш и Revert',
    tabEn: '03 // Cache & Revert',
    titleRu: 'Очистка кеша DirectX 12 / Steam и снимок отката к заводским настройкам',
    titleEn: 'DX12 / Steam shader cache cleaner and SHA-256 stock Revert snapshot',
    src: './media/launcher-screen-3-clean.png'
  }
];

const INITIAL_PRESETS = [
  { name: '#01 · Rust', timer: '0.50 ms (Locked)', cpu: '3D V-Cache Affinity', gpu: 'MSI High Priority', net: 'NoDelay · QoS On' },
  { name: '#02 · CS2', timer: '0.50 ms (Locked)', cpu: 'All Cores Unparked', gpu: 'Reflex + Low-Lag', net: 'UDP 8000Hz Input' },
  { name: '#03 · Apex', timer: '0.50 ms (Locked)', cpu: 'P-Core Priority', gpu: 'MSI High Priority', net: 'Packet Pacing On' },
  { name: '#04 · Stream', timer: '1.00 ms (Stable)', cpu: 'Split Game / OBS', gpu: 'NVENC P6 Reserve', net: 'Upload QoS Guard' },
  { name: '#05 · Quiet', timer: '1.00 ms (Eco)', cpu: 'Balanced Boost', gpu: 'Standard MSI', net: 'Low-Jitter DNS' }
];

const STOCK = {
  timer: '15.6 ms (Windows Default)',
  cpu: 'Auto Core Parking (40%)',
  gpu: 'Legacy Shared IRQ',
  net: 'Nagle Default Stack'
};

const TUNED_POOL = {
  timer: ['0.50 ms (Locked)', '0.49 ms (HPET Off)', '0.50 ms (Low-Jitter)'],
  cpu: ['All Cores Active (0%)', '3D V-Cache Priority', 'P-Core Game Affinity'],
  gpu: ['MSI High Priority', 'DirectX12 Low-Latency', 'Hardware Queue Ready'],
  net: ['NoDelay · QoS DSCP', 'Low-Ping NIC Buffer', 'TCP/UDP Fast Path']
};

export function LauncherShowcase({ lang }) {
  const [mode, setMode] = useState('screens');
  const [screenIdx, setScreenIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const [presets, setPresets] = useState(INITIAL_PRESETS);
  const [activeProf, setActiveProf] = useState(0);
  const [reverted, setReverted] = useState(false);
  const [tuningKey, setTuningKey] = useState(null);

  const curScreen = SCREENS[screenIdx];
  const stepScreen = (delta) => setScreenIdx((i) => (i + delta + SCREENS.length) % SCREENS.length);

  const runLiveOptimize = () => {
    if (tuningKey) return;
    setReverted(false);
    const keys = ['timer', 'cpu', 'gpu', 'net'];
    const fresh = {
      timer: TUNED_POOL.timer[Math.floor(Math.random() * TUNED_POOL.timer.length)],
      cpu: TUNED_POOL.cpu[Math.floor(Math.random() * TUNED_POOL.cpu.length)],
      gpu: TUNED_POOL.gpu[Math.floor(Math.random() * TUNED_POOL.gpu.length)],
      net: TUNED_POOL.net[Math.floor(Math.random() * TUNED_POOL.net.length)]
    };
    keys.forEach((k, idx) => {
      setTimeout(() => {
        setTuningKey(k);
        setTimeout(() => {
          setPresets((prev) => prev.map((p, pi) => (pi === activeProf ? { ...p, [k]: fresh[k] } : p)));
          if (idx === keys.length - 1) setTuningKey(null);
        }, 170);
      }, idx * 190);
    });
  };

  const cur = reverted ? STOCK : presets[activeProf];

  return (
    <>
      <SpotlightCard beam className="w-full" innerClassName="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#a6ff00]/15 border border-[#a6ff00]/50 text-[#a6ff00]">
              <Terminal className="w-4 h-4" />
            </span>
            <div>
              <div className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white">
                NYRIX ENGINE <span className="text-[#a6ff00]">// v3.9.22-PRO</span>
              </div>
              <div className="font-mono-tech text-[11px] text-[#839089]">
                {lang === 'ru'
                  ? 'Интерфейс десктопного лаунчера Windows 10/11'
                  : 'Native Windows 10/11 Desktop Optimizer UI'}
              </div>
            </div>
          </div>

          <MotionTabs
            compact
            layoutId="launcher-view-mode"
            value={mode}
            onChange={setMode}
            items={[
              { value: 'screens', label: lang === 'ru' ? 'Скриншоты лаунчера' : 'Launcher Screens' },
              { value: 'sandbox', label: lang === 'ru' ? 'Интерактивный тест' : 'Live Sandbox' }
            ]}
          />
        </div>

        <AnimatePresence mode="wait">
          {mode === 'screens' ? (
            <motion.div
              key="screens"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
                <MotionTabs
                  compact
                  layoutId="launcher-screen-tab"
                  value={curScreen.id}
                  onChange={(id) => setScreenIdx(SCREENS.findIndex((s) => s.id === id))}
                  items={SCREENS.map((s) => ({
                    value: s.id,
                    label: lang === 'ru' ? s.tabRu : s.tabEn
                  }))}
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepScreen(-1)}
                    aria-label="Предыдущий скриншот"
                    className="w-9 h-9 border border-white/15 bg-[#0b0e10] hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepScreen(1)}
                    aria-label="Следующий скриншот"
                    className="w-9 h-9 border border-white/15 bg-[#0b0e10] hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label="Увеличить скриншот лаунчера"
                    className="h-9 px-3 border border-[#a6ff00]/40 bg-[#a6ff00]/10 text-[#a6ff00] hover:bg-[#a6ff00] hover:text-[#060708] font-mono-tech text-[11px] font-bold uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    {lang === 'ru' ? 'На весь экран' : 'Zoom'}
                  </button>
                </div>
              </div>

              <div className="relative border border-white/12 bg-[#050607] overflow-hidden group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={curScreen.id}
                    src={curScreen.src}
                    alt={lang === 'ru' ? curScreen.titleRu : curScreen.titleEn}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.24 }}
                    onClick={() => setZoomed(true)}
                    className="w-full h-auto block cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 flex-wrap font-mono-tech text-[11.5px] text-[#95a19a]">
                <span className="text-[#e1eae4]">
                  <strong className="text-[#a6ff00] mr-2">{curScreen.num} / 03</strong>
                  {lang === 'ru' ? curScreen.titleRu : curScreen.titleEn}
                </span>
                <span className="text-[11px] text-[#78847d]">
                  Win 10 / 11 24H2 · x64 · Game Mode ON · HAGS ON
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex flex-wrap gap-1.5 mb-4" role="tablist" aria-label="Игровые профили NYRIX">
                {presets.map((p, i) => {
                  const sel = !reverted && i === activeProf;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      role="tab"
                      aria-selected={sel}
                      onClick={() => { setActiveProf(i); setReverted(false); }}
                      className={`min-h-[34px] px-3 font-mono-tech text-[11.5px] font-bold border transition-colors cursor-pointer ${
                        sel
                          ? 'bg-[#a6ff00]/15 border-[#a6ff00] text-white'
                          : 'bg-white/[0.02] border-white/10 text-[#8c9891] hover:text-white'
                      }`}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-2.5 mb-5">
                {[
                  ['timer', 'Timer Res'],
                  ['cpu', 'CPU Scheduler'],
                  ['gpu', 'GPU Pipeline'],
                  ['net', 'Network QoS']
                ].map(([k, label]) => {
                  const busy = tuningKey === k;
                  return (
                    <div
                      key={k}
                      className={`grid grid-cols-[124px_1fr_84px] items-center gap-3 px-3.5 py-3 border font-mono-tech transition-colors ${
                        busy
                          ? 'border-[#a6ff00] bg-[#a6ff00]/15'
                          : 'border-white/10 bg-white/[0.025]'
                      }`}
                    >
                      <span className="text-[12px] font-semibold text-[#dfe7e2]">{label}</span>
                      <span className="text-[12px] text-[#95a19a] truncate">{cur[k]}</span>
                      <span
                        className={`justify-self-end px-2.5 py-1 text-[10.5px] font-bold tracking-wider border ${
                          reverted
                            ? 'bg-white/5 border-white/20 text-[#95a19a]'
                            : 'bg-[#a6ff00]/15 border-[#a6ff00]/50 text-[#a6ff00]'
                        }`}
                      >
                        {busy ? 'SYNC...' : reverted ? 'STOCK' : 'TUNED'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <ChamferButton onClick={runLiveOptimize}>
                  <ShieldCheck className="w-4 h-4" />
                  {tuningKey
                    ? (lang === 'ru' ? 'Применяем профиль...' : 'Optimizing...')
                    : (lang === 'ru' ? 'Применить профиль' : 'Apply Preset')}
                </ChamferButton>
                <ChamferButton variant="secondary" onClick={() => setReverted(true)}>
                  <RotateCcw className="w-4 h-4" />
                  {lang === 'ru' ? 'Откат (Revert)' : 'Restore Stock'}
                </ChamferButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[1120px] w-full border border-[#a6ff00]/50 bg-[#07090a] p-2"
            >
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Закрыть просмотр"
                className="absolute -top-12 right-0 w-10 h-10 border border-white/20 bg-[#0b0e10] text-white hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img src={curScreen.src} alt={curScreen.titleRu} className="w-full h-auto block" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
