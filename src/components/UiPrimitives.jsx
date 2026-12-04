import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/* 21st.dev SpotlightCard with chamfered HUD geometry and cursor radial glow */
export function SpotlightCard({ children, className = '', innerClassName = '', featured = false, beam = false }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  if (beam) {
    return (
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className={`border-beam-wrap chamfer-lg ${className}`}
      >
        <div className="border-beam-spinner" aria-hidden="true" />
        <div
          className={`spotlight-inner chamfer-lg relative z-10 ${featured ? 'bg-[#121812]' : ''} ${innerClassName}`}
          style={featured ? {
            background: 'radial-gradient(circle 220px at 88% 8%, rgba(166,255,0,0.22) 0%, transparent 72%), linear-gradient(180deg, #131a14 0%, #0b0e0c 100%)'
          } : undefined}
        >
          {children}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className={`spotlight-shell chamfer-lg ${className}`}
    >
      <div className={`spotlight-inner chamfer-lg ${innerClassName}`}>
        {children}
      </div>
    </motion.div>
  );
}

/* motionsites.ai + motion.dev scroll-triggered kinetic lift (never hides sections at opacity 0 during fast scroll or anchor jumps) */
export function SectionReveal({ children, className = '', delay = 0, y = 14 }) {
  return (
    <motion.div
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* 21st.dev / motion.dev animated rolling price readout (single text node for clean copy-paste & accessibility) */
export function AnimatedPrice({ value, currency }) {
  return (
    <span className="inline-flex items-baseline overflow-hidden align-bottom tabular-nums">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 14, opacity: 0, filter: 'blur(3px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -14, opacity: 0, filter: 'blur(3px)' }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <em className="not-italic text-[#a6ff00] ml-1.5">{currency}</em>
    </span>
  );
}

/* motion.dev spring-animated Tabs with layoutId pill and optional badge */
export function MotionTabs({ items, value, onChange, layoutId, className = '', compact = false }) {
  return (
    <div
      role="tablist"
      className={`inline-flex items-center border border-white/15 bg-[#0b0e10] p-1 gap-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={`relative z-10 inline-flex items-center gap-1.5 font-mono-tech font-bold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
              compact ? 'min-h-[34px] px-3 text-[11px]' : 'min-h-[40px] px-4 text-[12px]'
            } ${active ? 'text-[#060708]' : 'text-[#939e97] hover:text-white'}`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                className="absolute inset-0 -z-10 bg-[#a6ff00]"
              />
            )}
            <span>{item.label}</span>
            {item.badge && (
              <span
                className={`px-1.5 py-0.5 text-[9.5px] font-extrabold leading-none ${
                  active ? 'bg-[#060708]/18 text-[#060708]' : 'bg-[#a6ff00]/16 text-[#a6ff00]'
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* 21st.dev / recent.design continuous architectural gaming telemetry marquee strip */
const MARQUEE_ITEMS = [
  { tag: 'RUST', meta: '1% LOW BOOST · DX12', accent: true },
  { tag: 'WINDOWS 11 24H2', meta: 'HIGH-RES TIMER · 0.5MS', accent: false },
  { tag: 'CS2 / VALORANT', meta: 'LOW INPUT LATENCY', accent: true },
  { tag: 'APEX LEGENDS', meta: 'GPU MSI MODE · QOS', accent: false },
  { tag: 'FORTNITE', meta: 'SHADER CACHE CLEAN', accent: true },
  { tag: 'DELTA FORCE', meta: 'FRAME PACING TUNED', accent: false },
  { tag: 'PRESET VAULT', meta: '5 PROFILES · HOT SWAP', accent: true },
  { tag: 'AMD + INTEL', meta: 'X3D & P-CORE AFFINITY', accent: false },
  { tag: '1-CLICK REVERT', meta: 'SHA-256 SNAPSHOT', accent: true }
];

export function CompatibilityMarquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="marquee-shell relative z-10 border-y border-white/10 bg-[#080a0c]/88 backdrop-blur-sm overflow-hidden py-3.5"
      aria-label="Поддерживаемые игры и системные контуры"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10"
        style={{ background: 'linear-gradient(to right, #060708 15%, transparent 100%)' }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10"
        style={{ background: 'linear-gradient(to left, #060708 15%, transparent 100%)' }}
      />
      <div className="marquee-track items-center gap-4">
        {row.map((item, idx) => (
          <div
            key={`${item.tag}-${idx}`}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-white/10 bg-[#0d1114]/90 font-mono-tech text-[11px] whitespace-nowrap"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                item.accent ? 'bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]' : 'bg-[#6f7e75]'
              }`}
            />
            <span className="font-bold text-white tracking-wider">{item.tag}</span>
            <span className="text-[#7c8a82]">// {item.meta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Tactile motion.dev Chamfered CTA Button */
export function ChamferButton({ children, variant = 'primary', href, onClick, className = '', wrapClassName = '', full = false }) {
  const isPrimary = variant === 'primary';
  const baseCls = `inline-flex items-center justify-center gap-2 min-h-[46px] px-6 font-display text-[12px] font-bold uppercase tracking-wider whitespace-nowrap chamfer cursor-pointer select-none ${
    full ? 'w-full' : ''
  }`;
  const outerCls = `${full ? 'block w-full' : 'inline-block'} ${wrapClassName}`.trim();

  if (isPrimary) {
    const inner = (
      <motion.span
        whileHover={{ y: -2, filter: 'brightness(1.07)' }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 460, damping: 30 }}
        className={`${baseCls} cta-shimmer bg-[#a6ff00] text-[#060708] shadow-[0_0_28px_rgba(166,255,0,0.3)] ${className}`}
      >
        {children}
      </motion.span>
    );
    return href
      ? <a href={href} className={outerCls}>{inner}</a>
      : <button type="button" onClick={onClick} className={outerCls}>{inner}</button>;
  }

  const secondary = (
    <motion.span
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 460, damping: 30 }}
      className={`inline-flex p-[1px] chamfer bg-[#a6ff00]/45 hover:bg-[#a6ff00] transition-colors ${full ? 'w-full' : ''} ${className}`}
    >
      <span className={`${baseCls} w-full bg-[#0d1013] text-[#f5f8f6] hover:bg-[#13181c]`}>
        {children}
      </span>
    </motion.span>
  );

  return href
    ? <a href={href} className={outerCls}>{secondary}</a>
    : <button type="button" onClick={onClick} className={outerCls}>{secondary}</button>;
}
