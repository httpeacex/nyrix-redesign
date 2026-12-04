import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, MessageCircle, Plus } from 'lucide-react';
import { MotionTabs, SectionReveal, SpotlightCard } from './UiPrimitives';

const FAQ_ITEMS = [
  {
    id: 'tier',
    num: '01',
    cat: 'plans',
    catLabelRu: 'ТАРИФЫ',
    catLabelEn: 'PLANS',
    qRu: 'Какой тариф мне брать — Lite или Elite?',
    qEn: 'Which tier should I pick — Lite or Elite?',
    aRu: 'Для моддовых серверов Rust (Oxide / Carbon / uMod), CS2, GTA Online, мультиаккаунтинга и ресейла хватает Lite (1\u00A0100\u00A0₽). Для официальных Facepunch Rust, Apex Legends, Fortnite и Delta Force нужен Elite (2\u00A0800\u00A0₽) с ядерным драйвером.',
    aEn: 'Modded Rust (Oxide / Carbon / uMod), CS2, GTA Online, multi-account and resale are covered by Lite ($12). Official Facepunch Rust, Apex Legends, Fortnite and Delta Force require Elite ($30) with the kernel driver.'
  },
  {
    id: 'win24h2',
    num: '02',
    cat: 'system',
    catLabelRu: 'WIN 11 / BIOS',
    catLabelEn: 'WIN 11 / BIOS',
    qRu: 'Работает ли NYRIX на Windows\u00A011 24H2?',
    qEn: 'Does NYRIX work on Windows 11 24H2?',
    aRu: 'Lite работает на Windows\u00A011 24H2 полностью. Elite раскатывается на 24H2 через BootBypass (SMSS-phase loader). Перед запуском Elite нужно отключить Memory Integrity (HVCI) в «Изоляции ядра».',
    aEn: 'Lite runs natively on Windows 11 24H2. Elite deploys on 24H2 via BootBypass (SMSS-phase loader). Disable Memory Integrity (HVCI) in Core Isolation before launching Elite.'
  },
  {
    id: 'bios',
    num: '03',
    cat: 'system',
    catLabelRu: 'WIN 11 / BIOS',
    catLabelEn: 'WIN 11 / BIOS',
    qRu: 'Нужно ли выключать Secure Boot или TPM\u00A02.0?',
    qEn: 'Do I need to disable Secure Boot or TPM 2.0?',
    aRu: 'Нет. Secure Boot = ON и TPM\u00A02.0 = ON должны оставаться включёнными в BIOS — современные античиты проверяют их как точки доверия.',
    aEn: 'No. Keep Secure Boot = ON and TPM 2.0 = ON in BIOS because modern anti-cheats verify their trust status.'
  },
  {
    id: 'revert',
    num: '04',
    cat: 'safety',
    catLabelRu: 'БЕЗОПАСНОСТЬ',
    catLabelEn: 'SAFETY',
    qRu: 'Есть ли откат, если нужно вернуть исходный HWID?',
    qEn: 'Can I roll back to my original HWID?',
    aRu: 'Да, в лаунчере встроен Откат (Revert). Перед первым спуфом утилита сохраняет зашифрованный бэкап оригинальных серийников с проверкой SHA-256.',
    aEn: 'Yes, the launcher includes 1-click Revert. Before the first spoof, it saves an encrypted SHA-256 verified backup of your original serials.'
  },
  {
    id: 'trial',
    num: '05',
    cat: 'plans',
    catLabelRu: 'ТАРИФЫ',
    catLabelEn: 'PLANS',
    qRu: 'Как работает бесплатный Trial на 24\u00A0часа?',
    qEn: 'How does the free 24-hour Trial work?',
    aRu: 'Активируется прямо в окне триала вверху страницы или в кабинете — один раз на ПК, без банковской карты, с полным функционалом Lite.',
    aEn: 'Activate it from the Trial window at the top of the page or inside the account portal — once per PC, no card required, full Lite features.'
  },
  {
    id: 'reinstall',
    num: '06',
    cat: 'safety',
    catLabelRu: 'БЕЗОПАСНОСТЬ',
    catLabelEn: 'SAFETY',
    qRu: 'Нужно ли переустанавливать Windows или игры?',
    qEn: 'Do I need to reinstall Windows or my games?',
    aRu: 'Нет. Закрой игры, античиты, Steam, Discord, браузеры и вытащи USB-флешки — лаунчер почистит следы и обновит HWID за ~30\u00A0секунд.',
    aEn: 'No. Close games, anti-cheats, Steam, Discord, browsers and unplug USB drives — the launcher cleans traces and resets HWID in ~30 seconds.'
  }
];

/*
 * ui.shadcn.com Accordion + 21st.dev category tabs + motion.dev spring height animation
 * Keeps the first 2 high-intent questions open by default so key facts stay scannable immediately.
 */
export function FaqAccordion({ lang }) {
  const ru = lang === 'ru';
  const [cat, setCat] = useState('all');
  const [openIds, setOpenIds] = useState(['tier', 'win24h2']);

  const filtered = cat === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.cat === cat);

  const toggle = (id) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section id="faq" className="py-24 border-t border-white/10">
      <div className="wrap">
        <SectionReveal>
          <div className="flex items-end justify-between gap-6 flex-wrap mb-8">
            <div>
              <div className="font-mono-tech text-[12px] font-bold uppercase tracking-[0.12em] text-[#a6ff00] mb-2">
                {ru ? '05 // ОТВЕТЫ НА ВОПРОСЫ' : '05 // KNOWLEDGE BASE'}
              </div>
              <h2 className="font-display text-[clamp(26px,3vw,40px)] leading-[1.1] font-extrabold uppercase tracking-tight">
                {ru ? 'ЧАСТЫЕ ВОПРОСЫ' : 'FREQUENT QUESTIONS'}
              </h2>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <MotionTabs
                compact
                layoutId="faq-category-pill"
                value={cat}
                onChange={setCat}
                items={[
                  { value: 'all', label: ru ? 'Все (6)' : 'All (6)' },
                  { value: 'plans', label: ru ? 'Тарифы' : 'Plans' },
                  { value: 'system', label: 'Win 11 / BIOS' },
                  { value: 'safety', label: ru ? 'Откат' : 'Safety' }
                ]}
              />
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.04}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start mb-6">
            {filtered.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`border transition-colors bg-[#0a0d0f]/90 ${
                    isOpen
                      ? 'border-[#a6ff00]/45 border-t-2 border-t-[#a6ff00]'
                      : 'border-white/10 border-t-2 border-t-white/20 hover:border-t-[#a6ff00]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono-tech text-[10.5px] font-bold tracking-wider mb-1.5">
                        <span className="text-[#a6ff00]">{item.num}</span>
                        <span className="text-[#5e6b64]">//</span>
                        <span className="text-[#8e9b93]">{ru ? item.catLabelRu : item.catLabelEn}</span>
                      </div>
                      <h3 className="font-display text-[15px] font-bold leading-snug text-white">
                        {ru ? item.qRu : item.qEn}
                      </h3>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className={`w-7 h-7 shrink-0 inline-flex items-center justify-center border mt-0.5 transition-colors ${
                        isOpen
                          ? 'bg-[#a6ff00] border-[#a6ff00] text-[#060708]'
                          : 'border-white/15 text-[#a6ff00]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0 text-[15px] text-[#c2cec7] leading-relaxed border-t border-white/8">
                          <div className="pt-3.5">{ru ? item.aRu : item.aEn}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </SectionReveal>

        {/* Inline help strip linking full pre-launch guide + Telegram support */}
        <SectionReveal delay={0.07}>
          <SpotlightCard innerClassName="px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="font-mono-tech text-[12px] text-[#cfd8d2]">
              <span className="text-[#a6ff00] font-bold mr-2">DOCS //</span>
              {ru
                ? 'Подробная пошаговая настройка BIOS, HVCI и чистки следов — в полном гайде или поддержке.'
                : 'Step-by-step BIOS, HVCI and trace cleanup instructions live in the full guide or Telegram support.'}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="https://nyrix.ru/guide.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] font-bold uppercase text-white hover:text-[#a6ff00] border border-white/15 hover:border-[#a6ff00]/50 px-3.5 py-2 bg-[#0a0d0f] transition-colors"
              >
                <span>{ru ? 'Полный гайд' : 'Full Guide'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#a6ff00]" />
              </a>
              <a
                href="https://t.me/nyrix_support_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] font-bold uppercase text-[#060708] bg-[#a6ff00] hover:brightness-105 px-3.5 py-2 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>@nyrix_support_bot</span>
              </a>
            </div>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
}
