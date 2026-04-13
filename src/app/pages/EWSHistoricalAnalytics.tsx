import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, Legend, ReferenceLine,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, Calendar, Droplets, Thermometer, Wind } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// ─── Data ────────────────────────────────────────────────────────────────────

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Monthly avg precipitation (mm) per year
const PRECIP_BY_YEAR: Record<number, number[]> = {
  2021: [28, 31, 18, 6, 1, 0, 0, 0, 0, 4, 14, 22],
  2022: [19, 24, 22, 9, 0, 0, 0, 0, 1, 8, 19, 31],
  2023: [35, 28, 14, 12, 2, 0, 0, 0, 0, 6, 22, 27],
  2024: [22, 19, 17, 15, 1, 0, 0, 0, 0, 9, 18, 24],
  2025: [41, 36, 25, 8, 0, 0, 0, 0, 0, 11, 27, 33],
  2026: [38, 42, 29, 14, null, null, null, null, null, null, null, null],
};

// Annual totals
const ANNUAL_PRECIP = [
  { year: '2021', total: 124, anomaly: -8 },
  { year: '2022', total: 133, anomaly: 1 },
  { year: '2023', total: 146, anomaly: 14 },
  { year: '2024', total: 125, anomaly: -7 },
  { year: '2025', total: 181, anomaly: 49 },
  { year: '2026', total: 123, anomaly: null, label: 'YTD' },
];

// Monthly chart data (multi-year overlay)
const MONTHLY_CHART = MONTHS.map((m, i) => ({
  month: m,
  '2021': PRECIP_BY_YEAR[2021][i],
  '2022': PRECIP_BY_YEAR[2022][i],
  '2023': PRECIP_BY_YEAR[2023][i],
  '2024': PRECIP_BY_YEAR[2024][i],
  '2025': PRECIP_BY_YEAR[2025][i],
  '2026': PRECIP_BY_YEAR[2026][i] ?? undefined,
}));

// Temperature seasonal
const TEMP_SEASONAL = [
  { month: 'Jan', avg: 17, max: 22, min: 12 },
  { month: 'Feb', avg: 19, max: 24, min: 14 },
  { month: 'Mar', avg: 24, max: 30, min: 18 },
  { month: 'Apr', avg: 31, max: 38, min: 24 },
  { month: 'May', avg: 37, max: 43, min: 30 },
  { month: 'Jun', avg: 41, max: 47, min: 33 },
  { month: 'Jul', avg: 42, max: 48, min: 35 },
  { month: 'Aug', avg: 42, max: 47, min: 35 },
  { month: 'Sep', avg: 38, max: 44, min: 31 },
  { month: 'Oct', avg: 32, max: 38, min: 25 },
  { month: 'Nov', avg: 24, max: 29, min: 18 },
  { month: 'Dec', avg: 18, max: 23, min: 13 },
];

// Dust storm frequency
const DUST_DATA = [
  { month: 'Jan', days: 2 }, { month: 'Feb', days: 3 }, { month: 'Mar', days: 5 },
  { month: 'Apr', days: 8 }, { month: 'May', days: 10 }, { month: 'Jun', days: 9 },
  { month: 'Jul', days: 7 }, { month: 'Aug', days: 6 }, { month: 'Sep', days: 5 },
  { month: 'Oct', days: 3 }, { month: 'Nov', days: 2 }, { month: 'Dec', days: 2 },
];

const YEAR_COLORS: Record<string, string> = {
  '2021': '#4A8A8D',
  '2022': '#5A9A9D',
  '2023': '#6DB5B8',
  '2024': '#8CCACC',
  '2025': '#00E5AA',
  '2026': '#FDE047',
};

const TOOLTIP_STYLE = {
  contentStyle: {
    background: '#0D3B3E', border: '1px solid #1A4A4D',
    borderRadius: 8, color: 'white', fontSize: 11,
    fontFamily: 'Cairo, sans-serif',
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function EWSHistoricalAnalytics() {
  const [selectedTab, setSelectedTab] = useState<'precipitation' | 'temperature' | 'dust'>('precipitation');
  const { t } = useLanguage();

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsHistorical.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsHistorical.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={13} className="text-[#4A8A8D]" />
          <span className="text-[11px] text-[#4A8A8D]">Updated 07/04/2026 06:00 AST</span>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            icon: Droplets, label: 'Long-Term Annual Avg', value: '132', unit: 'mm/year', sub: '5-year baseline 2021–2025',
            color: '#00E5AA', trend: 'up',
          },
          {
            icon: Thermometer, label: 'Mean Annual Temperature', value: '30.6', unit: '°C', sub: '+0.4°C vs 2021',
            color: '#EF4444', trend: 'up',
          },
          {
            icon: Wind, label: 'Avg Annual Dust-Storm Days', value: '62', unit: 'days/year', sub: 'Highest: Apr–Jun',
            color: '#EAB308', trend: 'flat',
          },
          {
            icon: TrendingUp, label: 'Wettest Year on Record', value: '2025', unit: '181 mm total', sub: '+49 mm vs 5-yr avg',
            color: '#8CCACC', trend: 'up',
          },
        ].map(card => {
          const Icon = card.icon;
          const TrendIcon = card.trend === 'up' ? TrendingUp : card.trend === 'down' ? TrendingDown : Minus;
          return (
            <div key={card.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
              <div className="flex items-center justify-between mb-2">
                <Icon size={14} color={card.color} />
                <TrendIcon size={12} color={card.trend === 'up' ? '#00E5AA' : card.trend === 'down' ? '#EF4444' : '#5A9A9D'} />
              </div>
              <p className="text-[10px] text-[#4A8A8D] mb-1">{card.label}</p>
              <p className="font-bold font-mono" style={{ fontSize: 22, color: card.color, lineHeight: 1.1 }}>
                {card.value}
                <span className="text-sm ml-1" style={{ color: card.color + 'AA' }}>{card.unit.includes('/') || card.unit.includes('mm') ? '' : card.unit}</span>
              </p>
              <p className="text-[9px] text-[#4A7A7D] mt-0.5">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 p-1 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31', width: 'fit-content' }}>
        {[
          { id: 'precipitation', label: t.ewsHistorical.precipitation },
          { id: 'temperature', label: t.ewsHistorical.temperature },
          { id: 'dust', label: t.ewsHistorical.dust },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
            className="px-4 py-1.5 rounded-lg text-xs transition-all"
            style={{
              background: selectedTab === tab.id ? '#1A6B6E' : 'transparent',
              color: selectedTab === tab.id ? '#ffffff' : '#5A9A9D',
              fontFamily: 'Cairo, sans-serif',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── PRECIPITATION ── */}
      {selectedTab === 'precipitation' && (
        <div className="space-y-5">
          {/* Multi-year monthly overlay */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
              <div>
                <h3 className="text-white text-sm font-bold">Monthly Precipitation — Year-over-Year Comparison</h3>
                <p className="text-[10px] text-[#4A8A8D]">Average mm/month across all 10 municipalities</p>
              </div>
              <div className="flex gap-2">
                {YEARS.map(y => (
                  <div key={y} className="flex items-center gap-1">
                    <div className="w-6 h-1 rounded-full" style={{ background: YEAR_COLORS[String(y)] }} />
                    <span className="text-[9px]" style={{ color: YEAR_COLORS[String(y)] }}>{y}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4" style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MONTHLY_CHART} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                  <XAxis dataKey="month" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} unit=" mm" />
                  <Tooltip {...TOOLTIP_STYLE} />
                  {YEARS.map(y => (
                    <Line
                      key={y}
                      type="monotone"
                      dataKey={String(y)}
                      stroke={YEAR_COLORS[String(y)]}
                      strokeWidth={y === 2025 || y === 2026 ? 2.5 : 1.5}
                      dot={false}
                      strokeDasharray={y === 2026 ? '4 3' : undefined}
                      connectNulls={false}
                    />
                  ))}
                  <ReferenceLine y={11} stroke="#4A8A8D" strokeDasharray="3 3" label={{ value: 'LT Avg', fill: '#4A8A8D', fontSize: 9 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {/* Annual totals bar */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D]">
                <h3 className="text-white text-sm font-bold">Annual Precipitation Totals</h3>
                <p className="text-[10px] text-[#4A8A8D]">2026 = Jan–Apr YTD</p>
              </div>
              <div className="p-4" style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ANNUAL_PRECIP} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" vertical={false} />
                    <XAxis dataKey="year" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                    <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} unit=" mm" />
                    <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v} mm`, 'Total']} />
                    <ReferenceLine y={132} stroke="#00E5AA" strokeDasharray="4 3" label={{ value: '5yr avg', fill: '#00E5AA', fontSize: 9 }} />
                    <Bar dataKey="total" radius={[3, 3, 0, 0]} fill="#1A6B6E">
                      {ANNUAL_PRECIP.map((entry, i) => (
                        <rect key={i} fill={entry.year === '2025' ? '#00E5AA' : entry.year === '2026' ? '#FDE04760' : '#1A6B6E'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Year summary table */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D]">
                <h3 className="text-white text-sm font-bold">Annual Summary by Metric</h3>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                    {['Year', 'Total (mm)', 'Anomaly', 'Wettest Month', 'Max 24h'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left text-[#4A8A8D] font-medium text-[10px]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { year: '2021', total: 124, anomaly: -8,  wettest: 'Feb (31mm)', max24: '22mm' },
                    { year: '2022', total: 133, anomaly: +1,  wettest: 'Dec (31mm)', max24: '28mm' },
                    { year: '2023', total: 146, anomaly: +14, wettest: 'Jan (35mm)', max24: '31mm' },
                    { year: '2024', total: 125, anomaly: -7,  wettest: 'Feb (19mm)', max24: '17mm' },
                    { year: '2025', total: 181, anomaly: +49, wettest: 'Jan (41mm)', max24: '58mm' },
                    { year: '2026', total: 123, anomaly: null, wettest: 'Feb (42mm)', max24: '44mm', ytd: true },
                  ].map((row, i) => (
                    <tr key={row.year} className={`border-b border-[#1A4A4D]/40 ${i % 2 === 1 ? 'bg-[#0D3B3E]/30' : ''}`}>
                      <td className="px-3 py-2.5">
                        <span className="text-white font-bold">{row.year}</span>
                        {row.ytd && <span className="ml-1 text-[9px] text-[#FDE047] bg-[#FDE047]/10 px-1 rounded">YTD</span>}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[#8CCACC]">{row.total}</td>
                      <td className="px-3 py-2.5 font-mono">
                        {row.anomaly !== null ? (
                          <span style={{ color: row.anomaly > 0 ? '#22C55E' : '#EF4444' }}>
                            {row.anomaly > 0 ? '+' : ''}{row.anomaly}
                          </span>
                        ) : <span className="text-[#4A8A8D]">—</span>}
                      </td>
                      <td className="px-3 py-2.5 text-[#5A9A9D]">{row.wettest}</td>
                      <td className="px-3 py-2.5 text-[#5A9A9D]">{row.max24}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── TEMPERATURE ── */}
      {selectedTab === 'temperature' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Monthly Temperature Profile — Al Sharqiyah 5-Year Average</h3>
              <p className="text-[10px] text-[#4A8A8D]">Min / Average / Max °C across Eastern Province stations</p>
            </div>
            <div className="p-4" style={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TEMP_SEASONAL} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                  <XAxis dataKey="month" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} unit="°C" domain={[5, 55]} />
                  <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}°C`]} />
                  <Legend wrapperStyle={{ fontSize: 10, color: '#5A9A9D' }} />
                  <Line type="monotone" dataKey="max" name="Max" stroke="#EF4444" strokeWidth={2} dot={{ r: 2, fill: '#EF4444' }} />
                  <Line type="monotone" dataKey="avg" name="Average" stroke="#FDE047" strokeWidth={2.5} dot={{ r: 2.5, fill: '#FDE047' }} />
                  <Line type="monotone" dataKey="min" name="Min" stroke="#00E5AA" strokeWidth={2} dot={{ r: 2, fill: '#00E5AA' }} />
                  <ReferenceLine y={42} stroke="#EF444460" strokeDasharray="4 3" label={{ value: 'Heat Alert', fill: '#EF4444', fontSize: 9 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Record High', value: '48°C', sub: 'Al Ahsa — Jul 2023', color: '#EF4444' },
              { label: 'Record Low', value: '7°C', sub: 'Hafr Al-Batin — Jan 2022', color: '#00E5AA' },
              { label: 'Heat Days/Year', value: '94', sub: 'Days ≥ 42°C avg 2021–2025', color: '#EAB308' },
            ].map(s => (
              <div key={s.label} className="p-4 rounded-xl border border-[#1A4A4D] flex items-center gap-4" style={{ background: '#0A2E31' }}>
                <p className="text-3xl font-bold font-mono" style={{ color: s.color }}>{s.value}</p>
                <div>
                  <p className="text-[11px] text-white font-medium">{s.label}</p>
                  <p className="text-[10px] text-[#4A7A7D]">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DUST ── */}
      {selectedTab === 'dust' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Dust Storm Days by Month — 5-Year Average</h3>
              <p className="text-[10px] text-[#4A8A8D]">Avg days/month with visibility &lt; 1 km due to dust · 2021–2025</p>
            </div>
            <div className="p-4" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DUST_DATA} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} unit=" d" />
                  <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v} days`, 'Dust Events']} />
                  <Bar dataKey="days" name="Dust days" radius={[3, 3, 0, 0]} fill="#EAB308" opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Dust Season Risk Calendar</h3>
            </div>
            <div className="p-4 grid grid-cols-6 gap-2">
              {MONTHS.map((m, i) => {
                const days = DUST_DATA[i].days;
                const risk = days >= 8 ? 'high' : days >= 5 ? 'medium' : 'low';
                const bg = risk === 'high' ? '#EF4444' : risk === 'medium' ? '#EAB308' : '#1A6B6E';
                const label = risk === 'high' ? 'HIGH' : risk === 'medium' ? 'MOD' : 'LOW';
                return (
                  <div key={m} className="p-3 rounded-xl text-center border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                    <p className="text-[11px] text-[#8CCACC] font-medium">{m}</p>
                    <p className="text-lg font-bold font-mono my-1" style={{ color: bg }}>{days}</p>
                    <span className="text-[8px] px-1.5 py-0.5 rounded font-bold" style={{ background: bg + '25', color: bg }}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}