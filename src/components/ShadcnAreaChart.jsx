import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { Activity } from 'lucide-react';
import { MotionTabs, SpotlightCard } from './UiPrimitives';

const DATASETS = {
  '7': {
    eliteAvg: '98%',
    liteAvg: '91%',
    patchAvgRu: '~15 мин',
    patchAvgEn: '~15 min',
    rows: [
      { day: 'Д1', ver: 'v3.9.16', elite: 96, lite: 88, response: '18 мин' },
      { day: 'Д2', ver: 'v3.9.17', elite: 98, lite: 89, response: '16 мин' },
      { day: 'Д3', ver: 'v3.9.18', elite: 97, lite: 87, response: '21 мин' },
      { day: 'Д4', ver: 'v3.9.19', elite: 99, lite: 91, response: '14 мин' },
      { day: 'Д5', ver: 'v3.9.20', elite: 99, lite: 92, response: '12 мин' },
      { day: 'Д6', ver: 'v3.9.21', elite: 98, lite: 93, response: '15 мин' },
      { day: 'Д7', ver: 'v3.9.22', elite: 100, lite: 94, response: '11 мин' }
    ]
  },
  '30': {
    eliteAvg: '93%',
    liteAvg: '83%',
    patchAvgRu: '~21 мин',
    patchAvgEn: '~21 min',
    rows: [
      { day: '1 дн', ver: 'v3.9.10', elite: 84, lite: 72, response: '34 мин' },
      { day: '5 дн', ver: 'v3.9.12', elite: 90, lite: 79, response: '26 мин' },
      { day: '10 дн', ver: 'v3.9.14', elite: 93, lite: 82, response: '22 мин' },
      { day: '15 дн', ver: 'v3.9.16', elite: 92, lite: 81, response: '24 мин' },
      { day: '20 дн', ver: 'v3.9.19', elite: 97, lite: 88, response: '16 мин' },
      { day: '25 дн', ver: 'v3.9.21', elite: 98, lite: 91, response: '14 мин' },
      { day: '30 дн', ver: 'v3.9.22', elite: 100, lite: 94, response: '11 мин' }
    ]
  },
  '90': {
    eliteAvg: '90%',
    liteAvg: '80%',
    patchAvgRu: '~25 мин',
    patchAvgEn: '~25 min',
    rows: [
      { day: '1 дн', ver: 'v3.7.4', elite: 76, lite: 64, response: '45 мин' },
      { day: '15 дн', ver: 'v3.8.0', elite: 83, lite: 71, response: '36 мин' },
      { day: '30 дн', ver: 'v3.8.5', elite: 88, lite: 77, response: '29 мин' },
      { day: '45 дн', ver: 'v3.8.9', elite: 92, lite: 82, response: '23 мин' },
      { day: '60 дн', ver: 'v3.9.4', elite: 95, lite: 86, response: '19 мин' },
      { day: '75 дн', ver: 'v3.9.15', elite: 98, lite: 90, response: '15 мин' },
      { day: '90 дн', ver: 'v3.9.22', elite: 100, lite: 94, response: '11 мин' }
    ]
  }
};

function ShadcnTooltip({ active, payload, label, lang }) {
  if (!active || !payload || !payload.length) return null;
  const row = payload[0]?.payload;
  return (
    <div className="border border-[#a6ff00]/45 bg-[#090c0d]/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.75)] font-mono-tech text-[11.5px]">
      <div className="text-[#8e9a93] text-[10.5px] mb-1.5 flex items-center justify-between gap-4">
        <span>{row?.ver} · {label}</span>
        <span className="text-[#a6ff00]">{lang === 'ru' ? `патч ${row?.response}` : `patch ${row?.response}`}</span>
      </div>
      <div className="flex flex-col gap-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-5">
            <span className="inline-flex items-center gap-1.5 text-[#dce5df]">
              <span className="w-2 h-2 inline-block" style={{ background: entry.color }} />
              {entry.dataKey === 'elite' ? 'Elite Kernel' : 'Lite Channel'}
            </span>
            <strong className="text-white">{entry.value}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Official ui.shadcn.com/charts/area Interactive Area Chart pattern with clickable KPI header tiles */
export function ShadcnAreaChart({ lang }) {
  const ru = lang === 'ru';
  const [range, setRange] = useState('30');
  const [activeSeries, setActiveSeries] = useState('both'); // 'both' | 'elite' | 'lite'
  const cur = DATASETS[range];
  const data = cur.rows;

  const showElite = activeSeries === 'both' || activeSeries === 'elite';
  const showLite = activeSeries === 'both' || activeSeries === 'lite';

  return (
    <SpotlightCard className="h-full" innerClassName="p-0 flex flex-col justify-between">
      {/* Official shadcn Interactive Chart Header with clickable KPI toggle tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] border-b border-white/10">
        <div className="px-5 py-4 flex flex-col justify-center">
          <div className="font-mono-tech text-[12px] font-bold tracking-wider uppercase text-white inline-flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#a6ff00] shrink-0" />
            <span>{ru ? 'РЕАКЦИЯ ПАТЧ-КАНАЛА' : 'PATCH CHANNEL TELEMETRY'}</span>
          </div>
          <div className="font-mono-tech text-[11px] text-[#7c8881] mt-1">
            {ru
              ? `Средний патч (${range}д): ${cur.patchAvgRu} · клик по плитке фильтрует`
              : `Avg patch (${range}d): ${cur.patchAvgEn} · click KPI to filter`}
          </div>
        </div>

        <div className="flex border-t sm:border-t-0 sm:border-l border-white/10">
          {[
            { id: 'elite', label: 'Elite Kernel', stat: cur.eliteAvg, sub: 'v3.9.22', accent: true },
            { id: 'lite', label: 'Lite 24H2', stat: cur.liteAvg, sub: 'Hourly', accent: false }
          ].map((k) => {
            const on = activeSeries === k.id || activeSeries === 'both';
            const focused = activeSeries === k.id;
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => setActiveSeries(focused ? 'both' : k.id)}
                className={`flex-1 sm:flex-none px-4 py-3 text-left border-r last:border-r-0 border-white/10 transition-colors cursor-pointer ${
                  focused ? 'bg-[#a6ff00]/12' : 'hover:bg-white/[0.03]'
                } ${on ? 'opacity-100' : 'opacity-45'}`}
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8d9992] flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 inline-block ${k.accent ? 'bg-[#a6ff00]' : 'bg-[#7b9488]'}`} />
                  {k.label}
                </div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="font-display text-[17px] font-extrabold text-white tabular-nums">{k.stat}</span>
                  <span className="font-mono-tech text-[10px] text-[#7e8b84]">{k.sub}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeframe selector row + legend pills */}
      <div className="px-5 pt-4 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-3 font-mono-tech text-[11px]">
          <span className={`inline-flex items-center gap-1.5 ${showElite ? 'text-[#e2ebe5]' : 'text-[#5b6660]'}`}>
            <span className="w-2.5 h-0.5 bg-[#a6ff00] inline-block" />
            Elite
          </span>
          <span className={`inline-flex items-center gap-1.5 ${showLite ? 'text-[#c4d0c9]' : 'text-[#5b6660]'}`}>
            <span className="w-2.5 h-0.5 bg-[#7b9488] inline-block" />
            Lite
          </span>
        </div>
        <MotionTabs
          compact
          layoutId="shadcn-chart-range"
          value={range}
          onChange={setRange}
          items={[
            { value: '7', label: ru ? '7 дн' : '7d' },
            { value: '30', label: ru ? '30 дн' : '30d' },
            { value: '90', label: ru ? '90 дн' : '90d' }
          ]}
        />
      </div>

      {/* Recharts AreaChart — fills vertical space cleanly */}
      <div className="px-4 pt-3 flex-1 min-h-[255px] w-full" role="img" aria-label="Интерактивный график обновлений NYRIX">
        <ResponsiveContainer width="100%" height={265}>
          <AreaChart data={data} margin={{ top: 12, right: 22, left: -16, bottom: 2 }}>
            <defs>
              <linearGradient id="fillElite" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a6ff00" stopOpacity={0.48} />
                <stop offset="92%" stopColor="#a6ff00" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fillLite" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7b9488" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#7b9488" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.14)' }}
              tick={{ fill: '#7e8a83', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
              tickMargin={8}
            />
            <YAxis
              domain={[55, 100]}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: '#7e8a83', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
            />
            <Tooltip
              cursor={{ stroke: 'rgba(166,255,0,0.45)', strokeDasharray: '3 3' }}
              content={<ShadcnTooltip lang={lang} />}
            />
            {showLite && (
              <Area
                type="monotone"
                dataKey="lite"
                stroke="#7b9488"
                strokeWidth={1.8}
                fill="url(#fillLite)"
                activeDot={{ r: 4, fill: '#0b0e10', stroke: '#9ab5a8', strokeWidth: 2 }}
              />
            )}
            {showElite && (
              <Area
                type="monotone"
                dataKey="elite"
                stroke="#a6ff00"
                strokeWidth={2.5}
                fill="url(#fillElite)"
                activeDot={{ r: 5, fill: '#ffffff', stroke: '#a6ff00', strokeWidth: 2.5 }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer note — transparent preview telemetry */}
      <div className="px-5 py-3.5 mt-1 border-t border-white/10 flex items-center justify-between gap-2 flex-wrap font-mono-tech text-[10.5px] text-[#7e8a83]">
        <span>{ru ? 'Превью-телеметрия · на проде live API' : 'Preview telemetry · binds to live API in prod'}</span>
        <span className="text-[#a6ff00] font-bold">30 СЕК · REVERT</span>
      </div>
    </SpotlightCard>
  );
}
