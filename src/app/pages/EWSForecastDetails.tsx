import { useState } from 'react';
import {
  Download, BarChart2, Table2, Cloud, Wind, Droplets, Thermometer,
  AlertTriangle, CheckCircle, TrendingUp, Clock, Zap, ChevronRight,
  Eye, Target,
} from 'lucide-react';
import { FORECAST_DAYS, ForecastDay, MODEL_FORECASTS } from '../data/weather';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  ResponsiveContainer, Legend, BarChart, Bar, ReferenceLine,
  AreaChart, Area, ComposedChart,
} from 'recharts';

import { useLanguage } from '../context/LanguageContext';

const THRESHOLDS = { precipitation: 1.0, windSpeed: 40, temperature: 37 };

const WIND_DIR_ARROWS: Record<string, string> = {
  N: '↑', NE: '↗', E: '→', SE: '↘', S: '↓', SW: '↙', W: '←', NW: '↖',
};

const MUNIS = ['All', 'Dammam', 'Al Qatif', 'Al Jubail', 'Ras Tanura', 'Dhahran'];

const DAY_META = [
  { icon: '🌧', risk: 'medium', badge: 'RAIN' },
  { icon: '☀️', risk: 'low',    badge: 'CLEAR' },
  { icon: '⛈',  risk: 'high',  badge: 'STORM' },
  { icon: '🌫',  risk: 'medium', badge: 'DUST' },
  { icon: '☀️', risk: 'low',    badge: 'CLEAR' },
];

const BADGE_STYLE: Record<string, string> = {
  high:   'bg-red-900/40 text-red-400 border-red-700',
  medium: 'bg-yellow-900/40 text-yellow-400 border-yellow-700',
  low:    'bg-green-900/40 text-green-400 border-green-700',
};

function ThresholdCell({ value, threshold, unit, decimals = 1 }: { value: number; threshold: number; unit: string; decimals?: number }) {
  const hit = value >= threshold;
  return (
    <td className={`px-3 py-2.5 text-center text-xs font-mono ${hit ? 'font-bold' : ''}`}
      style={{ background: hit ? 'rgba(239,68,68,0.12)' : 'transparent', color: hit ? '#EF4444' : '#C8EAEB' }}>
      {hit && <AlertTriangle size={9} className="inline mr-1 mb-0.5" />}
      {value.toFixed(decimals)}{unit}
    </td>
  );
}

function ModelAgreementBar() {
  return (
    <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
      <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target size={13} className="text-[#4A8A8D]" />
          <span className="text-white text-sm font-bold">Model Agreement — 5 NWP Models</span>
          <span className="text-[10px] text-[#3A6A6D]">ARDME1 · ARDME2 · EC25 · GFS · ICON</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
          <span className="text-[10px] text-[#4A8A8D]">Updated 00:00 UTC</span>
        </div>
      </div>
      <div className="grid grid-cols-5 divide-x divide-[#1A4A4D]">
        {MODEL_FORECASTS.map(m => (
          <div key={m.model} className="p-3 hover:bg-[#1A4A4D]/20 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-white">{m.model}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#00E5AA]/10 text-[#00E5AA] border border-[#00E5AA]/20 font-bold">
                {m.confidence}%
              </span>
            </div>
            <div className="space-y-1.5">
              {[
                { label: 'Agree', value: m.agreement, color: '#00E5AA' },
                { label: 'Skill', value: Math.round(m.skill * 100), color: '#3B82F6' },
              ].map(s => (
                <div key={s.label}>
                  <div className="flex justify-between text-[9px] mb-0.5">
                    <span className="text-[#4A8A8D]">{s.label}</span>
                    <span style={{ color: s.color }}>{s.value}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-[#1A4A4D] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: s.color }} />
                  </div>
                </div>
              ))}
              <div className="flex justify-between text-[9px] pt-1">
                <span className="text-[#4A7A7D]">Bias</span>
                <span className={m.bias > 0 ? 'text-red-400' : 'text-green-400'}>
                  {m.bias > 0 ? '+' : ''}{m.bias}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EWSForecastDetails() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [viewMode, setViewMode] = useState<'table' | 'charts'>('charts');
  const [selectedMuni, setSelectedMuni] = useState('All');
  const { t } = useLanguage();

  const day: ForecastDay = FORECAST_DAYS[selectedDay];
  const meta = DAY_META[selectedDay];

  const maxTemp = Math.max(...day.data.map(d => d.temperature));
  const maxWind = Math.max(...day.data.map(d => d.windSpeed));
  const totalPrecip = day.data.reduce((sum, d) => sum + d.precipitation * 3, 0);
  const breaches = day.data.filter(d => d.threshold).length;

  const chartData = day.data.map(h => ({
    time: h.time,
    temp: h.temperature,
    humidity: h.humidity,
    wind: h.windSpeed,
    precip: h.precipitation,
    threshold: THRESHOLDS.precipitation,
  }));

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#071A1C', fontFamily: 'Cairo, sans-serif' }}>
      <div className="flex-1 overflow-y-auto p-5 space-y-4">

        {/* ── Header ── */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Cloud size={16} className="text-[#00E5AA]" />
              <h2 className="text-white text-base font-black tracking-wide uppercase">{t.ewsForecast.title}</h2>
            </div>
            <p className="text-[#4A8A8D] text-xs mt-0.5">{t.ewsForecast.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 rounded-lg overflow-hidden border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
              <button onClick={() => setViewMode('charts')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-all ${viewMode === 'charts' ? 'bg-[#1A6B6E] text-white' : 'text-[#5A9A9D] hover:text-white'}`}>
                <BarChart2 size={12} />Charts
              </button>
              <button onClick={() => setViewMode('table')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-all ${viewMode === 'table' ? 'bg-[#1A6B6E] text-white' : 'text-[#5A9A9D] hover:text-white'}`}>
                <Table2 size={12} />Table
              </button>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-[#5A9A9D] border border-[#1A4A4D] hover:text-white transition-all" style={{ background: '#0A2E31' }}>
              <Download size={12} />XLS
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-[#5A9A9D] border border-[#1A4A4D] hover:text-white transition-all" style={{ background: '#0A2E31' }}>
              <Download size={12} />PDF
            </button>
          </div>
        </div>

        {/* ── Model Agreement Strip ── */}
        <ModelAgreementBar />

        {/* ── Day Selector ── */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock size={11} className="text-[#4A8A8D]" />
            <span className="text-[10px] text-[#4A8A8D] uppercase tracking-widest">Select Forecast Day</span>
          </div>
          <div className="flex gap-2">
            {FORECAST_DAYS.map((d, i) => {
              const m = DAY_META[i];
              const active = selectedDay === i;
              return (
                <button key={i} onClick={() => setSelectedDay(i)}
                  className={`flex-1 rounded-xl border p-3 text-center transition-all duration-200 relative overflow-hidden
                    ${active ? 'border-[#00E5AA]' : 'border-[#1A4A4D] hover:border-[#2A6A6D]'}`}
                  style={{ background: active ? 'rgba(0,229,170,0.07)' : '#0A2E31', boxShadow: active ? '0 0 16px rgba(0,229,170,0.12)' : 'none' }}>
                  {active && <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#00E5AA]" />}
                  <div className="text-xl mb-0.5">{m.icon}</div>
                  <p className="text-[9px] text-[#4A8A8D] font-semibold tracking-widest">
                    {['MON', 'TUE', 'WED', 'THU', 'FRI'][i]}
                  </p>
                  <p className="text-sm font-black text-white" style={{ fontFamily: 'monospace' }}>
                    {d.date}
                  </p>
                  <div className="mt-1.5 flex justify-center">
                    <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${BADGE_STYLE[m.risk]}`}>
                      {m.badge}
                    </span>
                  </div>
                  {i === 2 && <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Day Summary KPIs ── */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Thermometer, label: 'Max Temperature', value: `${maxTemp}°C`, alert: maxTemp >= THRESHOLDS.temperature, sub: 'Heat threshold: 37°C', color: '#F97316' },
            { icon: Wind,        label: 'Max Wind Speed',  value: `${maxWind} km/h`, alert: maxWind >= THRESHOLDS.windSpeed, sub: 'Wind threshold: 40 km/h', color: '#3B82F6' },
            { icon: Droplets,    label: 'Total Precip',    value: `${totalPrecip.toFixed(1)} mm`, alert: totalPrecip > 10, sub: 'Accumulated (3h intervals)', color: '#0EA5E9' },
            { icon: AlertTriangle, label: 'Threshold Breaches', value: `${breaches} hrs`, alert: breaches > 0, sub: 'Hours exceeding limits', color: breaches > 0 ? '#EF4444' : '#22C55E' },
          ].map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="rounded-xl border p-3.5 relative overflow-hidden"
                style={{ background: '#0A2E31', borderColor: k.alert ? k.color + '60' : '#1A4A4D', boxShadow: k.alert ? `0 0 12px ${k.color}20` : 'none' }}>
                <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: k.color }} />
                <div className="flex items-start justify-between mb-1">
                  <span className="text-[9px] tracking-widest text-[#4A8A8D] uppercase">{k.label}</span>
                  {k.alert
                    ? <AlertTriangle size={11} className="text-red-400" />
                    : <CheckCircle size={11} className="text-green-400" />
                  }
                </div>
                <p className="text-2xl font-black" style={{ fontFamily: 'monospace', color: k.alert ? k.color : 'white' }}>{k.value}</p>
                <p className="text-[9px] text-[#4A7A7D] mt-0.5">{k.sub}</p>
              </div>
            );
          })}
        </div>

        {/* ── Municipality Filter ── */}
        <div className="flex items-center gap-2">
          <Eye size={11} className="text-[#4A8A8D]" />
          <span className="text-[10px] text-[#4A8A8D] uppercase tracking-widest">View:</span>
          <div className="flex gap-1">
            {MUNIS.map(m => (
              <button key={m} onClick={() => setSelectedMuni(m)}
                className={`px-3 py-1 rounded-lg text-[10px] transition-all ${selectedMuni === m ? 'bg-[#1A6B6E] text-white' : 'text-[#5A9A9D] border border-[#1A4A4D] hover:text-white hover:border-[#2A6A6D]'}`}>
                {m}
              </button>
            ))}
          </div>
          <span className="ml-auto text-[10px] text-[#3A6A6D]">{day.label} · ARDME1</span>
        </div>

        {/* ── View: Charts ── */}
        {viewMode === 'charts' ? (
          <div className="space-y-4">

            {/* Precipitation + threshold */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets size={13} className="text-[#0EA5E9]" />
                  <span className="text-white text-sm font-bold">Precipitation Rate (mm/h)</span>
                  {breaches > 0 && (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-900/40 border border-red-700 text-red-400 text-[9px] font-bold">
                      <AlertTriangle size={9} />{breaches} threshold breach{breaches > 1 ? 'es' : ''}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-[#3A6A6D]">Red dashed = 1.0 mm/h threshold</span>
              </div>
              <div className="p-4" style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                    <XAxis dataKey="time" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <YAxis tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                    <ReferenceLine key="ref-precip" y={1.0} stroke="#EF4444" strokeDasharray="5 3" strokeWidth={1.5} />
                    <Area key="area-precip" type="monotone" dataKey="precip" name="Precip (mm/h)" stroke="#0EA5E9" strokeWidth={2} fill="#0EA5E9" fillOpacity={0.15} dot={{ r: 3, fill: '#0EA5E9' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Temp + Humidity */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
                <Thermometer size={13} className="text-[#F97316]" />
                <span className="text-white text-sm font-bold">Temperature & Humidity</span>
                <span className="text-[10px] text-[#3A6A6D]">{day.label}</span>
              </div>
              <div className="p-4" style={{ height: 190 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                    <XAxis dataKey="time" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <YAxis yAxisId="temp" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <YAxis yAxisId="hum" orientation="right" domain={[0, 100]} tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                    <Legend wrapperStyle={{ fontSize: 10, color: '#8CCACC' }} />
                    <ReferenceLine key="ref-heat" yAxisId="temp" y={37} stroke="#EF4444" strokeDasharray="4 2" label={{ value: 'Heat limit', fill: '#EF4444', fontSize: 8 }} />
                    <Line key="line-temp" yAxisId="temp" type="monotone" dataKey="temp" name="Temp (°C)" stroke="#F97316" strokeWidth={2} dot={false} />
                    <Bar key="bar-humidity" yAxisId="hum" dataKey="humidity" name="Humidity (%)" fill="#1A6B6E" opacity={0.5} radius={[2, 2, 0, 0]} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Wind */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
                <Wind size={13} className="text-[#3B82F6]" />
                <span className="text-white text-sm font-bold">Wind Speed (km/h)</span>
                <span className="text-[10px] text-[#3A6A6D]">Red dashed = 40 km/h alert threshold</span>
              </div>
              <div className="p-4" style={{ height: 170 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                    <XAxis dataKey="time" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <YAxis tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                    <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                    <ReferenceLine key="ref-wind" y={40} stroke="#EF4444" strokeDasharray="5 3" strokeWidth={1.5} />
                    <Bar key="bar-wind" dataKey="wind" name="Wind (km/h)" radius={[2, 2, 0, 0]}
                      fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ) : (
          /* ── View: Table ── */
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
              <div>
                <h3 className="text-white text-sm font-bold">{day.label} — {selectedMuni}</h3>
                <p className="text-[#4A8A8D] text-xs mt-0.5">
                  Thresholds: Precip ≥{THRESHOLDS.precipitation} mm/h · Wind ≥{THRESHOLDS.windSpeed} km/h · Temp ≥{THRESHOLDS.temperature}°C
                  <span className="text-red-400 ml-2">← highlighted in red</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {breaches > 0 && (
                  <span className="flex items-center gap-1 px-2 py-1 rounded-lg bg-red-900/40 border border-red-800 text-red-400 text-[10px] font-bold">
                    <AlertTriangle size={10} />{breaches} breach{breaches > 1 ? 'es' : ''}
                  </span>
                )}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                    {['Time (AST)', 'Condition', 'Precip (mm/h)', 'Temp (°C)', 'Humidity (%)', 'Wind (km/h)', 'Direction'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-[#4A8A8D] font-medium whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {day.data.map((row, i) => (
                    <tr key={i}
                      className={`border-b border-[#1A4A4D]/40 transition-colors ${i % 2 === 1 ? 'bg-[#0D3B3E]/30' : ''} ${row.threshold ? 'bg-red-900/10' : 'hover:bg-[#1A4A4D]/20'}`}>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          {row.threshold && <div className="w-1 h-5 rounded-full bg-red-500" />}
                          <span className="text-white font-mono font-bold">{row.time}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">{row.conditionIcon}</span>
                          <span className="text-[#8CCACC] text-[10px]">{row.condition}</span>
                        </div>
                      </td>
                      <ThresholdCell value={row.precipitation} threshold={THRESHOLDS.precipitation} unit="" />
                      <ThresholdCell value={row.temperature} threshold={THRESHOLDS.temperature} unit="°" decimals={0} />
                      <td className="px-3 py-2.5 text-center text-xs text-[#C8EAEB] font-mono">{row.humidity}%</td>
                      <ThresholdCell value={row.windSpeed} threshold={THRESHOLDS.windSpeed} unit="" decimals={0} />
                      <td className="px-3 py-2.5 text-center text-[#8CCACC] text-sm">
                        <span title={row.windDir}>{WIND_DIR_ARROWS[row.windDir] || '—'}</span>
                        <span className="text-[9px] ml-1 text-[#4A8A8D]">{row.windDir}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary row */}
            <div className="px-4 py-3 border-t border-[#1A4A4D] grid grid-cols-4 gap-4" style={{ background: '#0D3B3E' }}>
              {[
                { label: 'Daily Max Temp', value: `${maxTemp}°C`, alert: maxTemp >= THRESHOLDS.temperature },
                { label: 'Max Wind Speed', value: `${maxWind} km/h`, alert: maxWind >= THRESHOLDS.windSpeed },
                { label: 'Total Precip', value: `${totalPrecip.toFixed(1)} mm`, alert: totalPrecip > 10 },
                { label: 'Threshold Breaches', value: `${breaches} hours`, alert: breaches > 0 },
              ].map(item => (
                <div key={item.label} className="text-center">
                  <p className="text-[10px] text-[#4A8A8D]">{item.label}</p>
                  <p className={`text-sm font-bold mt-0.5 font-mono ${item.alert ? 'text-red-400' : 'text-white'}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Hourly Condition Timeline ── */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
            <Clock size={12} className="text-[#4A8A8D]" />
            <span className="text-white text-sm font-bold">Hourly Condition Timeline</span>
            <ChevronRight size={12} className="text-[#4A8A8D]" />
            <span className="text-[10px] text-[#3A6A6D]">{day.label}</span>
          </div>
          <div className="flex divide-x divide-[#1A4A4D]">
            {day.data.map((h, i) => (
              <div key={i} className={`flex-1 p-3 text-center transition-colors hover:bg-[#1A4A4D]/20 ${h.threshold ? 'bg-red-900/10' : ''}`}>
                <p className="text-[9px] text-[#4A7A7D] font-bold">{h.time}</p>
                <div className="text-xl my-1">{h.conditionIcon}</div>
                <p className="text-[9px] text-white font-mono font-bold">{h.temperature}°</p>
                {h.precipitation > 0 && (
                  <p className="text-[8px] text-[#0EA5E9] mt-0.5">{h.precipitation}mm/h</p>
                )}
                {h.threshold && (
                  <div className="mt-1">
                    <AlertTriangle size={8} className="text-red-400 inline" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}