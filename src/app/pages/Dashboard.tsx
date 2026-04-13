import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { SharqiyahMap } from '../components/SharqiyahMap';
import { useLanguage } from '../context/LanguageContext';

const TABS = ['Main Screen', 'Crisis Room A', 'Crisis Room B', 'Emergency Desk', 'ASA'];

const KPI_CARDS = [
  { label: 'Active Flood Incidents', value: '4', trend: '+2', up: true, icon: '🌊', sub: 'vs yesterday' },
  { label: 'Municipalities at Risk', value: '6', trend: 'of 10', up: false, icon: '📍', sub: 'medium or above' },
  { label: 'Alerts Issued Today', value: '5', trend: '+3', up: true, icon: '🔔', sub: 'vs yesterday' },
  { label: 'Personnel Deployed', value: '362', trend: '76%', up: false, icon: '👷', sub: 'of required 480' },
];

const HOURLY_DATA = [
  { hour: '00:00', incidents: 0, alerts: 0, rainfall: 0.0 },
  { hour: '03:00', incidents: 0, alerts: 0, rainfall: 0.0 },
  { hour: '06:00', incidents: 1, alerts: 1, rainfall: 0.2 },
  { hour: '07:00', incidents: 1, alerts: 0, rainfall: 0.4 },
  { hour: '08:00', incidents: 2, alerts: 2, rainfall: 0.8 },
  { hour: '09:00', incidents: 4, alerts: 3, rainfall: 1.2 },
  { hour: '10:00', incidents: 4, alerts: 1, rainfall: 0.9 },
  { hour: '11:00', incidents: 4, alerts: 0, rainfall: 0.6 },
  { hour: '12:00', incidents: 4, alerts: 1, rainfall: 0.5 },
];

const MUNI_RISK_DATA = [
  { name: 'Dammam', risk: 40, population: 1247 },
  { name: 'Al Qatif', risk: 65, population: 513 },
  { name: 'Jubail', risk: 40, population: 344 },
  { name: 'Ras Tanura', risk: 65, population: 82 },
  { name: 'Dhahran', risk: 40, population: 149 },
  { name: 'Khobar', risk: 40, population: 497 },
  { name: 'Al-Ahsa', risk: 15, population: 1134 },
  { name: 'Abqaiq', risk: 15, population: 78 },
  { name: 'Al Khafji', risk: 15, population: 54 },
  { name: 'Hafr Al-Batin', risk: 0, population: 212 },
];

const DRAINAGE_DATA = [
  { name: 'Al Qatif', capacity: 78, color: '#EF4444' },
  { name: 'Dammam', capacity: 72, color: '#EAB308' },
  { name: 'Ras Tanura', capacity: 70, color: '#EAB308' },
  { name: 'Khobar', capacity: 65, color: '#EAB308' },
  { name: 'Jubail', capacity: 61, color: '#EAB308' },
  { name: 'Dhahran', capacity: 52, color: '#22C55E' },
  { name: 'Abqaiq', capacity: 55, color: '#22C55E' },
  { name: 'Al-Ahsa', capacity: 45, color: '#22C55E' },
  { name: 'Hafr Al-Batin', capacity: 38, color: '#22C55E' },
  { name: 'Al Khafji', capacity: 42, color: '#22C55E' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Main Screen');
  const { t } = useLanguage();

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif', background: '#071A1C', minHeight: '100%' }}>
      {/* Tab bar */}
      <div className="flex items-center gap-0 border-b border-[#1A4A4D] -mx-5 px-5">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm transition-colors ${activeTab === tab ? 'text-[#00E5AA] border-b-2 border-[#00E5AA]' : 'text-[#5A9A9D] hover:text-white'}`}
            style={{ fontFamily: 'Cairo, sans-serif' }}>
            {tab}
          </button>
        ))}
        <button className="ms-auto text-xs text-[#4A7A7D] border border-[#1A4A4D] px-3 py-1.5 rounded hover:text-white transition-colors mb-2">
          {t.dashboard.editMode}
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {KPI_CARDS.map(card => (
          <div key={card.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] text-[#4A8A8D] mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-white" style={{ fontFamily: 'monospace' }}>{card.value}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className={`text-xs font-medium ${card.up ? 'text-red-400' : 'text-[#5A9A9D]'}`}>{card.trend}</span>
                  <span className="text-[10px] text-[#4A7A7D]">{card.sub}</span>
                </div>
              </div>
              <span className="text-2xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Incident & Alert Timeline */}
        <div className="col-span-2 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">{t.dashboard.incidentActivity}</h3>
            <p className="text-[10px] text-[#4A8A8D]">{t.dashboard.hourlyActivity}</p>
          </div>
          <div className="p-4" style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={HOURLY_DATA} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                <XAxis dataKey="hour" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                <Line type="monotone" dataKey="incidents" name="Incidents" stroke="#EF4444" strokeWidth={2} dot={{ r: 3, fill: '#EF4444' }} />
                <Line type="monotone" dataKey="alerts" name="Alerts" stroke="#EAB308" strokeWidth={2} dot={{ r: 3, fill: '#EAB308' }} />
                <Line type="monotone" dataKey="rainfall" name="Rainfall (mm/h)" stroke="#1A6B6E" strokeWidth={2} dot={{ r: 3, fill: '#1A6B6E' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31', height: 280 }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">{t.dashboard.riskMap}</h3>
          </div>
          <div className="h-[calc(100%-52px)]">
            <SharqiyahMap compact />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Drainage capacity */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">{t.dashboard.drainageCapacity}</h3>
            <p className="text-[10px] text-[#4A8A8D]">{t.dashboard.drainageDesc}</p>
          </div>
          <div className="p-4" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DRAINAGE_DATA} layout="vertical" margin={{ top: 0, right: 10, left: 50, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#8CCACC', fontSize: 9 }} />
                <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }}
                  formatter={(v: number) => [`${v}%`, 'Capacity']} />
                <Bar key="bar-capacity" dataKey="capacity" radius={[0,3,3,0]}>
                  {DRAINAGE_DATA.map((entry) => <Cell key={`cell-${entry.name}`} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Municipal Risk Score */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">{t.dashboard.riskScore}</h3>
          </div>
          <div className="p-4" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MUNI_RISK_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                <XAxis dataKey="name" tick={{ fill: '#5A9A9D', fontSize: 8 }} />
                <YAxis tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                <Bar key="bar-risk" dataKey="risk" name="Risk Score %" fill="#EF4444" radius={[2,2,0,0]} opacity={0.8} />
                <Bar key="bar-population" dataKey="population" name="Population (k)" fill="#1A6B6E" radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Weather trends */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">{t.dashboard.precipForecast}</h3>
          <p className="text-[10px] text-[#4A8A8D]">{t.dashboard.precipModel}</p>
        </div>
        <div className="p-4" style={{ height: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[
              { day: 'Mon 7/4', dammam: 4, qatif: 6, jubail: 5, 'ras-tanura': 8 },
              { day: 'Tue 8/4', dammam: 0, qatif: 0, jubail: 0, 'ras-tanura': 0 },
              { day: 'Wed 9/4', dammam: 18, qatif: 28, jubail: 22, 'ras-tanura': 35 },
              { day: 'Thu 10/4', dammam: 0, qatif: 0, jubail: 0, 'ras-tanura': 0 },
              { day: 'Fri 11/4', dammam: 0, qatif: 0, jubail: 0, 'ras-tanura': 0 },
            ]} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
              <XAxis dataKey="day" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
              <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
              <Area type="monotone" dataKey="dammam" name="Dammam" stroke="#1A6B6E" fill="#1A6B6E" fillOpacity={0.3} />
              <Area type="monotone" dataKey="qatif" name="Al Qatif" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} />
              <Area type="monotone" dataKey="jubail" name="Jubail" stroke="#EAB308" fill="#EAB308" fillOpacity={0.3} />
              <Area type="monotone" dataKey="ras-tanura" name="Ras Tanura" stroke="#7F1D1D" fill="#7F1D1D" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}