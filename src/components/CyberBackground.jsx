import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

/*
 * Clean Spatial Cyber Background (zero dot-matrix ripple, zero fractal noise grain):
 * 1. Smooth anodized dark charcoal studio gradient with wide radial ambient lighting
 * 2. Soft volumetric studio light wash (top-right / top-center)
 * 3. Wide architectural hairline grid (128px — low-frequency, zero moiré)
 * 4. Gentle pointer-illuminated architectural grid highlight
 * 5. 4 subtle GPU-composited vertical light beams on outer grid rails
 */
export function CyberBackground() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--cx', `${x}px`);
        el.style.setProperty('--cy', `${y}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const beams = [
    { left: '8%', delay: 0, dur: 8.5, h: 180 },
    { left: '42%', delay: 2.6, dur: 9.8, h: 220 },
    { left: '70%', delay: 4.4, dur: 8.8, h: 200 },
    { left: '92%', delay: 1.5, dur: 10.4, h: 240 }
  ];

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Base deep anodized charcoal surface with silky radial studio illumination */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 50% at 52% -10%, rgba(166, 255, 0, 0.065) 0%, transparent 62%), radial-gradient(ellipse 60% 45% at 88% 82%, rgba(166, 255, 0, 0.035) 0%, transparent 68%), #050607'
        }}
      />

      {/* Wide architectural hairline grid (128px — clean, spacious, zero moiré/ripple) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.024) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.024) 1px, transparent 1px)',
          backgroundSize: '128px 128px'
        }}
      />

      {/* Soft cursor-illuminated architectural line highlight (zero sparkling dots) */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          '--cx': '68%',
          '--cy': '32%',
          backgroundImage:
            'linear-gradient(to right, rgba(166,255,0,0.095) 1px, transparent 1px), linear-gradient(to bottom, rgba(166,255,0,0.095) 1px, transparent 1px)',
          backgroundSize: '128px 128px',
          WebkitMaskImage:
            'radial-gradient(380px circle at var(--cx) var(--cy), rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 52%, transparent 80%)',
          maskImage:
            'radial-gradient(380px circle at var(--cx) var(--cy), rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 52%, transparent 80%)'
        }}
      />

      {/* Subtle GPU-composited vertical laser beams along architectural rails */}
      {beams.map((b, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.035] to-transparent"
          style={{ left: b.left }}
        >
          <motion.div
            initial={{ y: -b.h, opacity: 0 }}
            animate={{ y: ['0vh', '115vh'], opacity: [0, 0.7, 0.7, 0] }}
            transition={{
              duration: b.dur,
              delay: b.delay,
              repeat: Infinity,
              ease: 'linear'
            }}
            style={{ height: `${b.h}px` }}
            className="w-[1px] bg-gradient-to-b from-transparent via-[#a6ff00]/80 to-transparent"
          />
        </div>
      ))}

      {/* Clean outer edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 50% 45%, transparent 58%, rgba(3, 4, 5, 0.68) 100%)'
        }}
      />
    </div>
  );
}
