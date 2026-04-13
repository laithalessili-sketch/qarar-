import { useState } from 'react';
import { Download, School, Building2, Plane } from 'lucide-react';
import { MUNICIPALITIES, SEVERITY_BG, SEVERITY_LABEL } from '../data/municipalities';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const IMPACT_DATA = MUNICIPALITIES.map(m => ({
  ...m,
  populationAffected: Math.round(m.population * (m.severity === 'very-high' ? 0.8 : m.severity === 'high' ? 0.5 : m.severity === 'medium' ? 0.2 : m.severity === 'low' ? 0.05 : 0)),
  vulnerableAffected: Math.round(m.population * 0.18 * (m.severity === 'very-high' ? 0.8 : m.severity === 'high' ? 0.5 : m.severity === 'medium' ? 0.1 : 0)),
  infrastructureScore: m.severity === 'very-high' ? 88 : m.severity === 'high' ? 65 : m.severity === 'medium' ? 40 : m.severity === 'low' ? 15 : 5,
}));

const TOTAL_AFFECTED = IMPACT_DATA.reduce((s, m) => s + m.populationAffected, 0);
const TOTAL_VULNERABLE = IMPACT_DATA.reduce((s, m) => s + m.vulnerableAffected, 0);

const RESOURCES = [
  { type: 'Flood Rescue Boats', category: 'Vehicles', required: 24, available: 18, unit: 'units' },
  { type: 'Water Pumping Trucks', category: 'Vehicles', required: 45, available: 38, unit: 'units' },
  { type: 'Emergency Generators', category: 'Equipment', required: 60, available: 54, unit: 'units' },
  { type: 'Temporary Flood Barriers', category: 'Equipment', required: 2400, available: 1850, unit: 'meters' },
  { type: 'Civil Defense Personnel', category: 'Personnel', required: 480, available: 362, unit: 'staff' },
  { type: 'Medical Emergency Teams', category: 'Personnel', required: 32, available: 28, unit: 'teams' },
  { type: 'Search & Rescue Teams', category: 'Personnel', required: 18, available: 14, unit: 'teams' },
  { type: 'Water Tankers', category: 'Vehicles', required: 30, available: 30, unit: 'units' },
];

export default function EWSImpactAssessment() {
  const [selectedMuni, setSelectedMuni] = useState('All');
  const { t } = useLanguage();
  const displayData = selectedMuni === 'All' ? IMPACT_DATA : IMPACT_DATA.filter(m => m.nameEn === selectedMuni);

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsImpact.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsImpact.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={selectedMuni} onChange={e => setSelectedMuni(e.target.value)}
            className="px-3 py-2 rounded-lg text-xs text-[#8CCACC] border border-[#1A4A4D] bg-[#0A2E31] outline-none">
            <option>All</option>
            {MUNICIPALITIES.map(m => <option key={m.id}>{m.nameEn}</option>)}
          </select>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#5A9A9D] border border-[#1A4A4D] hover:text-white transition-colors">
            <Download size={13} />Export Report
          </button>
        </div>
      </div>

      {/* Population Exposure */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Population Affected', value: TOTAL_AFFECTED.toLocaleString(), icon: '👥', color: '#EF4444' },
          { label: 'Vulnerable Population', value: TOTAL_VULNERABLE.toLocaleString(), sub: 'Elderly & children', icon: '🏠', color: '#EAB308' },
          { label: 'Municipalities at Risk', value: MUNICIPALITIES.filter(m => m.severity !== 'none').length, sub: 'High/Medium/Low', icon: '📍', color: '#1A6B6E' },
          { label: 'Overall Risk Score', value: '67/100', sub: 'HIGH', icon: '⚠️', color: '#EF4444' },
        ].map(card => (
          <div key={card.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] text-[#4A8A8D] mb-1">{card.label}</p>
                <p className="text-2xl font-bold" style={{ color: card.color, fontFamily: 'monospace' }}>{card.value}</p>
                {card.sub && <p className="text-[10px] text-[#4A7A7D] mt-0.5">{card.sub}</p>}
              </div>
              <span className="text-2xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Infrastructure Risk by Municipality */}
        <div className="col-span-2 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">Infrastructure Risk Scoring by Municipality</h3>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50">
            {displayData.map(m => (
              <div key={m.id} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-32 shrink-0">
                    <p className="text-xs text-white font-medium">{m.nameEn}</p>
                    <p className="text-[10px] text-[#4A8A8D]">{m.nameAr}</p>
                  </div>
                  <div className="flex gap-3 flex-1">
                    {[
                      { icon: School, count: m.keyFacilities.schools, label: 'Schools' },
                      { icon: Building2, count: m.keyFacilities.hospitals, label: 'Hospitals' },
                      { icon: Plane, count: m.keyFacilities.airports, label: 'Airports' },
                      { icon: Building2, count: m.keyFacilities.roads, label: 'Roads (km)' },
                    ].map(({ icon: Icon, count, label }) => (
                      <div key={label} className="flex items-center gap-1 text-[10px] text-[#5A9A9D]">
                        <Icon size={11} />
                        <span>{count}</span>
                      </div>
                    ))}
                  </div>
                  <div className="w-28">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-[#4A8A8D]">Risk Score</span>
                      <span className="text-[10px] font-bold" style={{ color: m.infrastructureScore > 70 ? '#EF4444' : m.infrastructureScore > 40 ? '#EAB308' : '#22C55E' }}>
                        {m.infrastructureScore}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{
                        width: `${m.infrastructureScore}%`,
                        background: m.infrastructureScore > 70 ? '#EF4444' : m.infrastructureScore > 40 ? '#EAB308' : '#22C55E',
                      }} />
                    </div>
                  </div>
                  <div className="w-28 text-right">
                    <p className="text-xs text-[#4A8A8D]">Pop. Affected</p>
                    <p className="text-xs text-white font-mono">{m.populationAffected.toLocaleString()}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded border shrink-0 ${SEVERITY_BG[m.severity]}`}>
                    {SEVERITY_LABEL[m.severity]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Requirements */}
        <div className="space-y-4">
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Resource Requirements</h3>
              <p className="text-[10px] text-[#4A8A8D]">Required vs Available</p>
            </div>
            <div className="divide-y divide-[#1A4A4D]/50">
              {RESOURCES.map(r => {
                const pct = Math.round((r.available / r.required) * 100);
                const gap = r.required - r.available;
                return (
                  <div key={r.type} className="px-4 py-3">
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <p className="text-[11px] text-white">{r.type}</p>
                        <p className="text-[9px] text-[#4A7A7D]">{r.category} · {r.required} {r.unit} required</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold" style={{ color: pct >= 90 ? '#22C55E' : pct >= 70 ? '#EAB308' : '#EF4444' }}>
                          {r.available}/{r.required}
                        </p>
                        {gap > 0 && <p className="text-[9px] text-red-400">Gap: {gap}</p>}
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{
                        width: `${Math.min(pct, 100)}%`,
                        background: pct >= 90 ? '#22C55E' : pct >= 70 ? '#EAB308' : '#EF4444',
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Municipality comparison bar chart */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">Population at Risk — Municipality Comparison</h3>
        </div>
        <div className="p-4" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={IMPACT_DATA.filter(m => m.populationAffected > 0)} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
              <XAxis dataKey="nameEn" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
              <YAxis tick={{ fill: '#5A9A9D', fontSize: 9 }} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
              <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }}
                formatter={(val: number) => [val.toLocaleString(), 'Population Affected']} />
              <Bar dataKey="populationAffected" radius={[3,3,0,0]}>
                {IMPACT_DATA.filter(m => m.populationAffected > 0).map(m => (
                  <Cell key={m.id} fill={m.severity === 'very-high' ? '#7F1D1D' : m.severity === 'high' ? '#EF4444' : m.severity === 'medium' ? '#EAB308' : '#22C55E'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}