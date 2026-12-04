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
    proAvg: '97%',
    liteAvg: '89%',
    frameAvgRu: '6.4 мс',
    frameAvgEn: '6.4 ms',
    rows: [
      { day: 'Д1', ver: 'v3.9.16', pro: 95, lite: 87, frametime: '6.8 мс' },
      { day: 'Д2', ver: 'v3.9.17', pro: 97, lite: 88, frametime: '6.6 мс' },
      { day: 'Д3', ver: 'v3.9.18', pro: 96, lite: 87, frametime: '6.7 мс' },
      { day: 'Д4', ver: 'v3.9.19', pro: 98, lite: 90, frametime: '6.3 мс' },
      { day: 'Д5', ver: 'v3.9.20', pro: 98, lite: 91, frametime: '6.2 мс' },
      { day: 'Д6', ver: 'v3.9.21', pro: 98, lite: 91, frametime: '6.2 мс' },
      { day: 'Д7', ver: 'v3.9.22', pro: 99, lite: 92, frametime: '6.0 мс' }
    ]
  },
  '30': {
    proAvg: '94%',
    liteAvg: '84%',
    frameAvgRu: '6.9 мс',
    frameAvgEn: '6.9 ms',
    rows: [
      { day: '1 дн', ver: 'v3.9.10', pro: 86, lite: 75, frametime: '8.1 мс' },
      { day: '5 дн', ver: 'v3.9.12', pro: 91, lite: 80, frametime: '7.5 мс' },
      { day: '10 дн', ver: 'v3.9.14', pro: 93, lite: 83, frametime: '7.2 мс' },
      { day: '15 дн', ver: 'v3.9.16', pro: 93, lite: 82, frametime: '7.1 мс' },
      { day: '20 дн', ver: 'v3.9.19', pro: 96, lite: 88, frametime: '6.5 мс' },
      { day: '25 дн', ver: 'v3.9.21', pro: 98, lite: 90, frametime: '6.3 мс' },
      { day: '30 дн', ver: 'v3.9.22', pro: 99, lite: 92, frametime: '6.0 мс' }
    ]
  },
  '90': {
    proAvg: '91%',
    liteAvg: '81%',
    frameAvgRu: '7.3 мс',
    frameAvgEn: '7.3 ms',
    rows: [
      { day: '1 дн', ver: 'v3.7.4', pro: 79, lite: 68, frametime: '9.2 мс' },
      { day: '15 дн', ver: 'v3.8.0', pro: 85, lite: 74, frametime: '8.4 мс' },
      { day: '30 дн', ver: 'v3.8.5', pro: 89, lite: 79, frametime: '7.8 мс' },
      { day: '45 дн', ver: 'v3.8.9', pro: 92, lite: 83, frametime: '7.2 мс' },
      { day: '60 дн', ver: 'v3.9.4', pro: 95, lite: 86, frametime: '6.8 мс' },
      { day: '75 дн', ver: 'v3.9.15', pro: 97, lite: 89, frametime: '6.4 мс' },
      { day: '90 дн', ver: 'v3.9.22', pro: 99, lite: 92, frametime: '6.0 мс' }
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
        <span className="text-[#a6ff00]">{lang === 'ru' ? `кадр ${row?.frametime}` : `frame ${row?.frametime}`}</span>
      </div>
      <div className="flex flex-col gap-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-5">
            <span className="inline-flex items-center gap-1.5 text-[#dce5df]">
              <span className="w-2 h-2 inline-block" style={{ background: entry.color }} />
              {entry.dataKey === 'pro' ? 'Pro Engine' : 'Lite Preset'}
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
  const [activeSeries, setActiveSeries] = useState('both'); // 'both' | 'pro' | 'lite'
  const cur = DATASETS[range];
  const data = cur.rows;

  const showPro = activeSeries === 'both' || activeSeries === 'pro';
  const showLite = activeSeries === 'both' || activeSeries === 'lite';

  return (
    <SpotlightCard className="h-full" innerClassName="p-0 flex flex-col justify-between">
      {/* Official shadcn Interactive Chart Header with clickable KPI toggle tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] border-b border-white/10">
        <div className="px-5 py-4 flex flex-col justify-center">
          <div className="font-mono-tech text-[12px] font-bold tracking-wider uppercase text-white inline-flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#a6ff00] shrink-0" />
            <span>{ru ? 'СТАБИЛЬНОСТЬ 1% LOW' : '1% LOW FRAME STABILITY'}</span>
          </div>
          <div className="font-mono-tech text-[11px] text-[#7c8881] mt-1">
            {ru
              ? `Средний frametime (${range}д): ${cur.frameAvgRu} · клик по плитке фильтрует`
              : `Avg frametime (${range}d): ${cur.frameAvgEn} · click KPI to filter`}
          </div>
        </div>

        <div className="flex border-t sm:border-t-0 sm:border-l border-white/10">
          {[
            { id: 'pro', label: 'Pro Engine', stat: cur.proAvg, sub: 'v3.9.22', accent: true },
            { id: 'lite', label: 'Lite Preset', stat: cur.liteAvg, sub: 'Auto', accent: false }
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
          <span className={`inline-flex items-center gap-1.5 ${showPro ? 'text-[#e2ebe5]' : 'text-[#5b6660]'}`}>
            <span className="w-2.5 h-0.5 bg-[#a6ff00] inline-block" />
            Pro Engine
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

      {/* Recharts AreaChart */}
      <div className="px-4 pt-3 flex-1 min-h-[255px] w-full" role="img" aria-label="Интерактивный график стабильности кадров NYRIX">
        <ResponsiveContainer width="100%" height={265}>
          <AreaChart data={data} margin={{ top: 12, right: 22, left: -16, bottom: 2 }}>
            <defs>
              <linearGradient id="fillPro" x1="0" y1="0" x2="0" y2="1">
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
            {showPro && (
              <Area
                type="monotone"
                dataKey="pro"
                stroke="#a6ff00"
                strokeWidth={2.5}
                fill="url(#fillPro)"
                activeDot={{ r: 5, fill: '#ffffff', stroke: '#a6ff00', strokeWidth: 2.5 }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer note — honest demo label */}
      <div className="px-5 py-3.5 mt-1 border-t border-white/10 flex items-center justify-between gap-2 flex-wrap font-mono-tech text-[10.5px] text-[#7e8a83]">
        <span>{ru ? 'Демо-телеметрия · портфолио-стенд' : 'Demo telemetry · portfolio showcase'}</span>
        <span className="text-[#a6ff00] font-bold">0.5 MS · REVERT</span>
      </div>
    </SpotlightCard>
  );
}
