import React from 'react';
import { ArrowUpRight, Clock, Zap } from 'lucide-react';
import { SpotlightCard } from './UiPrimitives';

/* Recognizable full-color payment brand marks */
function UsdtIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#26A17B" fillOpacity="0.16" stroke="#26A17B" strokeOpacity="0.55" />
      <circle cx="18" cy="18" r="11" fill="#26A17B" />
      <path d="M19.4 16.9V14.7H23.2V11.8H12.8V14.7H16.6V16.9C13.6 17.1 11.4 17.8 11.4 18.6C11.4 19.5 13.6 20.1 16.6 20.3V25.2H19.4V20.3C22.4 20.1 24.6 19.5 24.6 18.6C24.6 17.8 22.4 17.1 19.4 16.9ZM18 19.6C14.8 19.6 12.6 19.1 12.6 18.5C12.6 17.9 14.8 17.4 18 17.4C21.2 17.4 23.4 17.9 23.4 18.5C23.4 19.1 21.2 19.6 18 19.6Z" fill="#ffffff" />
    </svg>
  );
}

function SbpIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#ffffff" fillOpacity="0.06" stroke="rgba(255,255,255,0.22)" />
      {/* Official SBP geometric prism arrow mark */}
      <polygon points="11,9 17.5,14.5 11,18" fill="#5B57A2" />
      <polygon points="11,18 17.5,21.5 11,27" fill="#D90751" />
      <polygon points="17.5,14.5 26,18 17.5,21.5" fill="#FAB718" />
      <polygon points="11,9 18.5,9 26,18 17.5,14.5" fill="#007F3E" />
      <polygon points="11,27 18.5,27 26,18 17.5,21.5" fill="#E84E0F" />
    </svg>
  );
}

function CardRfIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#a6ff00" fillOpacity="0.1" stroke="rgba(166,255,0,0.4)" />
      <rect x="7" y="11" width="22" height="14" rx="2.5" stroke="#f5f8f6" strokeWidth="1.7" />
      <line x1="7" y1="15.5" x2="29" y2="15.5" stroke="#a6ff00" strokeWidth="2" />
      <rect x="10.5" y="19" width="6" height="2.4" rx="0.8" fill="#a6ff00" />
      <circle cx="24" cy="20.2" r="1.8" fill="#EF3124" />
      <circle cx="21.8" cy="20.2" r="1.8" fill="#FFDD2D" fillOpacity="0.9" />
    </svg>
  );
}

export function FooterPaymentMarks() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {[
        { label: 'USDT TRC20', dot: '#26A17B' },
        { label: 'СБП', dot: '#FAB718' },
        { label: 'МИР', dot: '#4DB45E' },
        { label: 'VISA', dot: '#3B82F6' },
        { label: 'Mastercard', dot: '#EF4444' }
      ].map((m) => (
        <span
          key={m.label}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/12 bg-white/[0.03] font-mono-tech text-[10.5px] font-bold text-[#aeb9b2]"
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.dot }} />
          {m.label}
        </span>
      ))}
    </div>
  );
}

export function PaymentMethods({ lang, onOpenCabinet }) {
  const ru = lang === 'ru';

  const methods = [
    {
      id: 'usdt',
      beam: true,
      icon: <UsdtIcon />,
      badge: ru ? 'АВТО · 1–2 МИН' : 'AUTO · 1–2 MIN',
      auto: true,
      title: 'USDT TRC20',
      meta: ru ? 'через @CryptoBot в Telegram' : 'via @CryptoBot on Telegram',
      desc: ru
        ? 'Ключ приходит автоматически через 1–2\u00A0минуты после подтверждения перевода. Минимальная комиссия сети.'
        : 'Key delivered automatically within 1–2\u00A0minutes after TRC20 confirmation with minimal network fee.',
      chips: [
        { label: 'TRC-20', color: '#26A17B' },
        { label: '@CryptoBot', color: '#38BDF8' },
        { label: ru ? 'Без ожидания' : 'Instant', color: '#a6ff00' }
      ],
      speedPct: 100
    },
    {
      id: 'sbp',
      beam: false,
      icon: <SbpIcon />,
      badge: ru ? 'РУЧНОЕ · 5–15 МИН' : 'MANUAL · 5–15 MIN',
      auto: false,
      title: ru ? 'СБП' : 'SBP Fast Pay',
      meta: ru ? 'по номеру телефона · ₽' : 'by phone number · RUB',
      desc: ru
        ? 'Перевод через Систему Быстрых Платежей любого банка РФ. Проверка и выдача ключа обычно занимает 5–15\u00A0минут.'
        : 'Instant transfer via Russian Fast Payment System from any bank. Usually verified in 5–15\u00A0minutes.',
      chips: [
        { label: 'СБП 0%', color: '#FAB718' },
        { label: 'Все банки РФ', color: '#22C55E' },
        { label: '₽ RUB', color: '#cbd5e1' }
      ],
      speedPct: 78
    },
    {
      id: 'card',
      beam: false,
      icon: <CardRfIcon />,
      badge: ru ? 'РУЧНОЕ · ДО 30 МИН' : 'MANUAL · UP TO 30 MIN',
      auto: false,
      title: ru ? 'Карта РФ' : 'Bank Card',
      meta: ru ? 'МИР · Visa · Mastercard · ₽' : 'MIR · Visa · Mastercard · RUB',
      desc: ru
        ? 'Прямой перевод с карты на карту. Выбор банка, реквизиты и история ключей доступны сразу в личном кабинете.'
        : 'Direct card-to-card transfer. Bank selection, payment details and key history right in your account.',
      chips: [
        { label: 'Сбер', color: '#21A038' },
        { label: 'Т-Банк', color: '#FFDD2D' },
        { label: 'Альфа', color: '#EF3124' },
        { label: 'МИР', color: '#4DB45E' }
      ],
      speedPct: 62
    }
  ];

  return (
    <div id="payment">
      <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
        <div className="font-mono-tech text-[12px] font-bold uppercase tracking-wider text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#a6ff00] shadow-[0_0_8px_#a6ff00]" />
          {ru ? 'СПОСОБЫ ОПЛАТЫ В КАБИНЕТЕ' : 'CHECKOUT METHODS IN PORTAL'}
        </div>
        <span className="font-mono-tech text-[11px] text-[#86938c]">
          {ru ? 'Выбор способа сразу на странице «Купить»' : 'Choose method directly on the checkout screen'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {methods.map((m) => (
          <SpotlightCard key={m.id} beam={m.beam} innerClassName="p-6 flex flex-col justify-between h-full">
            <div>
              {/* Top row: Brand Icon + Status Pill */}
              <div className="flex items-center justify-between gap-3 mb-4">
                {m.icon}
                <span
                  className={`inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold px-2.5 py-1 ${
                    m.auto
                      ? 'bg-[#a6ff00] text-[#060708]'
                      : 'border border-white/15 bg-white/[0.03] text-[#a0aca5]'
                  }`}
                >
                  {m.auto ? <Zap className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  {m.badge}
                </span>
              </div>

              <h3 className="font-display text-[18px] font-extrabold text-white mb-1">{m.title}</h3>
              <div className="font-mono-tech text-[12px] text-[#a6ff00] mb-3">{m.meta}</div>
              <p className="text-[14.5px] text-[#bcc8c1] leading-relaxed mb-4">{m.desc}</p>
            </div>

            <div>
              {/* Brand & bank badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {m.chips.map((c) => (
                  <span
                    key={c.label}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#070a0b] border border-white/10 font-mono-tech text-[11px] font-semibold text-[#dce5df]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: c.color }} />
                    {c.label}
                  </span>
                ))}
              </div>

              {/* Delivery speed meter + action */}
              <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex-1">
                  <div className="h-1 bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#a6ff00]"
                      style={{ width: `${m.speedPct}%`, opacity: m.auto ? 1 : 0.55 }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenCabinet}
                  className="inline-flex items-center gap-1 font-mono-tech text-[11.5px] font-bold uppercase text-[#d8e3dc] hover:text-[#a6ff00] transition-colors shrink-0"
                >
                  {ru ? 'Оплатить' : 'Pay'}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#a6ff00]" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
