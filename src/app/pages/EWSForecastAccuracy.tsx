import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts';
import { CheckCircle, AlertCircle, TrendingUp, Activity } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';

// ─── Data ────────────────────────────────────────────────────────────────────

const MODELS = [
  {
    id: 'ARDME1', name: 'ARDME1', fullName: 'Arabian Regional Dynamic Model — 1 km',
    rmse: 0.82, mae: 0.61, bias: -0.08, skill: 78, status: 'operational',
    color: '#00E5AA', description: 'High-res regional NWP · Primary operational model',
  },
  {
    id: 'ARDME2', name: 'ARDME2', fullName: 'Arabian Regional Dynamic Model — 3 km',
    rmse: 1.14, mae: 0.89, bias: +0.12, skill: 71, status: 'operational',
    color: '#8CCACC', description: '3 km resolution ensemble · Secondary operational',
  },
  {
    id: 'EC25', name: 'EC-IFS', fullName: 'ECMWF IFS 25 km Global',
    rmse: 1.38, mae: 1.01, bias: -0.19, skill: 65, status: 'advisory',
    color: '#6DB5B8', description: 'ECMWF global model · Synoptic-scale guidance',
  },
  {
    id: 'GFS', name: 'GFS', fullName: 'NCEP Global Forecast System 28 km',
    rmse: 1.72, mae: 1.31, bias: +0.27, skill: 58, status: 'advisory',
    color: '#5A9A9D', description: 'NOAA GFS · Back-up guidance',
  },
  {
    id: 'ICON', name: 'ICON', fullName: 'DWD ICON 13 km',
    rmse: 1.21, mae: 0.95, bias: -0.06, skill: 69, status: 'advisory',
    color: '#4A8A8D', description: 'DWD global ICON · Wind & temp specialist',
  },
];

// Last 10 days: forecast vs actual precipitation (ARDME1)
const LAST10 = [
  { date: '28/03', actual: 0.0, ardme1: 0.1, gfs: 0.2, icon: 0.0 },
  { date: '29/03', actual: 0.2, ardme1: 0.3, gfs: 0.0, icon: 0.4 },
  { date: '30/03', actual: 1.8, ardme1: 1.5, gfs: 2.1, icon: 1.9 },
  { date: '31/03', actual: 3.2, ardme1: 2.9, gfs: 1.8, icon: 3.4 },
  { date: '01/04', actual: 0.9, ardme1: 1.1, gfs: 1.4, icon: 0.7 },
  { date: '02/04', actual: 0.0, ardme1: 0.2, gfs: 0.3, icon: 0.1 },
  { date: '03/04', actual: 0.0, ardme1: 0.0, gfs: 0.1, icon: 0.0 },
  { date: '04/04', actual: 0.4, ardme1: 0.5, gfs: 0.8, icon: 0.3 },
  { date: '05/04', actual: 1.2, ardme1: 1.4, gfs: 0.9, icon: 1.6 },
  { date: '06/04', actual: 2.1, ardme1: 1.8, gfs: 2.4, icon: 1.7 },
];

// 7-day skill score trend
const SKILL_TREND = [
  { date: '01/04', ARDME1: 78, EC_IFS: 65, GFS: 57, ICON: 70 },
  { date: '02/04', ARDME1: 75, EC_IFS: 63, GFS: 55, ICON: 67 },
  { date: '03/04', ARDME1: 80, EC_IFS: 68, GFS: 60, ICON: 72 },
  { date: '04/04', ARDME1: 77, EC_IFS: 64, GFS: 56, ICON: 69 },
  { date: '05/04', ARDME1: 82, EC_IFS: 70, GFS: 62, ICON: 74 },
  { date: '06/04', ARDME1: 79, EC_IFS: 66, GFS: 59, ICON: 71 },
  { date: '07/04', ARDME1: 78, EC_IFS: 65, GFS: 58, ICON: 69 },
];

// RMSE comparison data for bar chart
const RMSE_DATA = MODELS.map(m => ({ name: m.name, RMSE: m.rmse, MAE: m.mae }));

const TOOLTIP_STYLE = {
  contentStyle: {
    background: '#0D3B3E', border: '1px solid #1A4A4D',
    borderRadius: 8, color: 'white', fontSize: 11,
    fontFamily: 'Cairo, sans-serif',
  },
};

export default function EWSForecastAccuracy() {
  const [selectedModel, setSelectedModel] = useState('ARDME1');
  const { t } = useLanguage();
  const activeModel = MODELS.find(m => m.id === selectedModel)!;

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsForecastAccuracy.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsForecastAccuracy.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
          <Activity size={12} className="text-[#00E5AA]" />
          <span className="text-[11px] text-[#00E5AA]">Auto-verification active</span>
        </div>
      </div>

      {/* Model cards */}
      <div className="grid grid-cols-5 gap-3">
        {MODELS.map(m => (
          <button
            key={m.id}
            onClick={() => setSelectedModel(m.id)}
            className="p-3 rounded-xl border text-left transition-all"
            style={{
              background: selectedModel === m.id ? 'rgba(26,107,110,0.35)' : '#0A2E31',
              borderColor: selectedModel === m.id ? m.color : '#1A4A4D',
              fontFamily: 'Cairo, sans-serif',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold" style={{ color: m.color }}>{m.name}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded" style={{
                background: m.status === 'operational' ? '#00E5AA20' : '#5A9A9D20',
                color: m.status === 'operational' ? '#00E5AA' : '#5A9A9D',
              }}>
                {m.status === 'operational' ? 'OPER' : 'ADV'}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-[9px] text-[#4A8A8D]">Skill Score</span>
                <span className="text-[10px] font-bold font-mono" style={{ color: m.color }}>{m.skill}%</span>
              </div>
              <div className="h-1 rounded-full bg-[#1A4A4D] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${m.skill}%`, background: m.color }} />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[9px] text-[#4A8A8D]">RMSE</span>
                <span className="text-[9px] font-mono text-[#8CCACC]">{m.rmse}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Selected model detail */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full" style={{ background: activeModel.color }} />
            <div>
              <h3 className="text-white text-sm font-bold">{activeModel.fullName}</h3>
              <p className="text-[10px] text-[#4A8A8D]">{activeModel.description}</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'RMSE', value: activeModel.rmse, unit: 'mm/h', good: activeModel.rmse < 1.0 },
              { label: 'MAE', value: activeModel.mae, unit: 'mm/h', good: activeModel.mae < 0.8 },
              { label: 'Bias', value: activeModel.bias > 0 ? `+${activeModel.bias}` : activeModel.bias, unit: 'mm/h', good: Math.abs(activeModel.bias) < 0.1 },
              { label: 'Skill Score', value: `${activeModel.skill}%`, unit: '', good: activeModel.skill >= 75 },
            ].map(stat => (
              <div key={stat.label} className="text-right">
                <p className="text-[10px] text-[#4A8A8D]">{stat.label}</p>
                <p className="text-sm font-bold font-mono flex items-center justify-end gap-1"
                  style={{ color: stat.good ? '#00E5AA' : '#EAB308' }}>
                  {stat.good
                    ? <CheckCircle size={10} color="#00E5AA" />
                    : <AlertCircle size={10} color="#EAB308" />}
                  {stat.value} <span className="text-[9px] opacity-60">{stat.unit}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Forecast vs Actual chart */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">Forecast vs Actual Precipitation — Last 10 Days</h3>
            <p className="text-[10px] text-[#4A8A8D]">Al Sharqiyah area-averaged precipitation (mm/h)</p>
          </div>
          <div className="p-4" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={LAST10} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                <XAxis dataKey="date" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                <YAxis tick={{ fill: '#5A9A9D', fontSize: 9 }} unit=" mm" />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v} mm/h`]} />
                <Legend wrapperStyle={{ fontSize: 9, color: '#5A9A9D' }} />
                <Line type="monotone" dataKey="actual" name="Observed" stroke="#ffffff" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="ardme1" name="ARDME1" stroke="#00E5AA" strokeWidth={2} dot={false} strokeDasharray="5 2" />
                <Line type="monotone" dataKey="gfs" name="GFS" stroke="#5A9A9D" strokeWidth={1.5} dot={false} strokeDasharray="3 3" />
                <Line type="monotone" dataKey="icon" name="ICON" stroke="#8CCACC" strokeWidth={1.5} dot={false} strokeDasharray="2 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RMSE / MAE comparison bar */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">RMSE & MAE — Model Comparison</h3>
            <p className="text-[10px] text-[#4A8A8D]">Lower is better · Verification period 01–07 Apr 2026</p>
          </div>
          <div className="p-4" style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RMSE_DATA} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} domain={[0, 2]} />
                <Tooltip {...TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize: 9, color: '#5A9A9D' }} />
                <Bar dataKey="RMSE" name="RMSE" fill="#1A6B6E" radius={[3, 3, 0, 0]} />
                <Bar dataKey="MAE" name="MAE" fill="#00E5AA" radius={[3, 3, 0, 0]} opacity={0.7} />
                <ReferenceLine y={1.0} stroke="#EAB308" strokeDasharray="4 3"
                  label={{ value: 'Target', fill: '#EAB308', fontSize: 9 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 7-day skill trend */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">7-Day Skill Score Trend — All Models</h3>
          <p className="text-[10px] text-[#4A8A8D]">Equitable threat score (%) · Higher is better · Precipitation threshold 0.5 mm/h</p>
        </div>
        <div className="p-4" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SKILL_TREND} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
              <XAxis dataKey="date" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
              <YAxis tick={{ fill: '#5A9A9D', fontSize: 10 }} unit="%" domain={[50, 90]} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`, '']} />
              <Legend wrapperStyle={{ fontSize: 9, color: '#5A9A9D' }} />
              <ReferenceLine y={70} stroke="#4A8A8D" strokeDasharray="4 3"
                label={{ value: 'Acceptance', fill: '#4A8A8D', fontSize: 9 }} />
              <Line type="monotone" dataKey="ARDME1" stroke="#00E5AA" strokeWidth={2.5} dot={{ r: 2 }} />
              <Line type="monotone" dataKey="EC_IFS" name="EC-IFS" stroke="#8CCACC" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="GFS" stroke="#5A9A9D" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="ICON" stroke="#6DB5B8" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}