import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, RotateCcw, ShieldCheck, Terminal, X } from 'lucide-react';
import { ChamferButton, MotionTabs, SpotlightCard } from './UiPrimitives';

/*
 * CLIENT ASSET SLOTS:
 * Replace public/media/launcher-screen-1-main.png, launcher-screen-2-vault.png, launcher-screen-3-clean.png
 * with real .exe screenshots of NYRIX Spoofer anytime — layout adapts automatically.
 */
const SCREENS = [
  {
    id: 'main',
    num: '01',
    tabRu: '01 // Главный экран',
    tabEn: '01 // Main Screen',
    titleRu: 'Полный сброс 6 слоёв железа и live-лог в одном окне',
    titleEn: 'Full 6-layer hardware reset with live execution log',
    src: './media/launcher-screen-1-main.png'
  },
  {
    id: 'vault',
    num: '02',
    tabRu: '02 // HWID Vault (5)',
    tabEn: '02 // HWID Vault (5)',
    titleRu: 'До 5 сохранённых профилей HWID с переключением Hot Swap',
    titleEn: 'Up to 5 saved HWID profiles with 1-click Hot Swap',
    src: './media/launcher-screen-2-vault.png'
  },
  {
    id: 'clean',
    num: '03',
    tabRu: '03 // Очистка и Revert',
    tabEn: '03 // Cleaner & Revert',
    titleRu: 'Round 2 очистка следов Steam / Discord / браузеров и снимок отката',
    titleEn: 'Round 2 trace cleaner and SHA-256 original HWID Revert backup',
    src: './media/launcher-screen-3-clean.png'
  }
];

const INITIAL_VAULT = [
  { name: '#01 · Rust', nvme: '0x4F8A...92C1', smbios: '8E21-4B09-A1F3', mac: '00:1A:7D:DA:71:13', cpu: '0x00A20F10 (SPOOF)' },
  { name: '#02 · CS2', nvme: '0x9C12...7E04', smbios: '3A9F-C812-77B0', mac: '02:8F:44:9B:2E:61', cpu: '0x00B40F40 (SPOOF)' },
  { name: '#03 · Apex', nvme: '0x7B55...19D8', smbios: 'F104-92AA-4E19', mac: '00:E0:4C:68:1A:9F', cpu: '0x00A60F12 (SPOOF)' },
  { name: '#04 · Resale', nvme: '0x2D31...88A6', smbios: '6C77-1B54-D902', mac: '52:54:00:A9:3C:18', cpu: '0x00870F10 (SPOOF)' },
  { name: '#05 · VPN', nvme: '0xE804...53F2', smbios: '9B13-E045-2C88', mac: '0A:00:27:4F:91:C2', cpu: '0x00A20F10 (SPOOF)' }
];

const ORIG = {
  nvme: 'S4E8NX0R110482A',
  smbios: '4C4C4544-0058-5910',
  mac: 'D8:5E:D3:11:4A:90',
  cpu: 'AuthenticAMD_0x00A20F12'
};

function rHex(n) {
  const c = '0123456789ABCDEF';
  return Array.from({ length: n }, () => c[Math.floor(Math.random() * 16)]).join('');
}

export function LauncherShowcase({ lang }) {
  const [mode, setMode] = useState('screens');
  const [screenIdx, setScreenIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  // Interactive sandbox state
  const [vault, setVault] = useState(INITIAL_VAULT);
  const [activeProf, setActiveProf] = useState(0);
  const [reverted, setReverted] = useState(false);
  const [spoofingKey, setSpoofingKey] = useState(null);

  const curScreen = SCREENS[screenIdx];
  const stepScreen = (delta) => setScreenIdx((i) => (i + delta + SCREENS.length) % SCREENS.length);

  const runLiveSpoof = () => {
    if (spoofingKey) return;
    setReverted(false);
    const keys = ['nvme', 'smbios', 'mac', 'cpu'];
    const fresh = {
      nvme: `0x${rHex(4)}...${rHex(4)}`,
      smbios: `${rHex(4)}-${rHex(4)}-${rHex(4)}`,
      mac: `00:${rHex(2)}:${rHex(2)}:${rHex(2)}:${rHex(2)}:${rHex(2)}`,
      cpu: `0x00${rHex(4)}10 (SPOOF)`
    };
    keys.forEach((k, idx) => {
      setTimeout(() => {
        setSpoofingKey(k);
        setTimeout(() => {
          setVault((prev) => prev.map((p, pi) => (pi === activeProf ? { ...p, [k]: fresh[k] } : p)));
          if (idx === keys.length - 1) setSpoofingKey(null);
        }, 170);
      }, idx * 190);
    });
  };

  const hw = reverted ? ORIG : vault[activeProf];

  return (
    <>
      <SpotlightCard beam className="w-full" innerClassName="p-5 sm:p-6">
        {/* Top bar: switch between Real Launcher Screenshots & Interactive Live HUD */}
        <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#a6ff00]/15 border border-[#a6ff00]/50 text-[#a6ff00]">
              <Terminal className="w-4 h-4" />
            </span>
            <div>
              <div className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white">
                NYRIX SPOOFER <span className="text-[#a6ff00]">// v3.9.22-SEED</span>
              </div>
              <div className="font-mono-tech text-[11px] text-[#839089]">
                {lang === 'ru'
                  ? 'Интерфейс десктопного лаунчера Windows 10/11'
                  : 'Native Windows 10/11 Desktop Launcher UI'}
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
              {/* Screen switcher tabs */}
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
                    className="w-9 h-9 border border-white/15 bg-[#0b0e10] hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepScreen(1)}
                    aria-label="Следующий скриншот"
                    className="w-9 h-9 border border-white/15 bg-[#0b0e10] hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label="Увеличить скриншот лаунчера"
                    className="h-9 px-3 border border-[#a6ff00]/40 bg-[#a6ff00]/10 text-[#a6ff00] hover:bg-[#a6ff00] hover:text-[#060708] font-mono-tech text-[11px] font-bold uppercase inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    {lang === 'ru' ? 'На весь экран' : 'Zoom'}
                  </button>
                </div>
              </div>

              {/* Crisp 16:10 Monitor Showcase */}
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
                  Win 10 / 11 24H2 · x64 · Secure Boot ON · TPM 2.0 ON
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
              <div className="flex flex-wrap gap-1.5 mb-4" role="tablist" aria-label="Профили HWID Vault">
                {vault.map((p, i) => {
                  const sel = !reverted && i === activeProf;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      role="tab"
                      aria-selected={sel}
                      onClick={() => { setActiveProf(i); setReverted(false); }}
                      className={`min-h-[34px] px-3 font-mono-tech text-[11.5px] font-bold border transition-colors ${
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
                  ['nvme', 'NVMe Disk'],
                  ['smbios', 'SMBIOS UUID'],
                  ['mac', 'MAC Address'],
                  ['cpu', 'AMD / Intel CPU']
                ].map(([k, label]) => {
                  const busy = spoofingKey === k;
                  return (
                    <div
                      key={k}
                      className={`grid grid-cols-[118px_1fr_84px] items-center gap-3 px-3.5 py-3 border font-mono-tech transition-colors ${
                        busy
                          ? 'border-[#a6ff00] bg-[#a6ff00]/15'
                          : 'border-white/10 bg-white/[0.025]'
                      }`}
                    >
                      <span className="text-[12px] font-semibold text-[#dfe7e2]">{label}</span>
                      <span className="text-[12px] text-[#95a19a] truncate">{hw[k]}</span>
                      <span
                        className={`justify-self-end px-2.5 py-1 text-[10.5px] font-bold tracking-wider border ${
                          reverted
                            ? 'bg-white/5 border-white/20 text-[#95a19a]'
                            : 'bg-[#a6ff00]/15 border-[#a6ff00]/50 text-[#a6ff00]'
                        }`}
                      >
                        {busy ? 'SYNC...' : reverted ? 'ORIGINAL' : 'CLEAN'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <ChamferButton onClick={runLiveSpoof}>
                  <ShieldCheck className="w-4 h-4" />
                  {spoofingKey
                    ? (lang === 'ru' ? 'Сброс слоёв...' : 'Spoofing...')
                    : (lang === 'ru' ? 'Запустить спуф' : 'Run Full Spoof')}
                </ChamferButton>
                <ChamferButton variant="secondary" onClick={() => setReverted(true)}>
                  <RotateCcw className="w-4 h-4" />
                  {lang === 'ru' ? 'Откат (Revert)' : 'Revert HWID'}
                </ChamferButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>

      {/* Lightbox Zoom for Launcher Screenshot */}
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
                className="absolute -top-12 right-0 w-10 h-10 border border-white/20 bg-[#0b0e10] text-white hover:border-[#a6ff00] hover:text-[#a6ff00] inline-flex items-center justify-center"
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
