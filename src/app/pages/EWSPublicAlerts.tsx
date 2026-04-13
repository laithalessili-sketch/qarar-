import { useState } from 'react';
import {
  Send, MessageSquare, Mail, Globe, Smartphone,
  Bell, Radio, Plus, Users, CheckCircle, Clock, Eye,
  ChevronDown, AlertTriangle,
} from 'lucide-react';
import { MUNICIPALITIES } from '../data/municipalities';
import { useLanguage } from '../context/LanguageContext';

// ─── Data ────────────────────────────────────────────────────────────────────

type Severity = 'critical' | 'urgent' | 'warning' | 'advisory' | 'update';

interface SentAlert {
  id: string;
  severity: Severity;
  titleEn: string;
  titleAr: string;
  channels: string[];
  sentAt: string;
  reach: number;
  readPct: number;
  municipalities: string[];
}

const SENT_ALERTS: SentAlert[] = [
  {
    id: 'ALT-2026-0142',
    severity: 'urgent',
    titleEn: 'Flash Flood Warning — Al Qatif & Ras Tanura',
    titleAr: 'تحذير من السيول — القطيف وراس تنورة',
    channels: ['SMS', 'Email', 'API Push', 'Saudi Alert System'],
    sentAt: '07/04/2026 08:00',
    reach: 284000,
    readPct: 74,
    municipalities: ['Al Qatif', 'Ras Tanura'],
  },
  {
    id: 'ALT-2026-0141',
    severity: 'warning',
    titleEn: 'Thunderstorm Watch — Al-Ahsa Province',
    titleAr: 'تحذير من عواصف رعدية — الأحساء',
    channels: ['SMS', 'Email', 'Social Media'],
    sentAt: '07/04/2026 06:30',
    reach: 1190000,
    readPct: 61,
    municipalities: ['Al-Ahsa', 'Abqaiq'],
  },
  {
    id: 'ALT-2026-0140',
    severity: 'advisory',
    titleEn: 'Dust Storm Advisory — Thursday 10 April',
    titleAr: 'تحذير من عاصفة غبارية — الخميس ٠٩ أبريل',
    channels: ['Email', 'API Push'],
    sentAt: '06/04/2026 17:00',
    reach: 3450000,
    readPct: 89,
    municipalities: ['All Municipalities'],
  },
  {
    id: 'ALT-2026-0139',
    severity: 'update',
    titleEn: 'All-Clear — Al Jubail Flood Event Resolved',
    titleAr: 'إشعار الإخلاء — انتهاء حدث السيول في الجبيل',
    channels: ['SMS', 'Email'],
    sentAt: '06/04/2026 20:00',
    reach: 248000,
    readPct: 95,
    municipalities: ['Al Jubail'],
  },
  {
    id: 'ALT-2026-0138',
    severity: 'critical',
    titleEn: 'EMERGENCY — Dammam Flash Flood (King Abdulaziz Road)',
    titleAr: 'طوارئ — سيول مفاجئة في الدمام (طريق الملك عبدالعزيز)',
    channels: ['SMS', 'Email', 'API Push', 'Saudi Alert System', 'TV/Radio'],
    sentAt: '07/04/2026 09:15',
    reach: 890000,
    readPct: 82,
    municipalities: ['Dammam', 'Al Khobar'],
  },
];

const CHANNELS = [
  { id: 'sms', label: 'SMS', icon: Smartphone, reach: '~96% of population', color: '#00E5AA' },
  { id: 'email', label: 'Email', icon: Mail, reach: 'Registered contacts', color: '#8CCACC' },
  { id: 'api', label: 'API Push', icon: Radio, reach: 'Partner systems', color: '#6DB5B8' },
  { id: 'social', label: 'Social Media', icon: Globe, reach: 'Twitter/X, Instagram', color: '#5A9A9D' },
  { id: 'saudi', label: 'Saudi Alert', icon: Bell, reach: 'National alert system', color: '#EAB308' },
  { id: 'media', label: 'TV / Radio', icon: Radio, reach: 'State media broadcast', color: '#F97316' },
];

const SEV_STYLES: Record<Severity, { bg: string; text: string; border: string; label: string }> = {
  critical: { bg: '#7F1D1D', text: '#FCA5A5', border: '#EF4444', label: 'CRITICAL' },
  urgent:   { bg: '#991B1B', text: '#FCA5A5', border: '#EF4444', label: 'URGENT'   },
  warning:  { bg: '#78350F', text: '#FDE68A', border: '#EAB308', label: 'WARNING'  },
  advisory: { bg: '#1E3A5F', text: '#93C5FD', border: '#3B82F6', label: 'ADVISORY' },
  update:   { bg: '#064E3B', text: '#6EE7B7', border: '#22C55E', label: 'UPDATE'   },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function EWSPublicAlerts() {
  const [titleEn, setTitleEn] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const { t } = useLanguage();
  const [severity, setSeverity] = useState<Severity>('warning');
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['sms', 'email']);
  const [selectedMunis, setSelectedMunis] = useState<string[]>(['Al Qatif']);
  const [showSent, setShowSent] = useState(true);
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const toggleChannel = (id: string) =>
    setSelectedChannels(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);

  const toggleMuni = (name: string) =>
    setSelectedMunis(prev => prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]);

  const estimatedReach = selectedChannels.includes('sms')
    ? selectedMunis.reduce((sum, m) => {
        const muni = MUNICIPALITIES.find(mu => mu.nameEn === m);
        return sum + (muni ? Math.floor(muni.population * 0.96) : 0);
      }, 0)
    : 0;

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsPublicAlerts.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsPublicAlerts.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
            <Users size={12} className="text-[#00E5AA]" />
            <span className="text-[11px] text-[#00E5AA]">
              3.5M population coverage
            </span>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Alerts Sent Today',    value: '5',    color: '#8CCACC' },
          { label: 'Total Reach Today',    value: '4.9M', color: '#00E5AA' },
          { label: 'Avg Read Rate',        value: '80%',  color: '#EAB308' },
          { label: 'Active Alerts',        value: '3',    color: '#EF4444' },
        ].map(k => (
          <div key={k.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
            <p className="text-[10px] text-[#4A8A8D] mb-1">{k.label}</p>
            <p className="text-2xl font-bold font-mono" style={{ color: k.color }}>{k.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-5">
        {/* ── COMPOSER (col-span-3) ── */}
        <div className="col-span-3 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plus size={14} color="#00E5AA" />
              <h3 className="text-white text-sm font-bold">Compose New Alert</h3>
            </div>
            <span className="text-[10px] text-[#4A8A8D]">Bilingual · Arabic / English</span>
          </div>
          <div className="p-4 space-y-4">
            {/* Severity selector */}
            <div>
              <label className="text-[10px] text-[#4A8A8D] block mb-1.5">SEVERITY LEVEL</label>
              <div className="flex gap-2 flex-wrap">
                {(['critical', 'urgent', 'warning', 'advisory', 'update'] as Severity[]).map(s => {
                  const style = SEV_STYLES[s];
                  return (
                    <button
                      key={s}
                      onClick={() => setSeverity(s)}
                      className="px-3 py-1 rounded text-[10px] font-bold uppercase transition-all"
                      style={{
                        background: severity === s ? style.bg : '#0D3B3E',
                        color: severity === s ? style.text : '#5A9A9D',
                        border: `1px solid ${severity === s ? style.border : '#1A4A4D'}`,
                        fontFamily: 'Cairo, sans-serif',
                      }}
                    >
                      {style.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Titles */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-[#4A8A8D] block mb-1">TITLE (ENGLISH)</label>
                <input
                  value={titleEn}
                  onChange={e => setTitleEn(e.target.value)}
                  placeholder="e.g. Flash Flood Warning — Al Qatif"
                  className="w-full px-3 py-2 rounded-lg text-xs text-white placeholder-[#3A6A6D] border border-[#1A4A4D] outline-none focus:border-[#1A6B6E] transition-colors"
                  style={{ background: '#0D3B3E', fontFamily: 'Cairo, sans-serif' }}
                />
              </div>
              <div>
                <label className="text-[10px] text-[#4A8A8D] block mb-1">TITLE (ARABIC) — العنوان</label>
                <input
                  value={titleAr}
                  onChange={e => setTitleAr(e.target.value)}
                  placeholder="مثال: تحذير من السيول — القطيف"
                  dir="rtl"
                  className="w-full px-3 py-2 rounded-lg text-xs text-white placeholder-[#3A6A6D] border border-[#1A4A4D] outline-none focus:border-[#1A6B6E] transition-colors"
                  style={{ background: '#0D3B3E', fontFamily: 'Cairo, sans-serif' }}
                />
              </div>
            </div>

            {/* Body */}
            <div>
              <label className="text-[10px] text-[#4A8A8D] block mb-1">MESSAGE BODY (ENGLISH)</label>
              <textarea
                value={bodyEn}
                onChange={e => setBodyEn(e.target.value)}
                placeholder="Describe the hazard, affected areas, safety instructions, and emergency contacts..."
                rows={3}
                className="w-full px-3 py-2 rounded-lg text-xs text-white placeholder-[#3A6A6D] border border-[#1A4A4D] outline-none focus:border-[#1A6B6E] resize-none transition-colors"
                style={{ background: '#0D3B3E', fontFamily: 'Cairo, sans-serif' }}
              />
            </div>

            {/* Municipalities */}
            <div>
              <label className="text-[10px] text-[#4A8A8D] block mb-1.5">TARGET MUNICIPALITIES</label>
              <div className="flex flex-wrap gap-2">
                {MUNICIPALITIES.map(m => (
                  <button
                    key={m.id}
                    onClick={() => toggleMuni(m.nameEn)}
                    className="px-2.5 py-1 rounded-full text-[10px] transition-all"
                    style={{
                      background: selectedMunis.includes(m.nameEn) ? '#1A6B6E' : '#0D3B3E',
                      color: selectedMunis.includes(m.nameEn) ? '#fff' : '#5A9A9D',
                      border: `1px solid ${selectedMunis.includes(m.nameEn) ? '#00E5AA' : '#1A4A4D'}`,
                      fontFamily: 'Cairo, sans-serif',
                    }}
                  >
                    {m.nameEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Channels */}
            <div>
              <label className="text-[10px] text-[#4A8A8D] block mb-1.5">DISTRIBUTION CHANNELS</label>
              <div className="grid grid-cols-3 gap-2">
                {CHANNELS.map(ch => {
                  const Icon = ch.icon;
                  const active = selectedChannels.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      onClick={() => toggleChannel(ch.id)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border text-left transition-all"
                      style={{
                        background: active ? 'rgba(26,107,110,0.3)' : '#0D3B3E',
                        borderColor: active ? ch.color : '#1A4A4D',
                        fontFamily: 'Cairo, sans-serif',
                      }}
                    >
                      <Icon size={12} color={active ? ch.color : '#4A8A8D'} />
                      <div>
                        <p className="text-[10px] font-medium" style={{ color: active ? '#ffffff' : '#8CCACC' }}>{ch.label}</p>
                        <p className="text-[8px] text-[#4A7A7D]">{ch.reach}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Estimated reach + send */}
            <div className="flex items-center justify-between pt-2 border-t border-[#1A4A4D]">
              <div>
                <p className="text-[10px] text-[#4A8A8D]">Estimated Reach</p>
                <p className="text-lg font-bold font-mono text-[#00E5AA]">
                  {estimatedReach > 0 ? `~${(estimatedReach / 1000).toFixed(0)}K` : '—'}
                </p>
              </div>
              <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all"
                style={{
                  background: titleEn ? 'linear-gradient(135deg, #1A6B6E, #00A8AA)' : '#1A4A4D',
                  color: titleEn ? '#ffffff' : '#5A9A9D',
                  fontFamily: 'Cairo, sans-serif',
                }}
              >
                <Send size={14} />
                Send Alert
              </button>
            </div>
          </div>
        </div>

        {/* ── SENT LOG (col-span-2) ── */}
        <div className="col-span-2 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
            <h3 className="text-white text-sm font-bold">Sent Alerts Log</h3>
            <button
              onClick={() => setShowSent(v => !v)}
              className="flex items-center gap-1 text-[10px] text-[#4A8A8D] hover:text-white transition-colors"
            >
              <Eye size={11} />{showSent ? 'Hide' : 'Show'}
            </button>
          </div>
          {showSent && (
            <div className="divide-y divide-[#1A4A4D]/50 overflow-y-auto" style={{ maxHeight: 600 }}>
              {SENT_ALERTS.map(alert => {
                const style = SEV_STYLES[alert.severity];
                const isExpanded = expandedAlert === alert.id;
                return (
                  <div key={alert.id}>
                    <button
                      onClick={() => setExpandedAlert(isExpanded ? null : alert.id)}
                      className="w-full px-4 py-3 text-left hover:bg-[#1A4A4D]/20 transition-colors"
                      style={{ fontFamily: 'Cairo, sans-serif' }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                          style={{ background: style.bg, color: style.text, border: `1px solid ${style.border}40` }}>
                          {style.label}
                        </span>
                        <span className="text-[9px] font-mono text-[#4A7A7D]">{alert.id}</span>
                        <ChevronDown size={10} color="#4A8A8D" className={`ml-auto transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                      <p className="text-xs text-white font-medium leading-snug">{alert.titleEn}</p>
                      <p className="text-[9px] text-[#5A9A9D] mt-0.5 flex items-center gap-1">
                        <Clock size={8} />{alert.sentAt}
                      </p>
                    </button>
                    {isExpanded && (
                      <div className="px-4 pb-3 space-y-2">
                        <p className="text-[10px] text-[#8CCACC] text-right" dir="rtl">{alert.titleAr}</p>
                        <div className="flex gap-1 flex-wrap">
                          {alert.channels.map(ch => (
                            <span key={ch} className="text-[9px] px-1.5 py-0.5 rounded text-[#6DB5B8]" style={{ background: '#0D3B3E' }}>{ch}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={10} color="#4A8A8D" />
                          <span className="text-[10px] text-[#4A8A8D]">Reach: {(alert.reach / 1000).toFixed(0)}K</span>
                          <div className="flex-1 h-1 rounded-full bg-[#1A4A4D] overflow-hidden">
                            <div className="h-full rounded-full bg-[#00E5AA]" style={{ width: `${alert.readPct}%` }} />
                          </div>
                          <span className="text-[9px] font-mono text-[#00E5AA]">{alert.readPct}%</span>
                          <CheckCircle size={9} color="#00E5AA" />
                        </div>
                        <div className="flex gap-1 flex-wrap">
                          {alert.municipalities.map(m => (
                            <span key={m} className="text-[8px] px-1.5 py-0.5 rounded text-[#5A9A9D]" style={{ background: '#1A4A4D' }}>{m}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}