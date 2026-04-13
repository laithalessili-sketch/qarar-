import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { MUNICIPALITIES } from '../data/municipalities';
import { useLanguage } from '../context/LanguageContext';

const EQUIPMENT_DATA = MUNICIPALITIES.slice(0, 6).map(m => ({
  name: m.nameEn,
  nameAr: m.nameAr,
  pumps: Math.floor(Math.random() * 20) + 5,
  barriers: Math.floor(Math.random() * 50) + 20,
  vehicles: Math.floor(Math.random() * 30) + 10,
  generators: Math.floor(Math.random() * 25) + 8,
  availability: m.severity === 'high' || m.severity === 'very-high' ? Math.floor(Math.random() * 30) + 50 : Math.floor(Math.random() * 20) + 70,
}));

const HR_DATA = [
  { name: 'Dammam', onDuty: 85, total: 120, specializations: ['Flood Rescue: 28', 'Medical: 22', 'Engineering: 18', 'General: 37'] },
  { name: 'Al Qatif', onDuty: 62, total: 85, specializations: ['Flood Rescue: 20', 'Medical: 15', 'Engineering: 12', 'General: 30'] },
  { name: 'Al Jubail', onDuty: 54, total: 70, specializations: ['Industrial Safety: 18', 'Medical: 12', 'General: 24'] },
  { name: 'Ras Tanura', onDuty: 38, total: 45, specializations: ['Coastal Rescue: 14', 'Medical: 8', 'General: 16'] },
  { name: 'Hafr Al-Batin', onDuty: 42, total: 60, specializations: ['General: 30', 'Medical: 12'] },
  { name: 'Al Khobar', onDuty: 71, total: 90, specializations: ['Medical: 20', 'Engineering: 18', 'General: 33'] },
];

const GAP_DATA = [
  { resource: 'Flood Rescue Boats', required: 24, available: 18, gap: 6 },
  { resource: 'Pumping Trucks', required: 45, available: 38, gap: 7 },
  { resource: 'Civil Def. Staff', required: 480, available: 362, gap: 118 },
  { resource: 'Flood Barriers (m)', required: 2400, available: 1850, gap: 550 },
  { resource: 'Generators', required: 60, available: 54, gap: 6 },
  { resource: 'SAR Teams', required: 18, available: 14, gap: 4 },
];

export default function EWSResourceReadiness() {
  const { t } = useLanguage();
  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <div>
        <h2 className="text-white text-lg font-bold">{t.ewsResources.title}</h2>
        <p className="text-[#5A9A9D] text-sm">{t.ewsResources.subtitle}</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Personnel On-Duty', value: HR_DATA.reduce((s, h) => s + h.onDuty, 0), unit: '', color: '#1A6B6E' },
          { label: 'Equipment Availability', value: '78', unit: '%', color: '#EAB308' },
          { label: 'Flood Rescue Boats', value: '18', unit: '/ 24 required', color: '#EF4444' },
          { label: 'Mutual Aid Requests', value: '2', unit: 'pending', color: '#3B82F6' },
        ].map(card => (
          <div key={card.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
            <p className="text-[10px] text-[#4A8A8D] mb-1">{card.label}</p>
            <p className="text-2xl font-bold font-mono" style={{ color: card.color }}>{card.value}</p>
            <p className="text-[10px] text-[#4A7A7D]">{card.unit}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Equipment Table */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">Equipment & Vehicles by Municipality</h3>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
                {['Municipality', 'Pumps', 'Barriers', 'Vehicles', 'Generators', 'Avail %'].map(h => (
                  <th key={h} className="px-3 py-2.5 text-left text-[#4A8A8D] font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EQUIPMENT_DATA.map((m, i) => (
                <tr key={m.name} className={`border-b border-[#1A4A4D]/40 hover:bg-[#1A4A4D]/20 ${i % 2 === 1 ? 'bg-[#0D3B3E]/30' : ''}`}>
                  <td className="px-3 py-2.5">
                    <p className="text-white">{m.name}</p>
                    <p className="text-[9px] text-[#4A7A7D]">{m.nameAr}</p>
                  </td>
                  <td className="px-3 py-2.5 text-center text-[#8CCACC] font-mono">{m.pumps}</td>
                  <td className="px-3 py-2.5 text-center text-[#8CCACC] font-mono">{m.barriers}</td>
                  <td className="px-3 py-2.5 text-center text-[#8CCACC] font-mono">{m.vehicles}</td>
                  <td className="px-3 py-2.5 text-center text-[#8CCACC] font-mono">{m.generators}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${m.availability}%`,
                          background: m.availability >= 80 ? '#22C55E' : m.availability >= 60 ? '#EAB308' : '#EF4444'
                        }} />
                      </div>
                      <span className="text-[10px] font-mono" style={{ color: m.availability >= 80 ? '#22C55E' : m.availability >= 60 ? '#EAB308' : '#EF4444' }}>
                        {m.availability}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Human Resources */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">Human Resources — On-Duty Status</h3>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50">
            {HR_DATA.map(mun => (
              <div key={mun.name} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-white font-medium">{mun.name}</p>
                    </div>
                    <span className="text-xs font-bold text-[#00E5AA] font-mono">{mun.onDuty}/{mun.total}</span>
                    <span className="text-[10px] text-[#4A7A7D]">on duty</span>
                  </div>
                  <span className="text-[10px] text-[#4A7A7D]">{Math.round((mun.onDuty / mun.total) * 100)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden mb-2">
                  <div className="h-full rounded-full bg-[#1A6B6E]" style={{ width: `${(mun.onDuty / mun.total) * 100}%` }} />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {mun.specializations.map(s => (
                    <span key={s} className="text-[9px] text-[#4A8A8D] px-1.5 py-0.5 rounded" style={{ background: '#0D3B3E' }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Gap Analysis */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">Resource Gap Analysis — Required vs Available</h3>
          <p className="text-[10px] text-[#4A8A8D]">Based on Impact Assessment projections for Wednesday thunderstorm event</p>
        </div>
        <div className="p-4" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={GAP_DATA} layout="vertical" margin={{ top: 0, right: 60, left: 120, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
              <YAxis type="category" dataKey="resource" tick={{ fill: '#8CCACC', fontSize: 9 }} />
              <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
              <Bar key="bar-available" dataKey="available" name="Available" fill="#1A6B6E" radius={[0,2,2,0]} stackId="a" />
              <Bar key="bar-gap" dataKey="gap" name="Gap (deficit)" fill="#EF4444" radius={[0,2,2,0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}