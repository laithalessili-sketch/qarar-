import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../context/LanguageContext';
import {
  Zap, Map, Activity, Brain, Shield, Megaphone, FileText,
  Wind, Droplets, Thermometer, Eye, ChevronRight,
  AlertTriangle, Clock, TrendingUp, TrendingDown, Minus,
  Radio, Layers, ArrowRight, RefreshCw, Target, Waves,
} from 'lucide-react';
import { MUNICIPALITIES, SEVERITY_COLORS, SEVERITY_BG, SEVERITY_LABEL, getSeverityCounts } from '../data/municipalities';
import { FIVE_DAY_SEVERITY } from '../data/weather';
import { ALERTS_DATA } from '../data/incidents';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────
type SeverityLevel = 'very-high' | 'high' | 'medium' | 'low' | 'none';

// ─── Constants ────────────────────────────────────────────────────────────────
const DAYS = [
  { key: 'Mon 7/4', label: 'MON', date: '07', month: 'APR' },
  { key: 'Tue 8/4', label: 'TUE', date: '08', month: 'APR' },
  { key: 'Wed 9/4', label: 'WED', date: '09', month: 'APR' },
  { key: 'Thu 10/4', label: 'THU', date: '10', month: 'APR' },
  { key: 'Fri 11/4', label: 'FRI', date: '11', month: 'APR' },
];

const THREAT_CONFIG: Record<SeverityLevel, { label: string; labelAr: string; color: string; glow: string; bg: string; border: string }> = {
  'very-high': { label: 'CRITICAL THREAT', labelAr: 'تهديد حرج', color: '#FF2D2D', glow: 'rgba(255,45,45,0.4)', bg: 'rgba(127,29,29,0.25)', border: '#7F1D1D' },
  'high':      { label: 'HIGH THREAT',     labelAr: 'تهديد عالٍ',  color: '#EF4444', glow: 'rgba(239,68,68,0.35)', bg: 'rgba(127,29,29,0.18)', border: '#EF4444' },
  'medium':    { label: 'ELEVATED THREAT', labelAr: 'تهديد متوسط', color: '#EAB308', glow: 'rgba(234,179,8,0.35)',  bg: 'rgba(120,90,0,0.18)',  border: '#EAB308' },
  'low':       { label: 'LOW THREAT',      labelAr: 'تهديد منخفض', color: '#22C55E', glow: 'rgba(34,197,94,0.3)',  bg: 'rgba(0,80,30,0.18)',   border: '#22C55E' },
  'none':      { label: 'NO THREAT',       labelAr: 'لا تهديد',    color: '#6B7280', glow: 'rgba(107,114,128,0.2)', bg: 'rgba(30,40,40,0.18)', border: '#6B7280' },
};

const MODULE_SHORTCUTS = [
  { icon: Activity,   label: 'Operations',  path: '/ews/operations',   color: '#00E5AA' },
  { icon: Map,        label: 'Risk Maps',   path: '/ews/risk-maps',    color: '#3B82F6' },
  { icon: Brain,      label: 'AI Analytics',path: '/ews/ai-analytics', color: '#A855F7' },
  { icon: Waves,      label: 'Hydrology',   path: '/ews/flood',        color: '#0EA5E9' },
  { icon: Shield,     label: 'Escalation',  path: '/ews/escalation',   color: '#EF4444' },
  { icon: Target,     label: 'Impact',      path: '/ews/impact',       color: '#F97316' },
  { icon: Megaphone,  label: 'Disseminate', path: '/ews/public-alerts',color: '#EAB308' },
  { icon: FileText,   label: 'Post-Event',  path: '/ews/post-event',   color: '#6B7280' },
];

const RADAR_DATA = [
  { subject: 'Rainfall', A: 72 },
  { subject: 'Wind', A: 58 },
  { subject: 'Humidity', A: 65 },
  { subject: 'Drainage', A: 70 },
  { subject: 'Flood Risk', A: 80 },
  { subject: 'Temp', A: 45 },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function ThreatLevel({ severity }: { severity: SeverityLevel }) {
  const cfg = THREAT_CONFIG[severity];
  const [pulse, setPulse] = useState(true);
  useEffect(() => { const t = setInterval(() => setPulse(p => !p), 800); return () => clearInterval(t); }, []);

  return (
    <div
      className="relative overflow-hidden rounded-2xl border px-6 py-4 flex items-center justify-between"
      style={{ background: cfg.bg, borderColor: cfg.border, boxShadow: `0 0 40px ${cfg.glow}` }}
    >
      {/* Animated scan line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-0 right-0 h-px opacity-30 animate-[scanline_3s_linear_infinite]"
          style={{ background: `linear-gradient(90deg, transparent, ${cfg.color}, transparent)`, top: '50%' }} />
      </div>

      <div className="flex items-center gap-5">
        {/* Pulsing indicator */}
        <div className="relative w-14 h-14 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full animate-ping" style={{ background: cfg.color, opacity: 0.15 }} />
          <div className="absolute inset-1 rounded-full" style={{ background: `${cfg.color}22` }} />
          <div className={`w-5 h-5 rounded-full transition-all duration-200`} style={{ background: pulse ? cfg.color : `${cfg.color}88`, boxShadow: pulse ? `0 0 16px ${cfg.color}` : 'none' }} />
        </div>

        <div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] tracking-[0.25em] font-bold uppercase" style={{ color: cfg.color }}>
              QARAR — EWS THREAT LEVEL
            </span>
            <span className="text-[10px] text-[#4A8A8D] tracking-widest">المنطقة الشرقية</span>
          </div>
          <div className="flex items-baseline gap-3 mt-0.5">
            <span className="text-2xl font-black tracking-widest" style={{ color: cfg.color, fontFamily: 'monospace', textShadow: `0 0 20px ${cfg.glow}` }}>
              {cfg.label}
            </span>
            <span className="text-sm text-[#8AACAD]">{cfg.labelAr}</span>
          </div>
        </div>
      </div>

      {/* Right metrics */}
      <div className="flex items-center gap-8">
        {[
          { label: 'ACTIVE INCIDENTS', value: '4', sub: '3 flood · 1 infra' },
          { label: 'ALERTS ISSUED', value: '5', sub: 'today' },
          { label: 'AT-RISK MUN.', value: '6/10', sub: 'medium or above' },
        ].map(m => (
          <div key={m.label} className="text-right">
            <p className="text-[9px] tracking-[0.2em] text-[#4A8A8D] uppercase">{m.label}</p>
            <p className="text-xl font-black text-white" style={{ fontFamily: 'monospace' }}>{m.value}</p>
            <p className="text-[10px] text-[#5A9A9D]">{m.sub}</p>
          </div>
        ))}

        {/* Live pulse */}
        <div className="flex flex-col items-center gap-1.5 pl-4 border-l border-[#1A4A4D]">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00E676] animate-pulse" />
          <span className="text-[9px] text-[#4A8A8D] uppercase tracking-widest">LIVE</span>
        </div>
      </div>
    </div>
  );
}

function ForecastStrip({ selectedDay, onSelect }: { selectedDay: number; onSelect: (i: number) => void }) {
  const dayRisks = DAYS.map((d, di) => {
    const sevs = MUNICIPALITIES.map(m => FIVE_DAY_SEVERITY[m.id]?.[di] ?? 'none');
    const order: SeverityLevel[] = ['very-high', 'high', 'medium', 'low', 'none'];
    return order.find(o => sevs.includes(o)) ?? 'none';
  });

  return (
    <div className="flex gap-2">
      {DAYS.map((day, i) => {
        const sev = dayRisks[i] as SeverityLevel;
        const cfg = THREAT_CONFIG[sev];
        const active = selectedDay === i;

        return (
          <button key={day.key} onClick={() => onSelect(i)}
            className={`flex-1 rounded-xl border transition-all duration-200 p-3 text-center relative overflow-hidden group
              ${active ? 'border-[#00E5AA]' : 'border-[#1A4A4D] hover:border-[#2A6A6D]'}`}
            style={{
              background: active ? 'rgba(0,229,170,0.08)' : '#0A2E31',
              boxShadow: active ? '0 0 20px rgba(0,229,170,0.15)' : 'none',
            }}>
            {active && <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#00E5AA]" />}
            <p className="text-[10px] tracking-widest text-[#4A8A8D] font-semibold">{day.label}</p>
            <p className="text-lg font-black text-white" style={{ fontFamily: 'monospace' }}>{day.date}</p>
            <p className="text-[9px] text-[#4A8A8D]">{day.month}</p>
            <div className="mt-2 flex items-center justify-center">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] border font-bold tracking-wide ${SEVERITY_BG[sev]}`}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: cfg.color }} />
                {SEVERITY_LABEL[sev].toUpperCase()}
              </span>
            </div>
            {i === 2 && (
              <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
}

function MunicipalityCard({ mun, dayIndex }: { mun: typeof MUNICIPALITIES[0]; dayIndex: number }) {
  const navigate = useNavigate();
  const sev = (FIVE_DAY_SEVERITY[mun.id]?.[dayIndex] ?? mun.severity) as SeverityLevel;
  const cfg = THREAT_CONFIG[sev];
  const isHigh = sev === 'high' || sev === 'very-high';

  return (
    <button
      onClick={() => navigate('/ews/operations')}
      className="relative rounded-xl border text-left p-3.5 transition-all duration-200 hover:scale-[1.02] group overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #0A2E31 0%, ${cfg.bg} 100%)`,
        borderColor: isHigh ? cfg.border : '#1A4A4D',
        boxShadow: isHigh ? `0 0 16px ${cfg.glow}` : 'none',
      }}
    >
      {/* Top colored accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl" style={{ background: cfg.color, opacity: isHigh ? 1 : 0.4 }} />

      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-white text-xs font-bold leading-tight">{mun.nameEn}</p>
          <p className="text-[#4A8A8D] text-[10px]">{mun.nameAr}</p>
        </div>
        <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${SEVERITY_BG[sev]}`}>
          {SEVERITY_LABEL[sev]}
        </span>
      </div>

      {/* Weather row */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="flex items-center gap-0.5 text-[10px] text-[#6AACAD]">
          <Thermometer size={9} className="shrink-0" />
          <span>{mun.temperature}°C</span>
        </div>
        <div className="flex items-center gap-0.5 text-[10px] text-[#6AACAD]">
          <Droplets size={9} className="shrink-0" />
          <span>{mun.precipitation}mm/h</span>
        </div>
        <div className="flex items-center gap-0.5 text-[10px] text-[#6AACAD]">
          <Wind size={9} className="shrink-0" />
          <span>{mun.windSpeed}</span>
        </div>
      </div>

      {/* Drainage bar */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[9px] text-[#4A7A7D] uppercase tracking-widest">Drainage</span>
          <span className="text-[10px] font-bold" style={{ color: mun.drainageCapacity > 70 ? '#EF4444' : mun.drainageCapacity > 55 ? '#EAB308' : '#22C55E' }}>
            {mun.drainageCapacity}%
          </span>
        </div>
        <div className="h-1 rounded-full bg-[#1A4A4D] overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${mun.drainageCapacity}%`,
              background: mun.drainageCapacity > 70 ? '#EF4444' : mun.drainageCapacity > 55 ? '#EAB308' : '#22C55E',
            }}
          />
        </div>
      </div>

      {/* Hover arrow */}
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight size={12} className="text-[#00E5AA]" />
      </div>
    </button>
  );
}

function AlertFeedItem({ alert, index }: { alert: typeof ALERTS_DATA[0]; index: number }) {
  const isUrgent = alert.severity === 'urgent';
  return (
    <div
      className={`relative px-4 py-3.5 border-b border-[#1A4A4D]/40 transition-colors hover:bg-[#1A4A4D]/20 group`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {isUrgent && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-red-500" />}
      <div className="flex items-start gap-2.5">
        <div className={`mt-0.5 shrink-0 w-6 h-6 rounded-md flex items-center justify-center ${isUrgent ? 'bg-red-900/60' : 'bg-green-900/40'}`}>
          {isUrgent
            ? <AlertTriangle size={12} className="text-red-400" />
            : <Radio size={12} className="text-green-400" />
          }
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <p className="text-[11px] text-white font-semibold leading-tight" style={{ fontFamily: 'Cairo, sans-serif' }}>
              {alert.title}
            </p>
            <span className="text-[9px] text-[#4A7A7D] shrink-0 mt-0.5">
              {new Date(alert.timestamp).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <p className="text-[10px] text-[#5A8A8D] mt-0.5 line-clamp-2">{alert.description}</p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[9px] text-[#4A7A7D]">{alert.creator}</span>
            <span className="text-[#2A5A5D]">·</span>
            <div className="flex gap-1">
              {alert.channels.slice(0, 2).map(ch => (
                <span key={ch} className="text-[9px] px-1.5 py-0.5 rounded bg-[#0D3B3E] text-[#5A9A9D]">{ch}</span>
              ))}
              {alert.channels.length > 2 && (
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#0D3B3E] text-[#4A7A7D]">+{alert.channels.length - 2}</span>
              )}
            </div>
            <span className="ml-auto text-[9px] text-[#4A7A7D]">
              {alert.acknowledged.read}/{alert.acknowledged.total} read
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function EWSOverview() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState(0);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const counts = getSeverityCounts();

  // Determine overall threat from current severity
  const overallThreat: SeverityLevel = (() => {
    if (counts['very-high'] > 0) return 'very-high';
    if (counts['high'] > 0) return 'high';
    if (counts['medium'] > 0) return 'medium';
    if (counts['low'] > 0) return 'low';
    return 'none';
  })();

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => { setRefreshing(false); setLastRefresh(new Date()); }, 1200);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#071A1C', fontFamily: 'Cairo, sans-serif' }}>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">

        {/* ── Header ── */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-[#00E5AA]" />
              <h2 className="text-white text-base font-black tracking-wide uppercase">{t.ewsOverview.title}</h2>
            </div>
            <p className="text-[#4A8A8D] text-xs mt-0.5">{t.ewsOverview.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleRefresh}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1A4A4D] text-[#5A9A9D] hover:text-white hover:border-[#2A6A6D] transition-all text-xs"
              style={{ background: '#0A2E31' }}>
              <RefreshCw size={11} className={refreshing ? 'animate-spin' : ''} />
              <span>{t.common.refresh}</span>
              <span className="text-[10px] text-[#3A6A6D]">
                {lastRefresh.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </button>
            <button onClick={() => navigate('/ews/operations')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
              style={{ background: '#00E5AA', color: '#071A1C' }}>
              <Activity size={11} />
              {t.ewsOverview.operationsCenter}
            </button>
          </div>
        </div>

        {/* ── Threat Level Banner ── */}
        <ThreatLevel severity={overallThreat} />

        {/* ── Module Shortcut Strip ── */}
        <div className="flex gap-2 overflow-x-auto pb-0.5">
          {MODULE_SHORTCUTS.map(mod => (
            <button key={mod.path} onClick={() => navigate(mod.path)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1A4A4D] hover:border-[#2A6A6D] transition-all shrink-0 group"
              style={{ background: '#0A2E31' }}>
              <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: `${mod.color}20` }}>
                <mod.icon size={11} style={{ color: mod.color }} />
              </div>
              <span className="text-[11px] text-[#8AACAD] group-hover:text-white transition-colors">{mod.label}</span>
            </button>
          ))}
        </div>

        {/* ── Forecast Strip ── */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Clock size={12} className="text-[#4A8A8D]" />
              <span className="text-[11px] text-[#4A8A8D] uppercase tracking-widest">{t.ewsOverview.forecastStrip}</span>
              <span className="text-[10px] text-[#2A5A5D]">{t.ewsOverview.forecastModel}</span>
            </div>
          </div>
          <ForecastStrip selectedDay={selectedDay} onSelect={setSelectedDay} />
        </div>

        {/* ── Main 3-Column Grid ── */}
        <div className="grid grid-cols-12 gap-4">

          {/* ── Left: Municipality Cards ── */}
          <div className="col-span-8 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers size={12} className="text-[#4A8A8D]" />
                <span className="text-[11px] text-[#4A8A8D] uppercase tracking-widest">{t.ewsOverview.municipalityStatus}</span>
                <span className="text-[10px] text-[#2A5A5D]">— {DAYS[selectedDay].label} {DAYS[selectedDay].date}/{DAYS[selectedDay].month}</span>
              </div>
              {/* Severity legend */}
              <div className="flex items-center gap-3">
                {(['very-high', 'high', 'medium', 'low', 'none'] as SeverityLevel[]).map(s => (
                  <div key={s} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: SEVERITY_COLORS[s] }} />
                    <span className="text-[9px] text-[#4A8A8D]">{SEVERITY_LABEL[s]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {MUNICIPALITIES.map(mun => (
                <MunicipalityCard key={mun.id} mun={mun} dayIndex={selectedDay} />
              ))}
            </div>

            {/* ── Threat Radar ── */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye size={13} className="text-[#4A8A8D]" />
                  <span className="text-white text-sm font-bold">{t.ewsOverview.threatRadar}</span>
                  <span className="text-[10px] text-[#4A8A8D]">{t.ewsOverview.radarDesc}</span>
                </div>
              </div>
              <div className="p-4 flex items-center gap-6">
                <div style={{ height: 180, width: 260 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={RADAR_DATA}>
                      <PolarGrid stroke="#1A4A4D" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#5A9A9D', fontSize: 10 }} />
                      <Radar dataKey="A" stroke="#00E5AA" fill="#00E5AA" fillOpacity={0.18} strokeWidth={1.5} />
                      <Tooltip contentStyle={{ background: '#0D3B3E', border: '1px solid #1A4A4D', borderRadius: 8, color: 'white', fontSize: 11 }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-3">
                  {RADAR_DATA.map(d => (
                    <div key={d.subject} className="flex items-center gap-2">
                      <div className="flex-1">
                        <div className="flex justify-between text-[10px] mb-0.5">
                          <span className="text-[#6AACAD]">{d.subject}</span>
                          <span className="text-white font-bold">{d.A}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                          <div className="h-full rounded-full" style={{
                            width: `${d.A}%`,
                            background: d.A >= 70 ? '#EF4444' : d.A >= 50 ? '#EAB308' : '#00E5AA',
                          }} />
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="col-span-2 pt-1 border-t border-[#1A4A4D] flex items-center gap-2">
                    <TrendingUp size={12} className="text-red-400" />
                    <span className="text-[10px] text-[#5A9A9D]">Flood Risk elevated — Wednesday peak expected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Panel ── */}
          <div className="col-span-4 space-y-3">

            {/* Severity Counts */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D]">
                <span className="text-white text-sm font-bold">{t.ewsOverview.riskDistribution}</span>
                <p className="text-[10px] text-[#4A8A8D]">{t.ewsOverview.current} · {t.ewsOverview.riskMunicipalities}</p>
              </div>
              <div className="p-3 space-y-2">
                {(['very-high', 'high', 'medium', 'low', 'none'] as SeverityLevel[]).map(sev => {
                  const count = counts[sev];
                  const pct = (count / 10) * 100;
                  const cfg = THREAT_CONFIG[sev];
                  return (
                    <div key={sev}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: cfg.color }} />
                          <span className="text-[11px] text-[#8AACAD]">{SEVERITY_LABEL[sev]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-white">{count}</span>
                          <span className="text-[10px] text-[#4A7A7D]">mun.</span>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-[#1A4A4D] overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: cfg.color, boxShadow: count > 0 ? `0 0 8px ${cfg.glow}` : 'none' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Current Conditions */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
                <span className="text-white text-sm font-bold">{t.ewsOverview.liveConditions}</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
                  <span className="text-[10px] text-[#4A8A8D]">Now</span>
                </div>
              </div>
              <div className="p-3 grid grid-cols-2 gap-2">
                {[
                  { icon: Thermometer, label: t.ewsOverview.avgTemp,    value: '31°C',      sub: 'Eastern Province', color: '#F97316' },
                  { icon: Wind,        label: t.ewsOverview.maxWind,    value: '32 km/h',    sub: 'Hafr Al-Batin',    color: '#3B82F6' },
                  { icon: Droplets,    label: t.ewsOverview.maxPrecip,  value: '2.1mm/h',   sub: 'Ras Tanura',       color: '#0EA5E9' },
                  { icon: Eye,         label: t.ewsOverview.humidity,   value: '54%',        sub: 'Coastal zones',    color: '#8B5CF6' },
                ].map(item => (
                  <div key={item.label} className="rounded-lg p-2.5" style={{ background: '#0D3B3E' }}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <item.icon size={11} style={{ color: item.color }} />
                      <span className="text-[10px] text-[#4A8A8D]">{item.label}</span>
                    </div>
                    <p className="text-base font-black text-white" style={{ fontFamily: 'monospace' }}>{item.value}</p>
                    <p className="text-[9px] text-[#3A6A6D] mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Alert Feed */}
            <div className="rounded-xl border border-[#1A4A4D] overflow-hidden flex flex-col" style={{ background: '#0A2E31' }}>
              <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-bold">{t.ewsOverview.activeAlerts}</span>
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {ALERTS_DATA.filter(a => a.severity === 'urgent').length}
                  </span>
                </div>
                <button onClick={() => navigate('/alerts')} className="flex items-center gap-1 text-[#00E5AA] text-[10px] hover:underline">
                  View all <ChevronRight size={10} />
                </button>
              </div>
              <div className="overflow-y-auto max-h-72">
                {ALERTS_DATA.map((alert, i) => (
                  <AlertFeedItem key={alert.id} alert={alert} index={i} />
                ))}
              </div>
              <div className="px-4 py-2 border-t border-[#1A4A4D] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
                  <span className="text-[10px] text-[#4A8A8D]">{t.ewsOverview.autoRefresh}</span>
                </div>
                <button onClick={() => navigate('/ews/notifications')} className="text-[10px] text-[#4A7A7D] hover:text-white transition-colors">
                  {t.ewsOverview.notificationsCenter}
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}