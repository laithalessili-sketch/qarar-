import { useState } from 'react';
import {
  Wind, Droplets, Thermometer, Gauge, Leaf, Factory,
  CloudRain, TrendingUp, AlertCircle, Eye,
} from 'lucide-react';
import { MUNICIPALITIES } from '../data/municipalities';
import { SharqiyahMap } from '../components/SharqiyahMap';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area,
} from 'recharts';

// ─── Mock Data ──────────────────────────────────────────────────────────────

const ENV_HEALTH_DATA = [
  { subject: 'Water', value: 49 },
  { subject: 'Air', value: 90 },
  { subject: 'Soil', value: 58 },
  { subject: 'Gas', value: 54 },
  { subject: 'Waste', value: 98 },
  { subject: 'Noise', value: 10 },
];

const DISTRICT_HEALTH = [
  { name: 'Central', nameAr: 'المنطقة الوسطى', pct: 96, color: '#22c55e' },
  { name: 'South West', nameAr: 'الجنوب الغربي', pct: 89, color: '#22c55e' },
  { name: 'South East', nameAr: 'الجنوب الشرقي', pct: 81, color: '#eab308' },
  { name: 'North West', nameAr: 'الشمال الغربي', pct: 35, color: '#ef4444' },
  { name: 'North East', nameAr: 'الشمال الشرقي', pct: 20, color: '#ef4444' },
];

const CO2_DATA = [
  { name: 'Dammam', Vehicles: 380, Buildings: 220, Tech: 90, Manufacturing: 180, Other: 50 },
  { name: 'Al Jubail', Vehicles: 120, Buildings: 180, Tech: 250, Manufacturing: 420, Other: 80 },
  { name: 'Al Qatif', Vehicles: 280, Buildings: 160, Tech: 60, Manufacturing: 80, Other: 40 },
  { name: 'Al Khobar', Vehicles: 320, Buildings: 200, Tech: 110, Manufacturing: 60, Other: 30 },
  { name: 'Dhahran', Vehicles: 150, Buildings: 140, Tech: 180, Manufacturing: 40, Other: 20 },
];

const WATER_DATA = [
  { name: 'Dammam', value: 145 },
  { name: 'Al Jubail', value: 98 },
  { name: 'Al Qatif', value: 72 },
  { name: 'Al Khobar', value: 110 },
  { name: 'Dhahran', value: 55 },
];

const RAIN_FORECAST = [
  { time: '06:00', value: 2 },
  { time: '09:00', value: 5 },
  { time: '12:00', value: 10 },
  { time: '15:00', value: 8 },
  { time: '18:00', value: 12 },
  { time: 'Now', value: 12 },
];

const AQI_DISTRICTS = [
  { name: 'Central', aqi: 35, status: 'Excellent', color: '#22c55e' },
  { name: 'North East', aqi: 49, status: 'Moderate', color: '#eab308' },
  { name: 'North West', aqi: 25, status: 'Excellent', color: '#22c55e' },
  { name: 'South East', aqi: 61, status: 'Fair', color: '#f97316' },
  { name: 'South West', aqi: 70, status: 'Poor', color: '#ef4444' },
];

const POLLUTANT_DATA = [
  { name: 'PM₂.₅', value: 45 },
  { name: 'PM₁₀', value: 82 },
  { name: 'NO', value: 120 },
  { name: 'NO₂', value: 95 },
  { name: 'O₃', value: 68 },
];

const TOOLTIP_STYLE = { background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 };

// ─── Sub-components ─────────────────────────────────────────────────────────

function KpiMini({ icon: Icon, value, unit, label }: { icon: React.ElementType; value: string; unit: string; label: string }) {
  return (
    <div className="rounded-lg p-3 border border-[#1A4A4D] flex-1" style={{ background: '#0A2E31' }}>
      <Icon size={14} className="text-[#4A8A8D] mb-1" />
      <p className="text-white text-lg font-black" style={{ fontFamily: 'monospace' }}>
        {value}<span className="text-[10px] text-[#5A9A9D] ml-0.5">{unit}</span>
      </p>
      <p className="text-[9px] text-[#3A6A6D]">{label}</p>
    </div>
  );
}

function AqiGauge({ value }: { value: number }) {
  const pct = Math.min(value / 100, 1);
  const angle = -90 + pct * 180;
  const r = 36;
  const cx = 50, cy = 50;
  const endX = cx + r * Math.cos((angle * Math.PI) / 180);
  const endY = cy + r * Math.sin((angle * Math.PI) / 180);
  const largeArc = pct > 0.5 ? 1 : 0;

  return (
    <svg viewBox="0 0 100 65" className="w-20 h-14">
      {/* Background arc */}
      <path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none" stroke="#1A4A4D" strokeWidth={6} strokeLinecap="round"
      />
      {/* Value arc */}
      <path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 ${largeArc} 1 ${endX} ${endY}`}
        fill="none" stroke={value <= 50 ? '#22c55e' : value <= 100 ? '#eab308' : '#ef4444'} strokeWidth={6} strokeLinecap="round"
      />
      <text x={cx} y={cy - 4} textAnchor="middle" className="text-white" fontSize={16} fontWeight={900} fill="white">{value}</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fontSize={7} fill="#5A9A9D">AQI</text>
    </svg>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function EnvironmentalMonitoringCenter() {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string | undefined>();
  const [activeTab, setActiveTab] = useState<'City' | 'District' | 'Street' | 'Building'>('City');

  return (
    <div className="relative h-full overflow-hidden" style={{ background: '#071A1C', fontFamily: 'Cairo, sans-serif' }}>

      {/* ── FULLSCREEN MAP ── */}
      <div className="absolute inset-0 z-0">
        <SharqiyahMap
          onMunicipalityClick={(m) => setSelectedMunicipality(m.id)}
          selectedId={selectedMunicipality}
        />
      </div>

      {/* ── TOP CENTER TABS ── */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-2 rounded-xl border border-[#1A4A4D] backdrop-blur-md" style={{ background: 'rgba(10,46,49,0.75)' }}>
        {(['City', 'District', 'Street', 'Building'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-xs px-3 py-1 rounded-md transition ${
              activeTab === tab
                ? 'bg-[#00E5AA]/15 text-[#00E5AA] border border-[#00E5AA]/30'
                : 'text-[#5A9A9D] hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── MAP CONTROLS (bottom-right) ── */}
      <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-1">
        <button className="w-9 h-9 rounded-lg border border-[#1A4A4D] flex items-center justify-center text-[#5A9A9D] hover:text-white transition backdrop-blur-md" style={{ background: 'rgba(10,46,49,0.75)' }}>+</button>
        <button className="w-9 h-9 rounded-lg border border-[#1A4A4D] flex items-center justify-center text-[#5A9A9D] hover:text-white transition backdrop-blur-md" style={{ background: 'rgba(10,46,49,0.75)' }}>−</button>
        <button className="w-9 h-9 rounded-lg border border-[#1A4A4D] flex items-center justify-center text-[10px] font-bold text-[#5A9A9D] hover:text-white transition backdrop-blur-md" style={{ background: 'rgba(10,46,49,0.75)' }}>2D</button>
      </div>

      {/* ── FLOATING LEFT PANEL ── */}
      <div className="absolute top-4 left-4 bottom-4 w-[340px] z-10 overflow-y-auto space-y-4 p-1" style={{ scrollbarWidth: 'thin' }}>
        <div className="space-y-4">

          {/* Environmental Health */}
          <div>
            <h3 className="text-white text-sm font-bold mb-3">Environmental Health</h3>
            <div className="rounded-xl border border-[#1A4A4D] p-3" style={{ background: '#0A2E31' }}>
              <div className="flex items-start gap-4">
                <div>
                  <p className="text-white text-2xl font-black" style={{ fontFamily: 'monospace' }}>92%</p>
                  <p className="text-[10px] text-[#5A9A9D]">Total Health</p>
                  <div className="mt-2 space-y-1.5">
                    {DISTRICT_HEALTH.map(d => (
                      <div key={d.name} className="flex items-center gap-2 text-[10px]">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: d.color }} />
                        <span className="text-[#8AACAD] w-16">{d.name}</span>
                        <span className="text-white font-bold">{d.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-[140px] h-[130px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={ENV_HEALTH_DATA} cx="50%" cy="50%" outerRadius="70%">
                      <PolarGrid stroke="#1A4A4D" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#5A9A9D', fontSize: 8 }} />
                      <Radar dataKey="value" stroke="#00E5AA" fill="#00E5AA" fillOpacity={0.18} strokeWidth={1.5} />
                      <Tooltip contentStyle={TOOLTIP_STYLE} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* CO2 Emissions */}
          <div>
            <h3 className="text-white text-sm font-bold mb-2 flex items-center gap-2">
              <Factory size={13} className="text-[#5A9A9D]" />
              CO₂ Emissions
            </h3>
            <div className="rounded-xl border border-[#1A4A4D] p-3" style={{ background: '#0A2E31' }}>
              <p className="text-white text-xl font-black mb-1" style={{ fontFamily: 'monospace' }}>
                122,7 Gg<span className="text-[10px] text-[#5A9A9D] ml-1">CO₂e</span>
              </p>
              <div className="flex gap-3 mb-2 flex-wrap">
                {['Vehicles', 'Buildings', 'Tech', 'Manufacturing', 'Other'].map((cat, i) => (
                  <div key={cat} className="flex items-center gap-1 text-[8px] text-[#5A9A9D]">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: ['#00E5AA', '#3b82f6', '#a78bfa', '#f59e0b', '#6b7280'][i] }} />
                    {cat}
                  </div>
                ))}
              </div>
              <div className="h-[120px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CO2_DATA} barSize={12}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                    <XAxis dataKey="name" tick={{ fill: '#5A9A9D', fontSize: 8 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#5A9A9D', fontSize: 8 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar dataKey="Vehicles" stackId="a" fill="#00E5AA" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="Buildings" stackId="a" fill="#3b82f6" />
                    <Bar dataKey="Tech" stackId="a" fill="#a78bfa" />
                    <Bar dataKey="Manufacturing" stackId="a" fill="#f59e0b" />
                    <Bar dataKey="Other" stackId="a" fill="#6b7280" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Water Consumption */}
          <div>
            <h3 className="text-white text-sm font-bold mb-2 flex items-center gap-2">
              <Droplets size={13} className="text-[#5A9A9D]" />
              Water Consumption
            </h3>
            <div className="rounded-xl border border-[#1A4A4D] p-3" style={{ background: '#0A2E31' }}>
              <p className="text-white text-xl font-black mb-1" style={{ fontFamily: 'monospace' }}>
                320k<span className="text-[10px] text-[#5A9A9D] ml-1">m³</span>
              </p>
              <div className="h-[100px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={WATER_DATA} barSize={16}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                    <XAxis dataKey="name" tick={{ fill: '#5A9A9D', fontSize: 8 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#5A9A9D', fontSize: 8 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-3 mt-2 pt-2 border-t border-[#1A4A4D]">
                {[
                  { label: 'Domestic', value: '12k m³', pct: '30%', color: '#3b82f6' },
                  { label: 'Industrial', value: '14k m³', pct: '36%', color: '#a78bfa' },
                  { label: 'Irrigation', value: '25k m³', pct: '33%', color: '#ef4444' },
                ].map(w => (
                  <div key={w.label} className="flex-1 text-center">
                    <p className="text-white text-xs font-bold" style={{ fontFamily: 'monospace' }}>{w.value}</p>
                    <p className="text-[8px] text-[#3A6A6D]">{w.pct}</p>
                    <div className="flex items-center justify-center gap-1 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: w.color }} />
                      <span className="text-[8px] text-[#5A9A9D]">{w.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FLOATING RIGHT PANEL ── */}
      <div className="absolute top-4 right-4 bottom-4 w-[340px] z-10 overflow-y-auto p-1" style={{ scrollbarWidth: 'thin' }}>
        <div className="space-y-4">

          {/* Precipitation */}
          <div>
            <h3 className="text-white text-sm font-bold mb-2">Precipitation</h3>
            <div className="flex gap-2">
              <KpiMini icon={Wind} value="5" unit="ft/sec" label="Wind speed" />
              <KpiMini icon={Droplets} value="65" unit="%" label="Humidity" />
              <KpiMini icon={Gauge} value="1.010" unit="hPa" label="Pressure" />
            </div>
          </div>

          {/* Rain Forecast */}
          <div>
            <h3 className="text-white text-sm font-bold mb-2">Rain Forecast</h3>
            <div className="rounded-xl border border-[#1A4A4D] p-3" style={{ background: '#0A2E31' }}>
              <p className="text-white text-2xl font-black mb-2" style={{ fontFamily: 'monospace' }}>
                12<span className="text-[10px] text-[#5A9A9D] ml-1">mm³/h</span>
              </p>
              <div className="h-[80px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={RAIN_FORECAST}>
                    <defs>
                      <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00E5AA" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#00E5AA" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" tick={{ fill: '#5A9A9D', fontSize: 8 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Area type="monotone" dataKey="value" stroke="#00E5AA" fill="url(#rainGrad)" strokeWidth={2} dot={{ r: 2, fill: '#00E5AA' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Air Quality */}
          <div>
            <h3 className="text-white text-sm font-bold mb-2">Air Quality</h3>
            <div className="rounded-xl border border-[#1A4A4D] p-3" style={{ background: '#0A2E31' }}>
              <div className="flex items-start gap-3 mb-3">
                <AqiGauge value={49} />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[#eab308]" />
                    <span className="text-white text-xs font-bold">Moderate</span>
                  </div>
                  <p className="text-[9px] text-[#5A9A9D] leading-relaxed">
                    The air quality is generally acceptable for most individuals. However, sensitive groups may experience minor to moderate symptoms from long-term exposure.
                  </p>
                </div>
              </div>

              {/* District AQI table */}
              <div className="border-t border-[#1A4A4D] pt-2">
                <div className="grid grid-cols-3 gap-1 text-[8px] text-[#4A8A8D] uppercase tracking-wider mb-1 px-1">
                  <span>District</span>
                  <span className="text-center">AQI</span>
                  <span className="text-right">Status</span>
                </div>
                {AQI_DISTRICTS.map(d => (
                  <div key={d.name} className="grid grid-cols-3 gap-1 text-[10px] py-1 px-1 rounded hover:bg-[#0D3B3E] transition">
                    <span className="text-[#8AACAD]">{d.name}</span>
                    <span className="text-white font-bold text-center">{d.aqi}</span>
                    <span className="text-right flex items-center justify-end gap-1">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: d.color }} />
                      <span style={{ color: d.color }}>{d.status}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pollutants */}
          <div>
            <h3 className="text-white text-sm font-bold mb-2 flex items-center gap-2">
              <Eye size={13} className="text-[#5A9A9D]" />
              Pollutants
            </h3>
            <div className="rounded-xl border border-[#1A4A4D] p-3" style={{ background: '#0A2E31' }}>
              <div className="h-[100px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={POLLUTANT_DATA} barSize={20}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                    <XAxis dataKey="name" tick={{ fill: '#5A9A9D', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#5A9A9D', fontSize: 8 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar dataKey="value" fill="#a78bfa" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
