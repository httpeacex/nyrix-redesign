import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, MessageCircle, Plus } from 'lucide-react';
import { MotionTabs, SectionReveal, SpotlightCard } from './UiPrimitives';

const FAQ_ITEMS = [
  {
    id: 'tier',
    num: '01',
    cat: 'plans',
    catLabelRu: 'ТАРИФЫ',
    catLabelEn: 'PLANS',
    qRu: 'Какой тариф выбрать — Lite или Pro?',
    qEn: 'Which plan should I pick — Lite or Pro?',
    aRu: 'Для базовой очистки Windows 11, отключения фоновых служб и пресетов под CS2 и Valorant хватает Lite (1\u00A0100\u00A0₽). Для Rust, Apex, Fortnite, Tarkov, тонкой настройки CPU Ryzen X3D / Intel и сетевого QoS лучше подходит Pro (2\u00A0800\u00A0₽).',
    aEn: 'Lite ($12) covers core Windows 11 cleanup, power plans and presets for CS2 & Valorant. Pro ($30) adds 0.50 ms timer lock, GPU MSI Mode, Ryzen X3D / Intel affinity and QoS network tuning.'
  },
  {
    id: 'win24h2',
    num: '02',
    cat: 'system',
    catLabelRu: 'WIN 11 / BIOS',
    catLabelEn: 'WIN 11 / BIOS',
    qRu: 'Работает ли NYRIX на Windows\u00A011 24H2?',
    qEn: 'Does NYRIX work on Windows 11 24H2?',
    aRu: 'Да, обе версии полностью совместимы с Windows\u00A010 и Windows\u00A011 24H2. Перед запуском рекомендуется включить XMP/EXPO для памяти в BIOS и оставить Game Mode активным.',
    aEn: 'Yes, both Lite and Pro fully support Windows 10 and Windows 11 24H2. Enabling RAM XMP/EXPO in BIOS and Windows Game Mode is recommended.'
  },
  {
    id: 'files',
    num: '03',
    cat: 'system',
    catLabelRu: 'WIN 11 / BIOS',
    catLabelEn: 'WIN 11 / BIOS',
    qRu: 'Меняет ли утилита файлы самих игр?',
    qEn: 'Does the utility modify game files?',
    aRu: 'Нет. NYRIX работает исключительно со штатными системными параметрами Windows (план питания, таймер, приоритеты IRQ, сетевые буферы и очистка временных кешей) и не вмешивается в исполняемые файлы игр.',
    aEn: 'No. NYRIX only adjusts native Windows configuration parameters (power plan, timer resolution, IRQ priority, network buffers and temp shader caches) without touching game binaries.'
  },
  {
    id: 'revert',
    num: '04',
    cat: 'safety',
    catLabelRu: 'ОТКАТ',
    catLabelEn: 'SAFETY',
    qRu: 'Есть ли откат, если нужно вернуть стоковые настройки?',
    qEn: 'Can I roll back to stock Windows settings?',
    aRu: 'Да, в лаунчере встроен Откат (Revert). Перед первым применением пресета утилита сохраняет зашифрованный снимок исходных параметров с проверкой SHA-256.',
    aEn: 'Yes, 1-click Revert is built in. Before applying any preset, the app saves a SHA-256 verified snapshot of your original Windows configuration.'
  },
  {
    id: 'trial',
    num: '05',
    cat: 'plans',
    catLabelRu: 'ТАРИФЫ',
    catLabelEn: 'PLANS',
    qRu: 'Как работает бесплатный Trial на 24\u00A0часа?',
    qEn: 'How does the free 24-hour Trial work?',
    aRu: 'Активируется прямо в окне триала вверху страницы или в демо-кабинете — один раз на ПК, без банковской карты, с полным набором профилей Lite.',
    aEn: 'Activate it from the Trial box at the top of the page or inside the demo portal — once per PC, no card required, full Lite presets included.'
  },
  {
    id: 'reinstall',
    num: '06',
    cat: 'safety',
    catLabelRu: 'ОТКАТ',
    catLabelEn: 'SAFETY',
    qRu: 'Нужно ли переустанавливать Windows или игры?',
    qEn: 'Do I need to reinstall Windows or games?',
    aRu: 'Нет. Все настройки применяются поверх текущей системы за ~30\u00A0секунд, личные файлы, сохранения и установленные игры остаются нетронутыми.',
    aEn: 'No. All optimizations apply safely on top of your existing Windows installation in ~30 seconds without touching personal files or game saves.'
  }
];

/*
 * ui.shadcn.com Accordion + 21st.dev category tabs + motion.dev spring height animation
 */
export function FaqAccordion({ lang, onOpenCabinet }) {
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

        <SectionReveal delay={0.07}>
          <SpotlightCard innerClassName="px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="font-mono-tech text-[12px] text-[#cfd8d2]">
              <span className="text-[#a6ff00] font-bold mr-2">DOCS //</span>
              {ru
                ? 'Подробная инструкция по XMP, Game Mode, MSI Mode и откату доступна в интерактивном чек-листе выше.'
                : 'Step-by-step XMP, Game Mode, MSI Mode and Revert steps are available in the interactive checklist above.'}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="#tiers"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] font-bold uppercase text-white hover:text-[#a6ff00] border border-white/15 hover:border-[#a6ff00]/50 px-3.5 py-2 bg-[#0a0d0f] transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#a6ff00]" />
                <span>{ru ? 'Чек-лист ПК' : 'PC Checklist'}</span>
              </a>
              <button
                type="button"
                onClick={onOpenCabinet}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] font-bold uppercase text-[#060708] bg-[#a6ff00] hover:brightness-105 px-3.5 py-2 transition-all cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{ru ? 'Демо-кабинет' : 'Demo Portal'}</span>
              </button>
            </div>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
}
