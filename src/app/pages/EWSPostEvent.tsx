import { useLanguage } from '../context/LanguageContext';
import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, Legend,
} from 'recharts';
import {
  FileText, ChevronRight, Clock, Users, AlertTriangle,
  TrendingDown, CheckCircle, Lightbulb, Download,
} from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

const PAST_EVENTS = [
  {
    id: 'EVT-2026-0031', title: 'Al Jubail Industrial Zone Flood', date: '02/04/2026',
    duration: '14 hrs', municipalities: ['Al Jubail'], status: 'closed',
    severity: 'high', displaced: 142, infrastructure: 'Road damage, SABIC compound', responders: 58,
    forecastAccuracy: 82, maxPrecip: 2.4, totalPrecip: 18.6,
  },
  {
    id: 'EVT-2026-0024', title: 'Ras Tanura Terminal Road Flash Flood', date: '28/03/2026',
    duration: '8 hrs', municipalities: ['Ras Tanura'], status: 'closed',
    severity: 'medium', displaced: 0, infrastructure: 'Road closures, minor drainage', responders: 31,
    forecastAccuracy: 91, maxPrecip: 1.8, totalPrecip: 9.2,
  },
  {
    id: 'EVT-2026-0018', title: 'Dammam Corniche Heavy Rain Event', date: '14/03/2026',
    duration: '6 hrs', municipalities: ['Dammam', 'Al Khobar'], status: 'closed',
    severity: 'medium', displaced: 0, infrastructure: 'Storm drain overflow', responders: 24,
    forecastAccuracy: 76, maxPrecip: 1.2, totalPrecip: 6.8,
  },
  {
    id: 'EVT-2025-0092', title: 'Al-Ahsa Dust Storm — Visibility Crisis', date: '09/12/2025',
    duration: '31 hrs', municipalities: ['Al-Ahsa', 'Abqaiq', 'Hafr Al-Batin'], status: 'closed',
    severity: 'high', displaced: 0, infrastructure: 'Agriculture damage, road closures', responders: 44,
    forecastAccuracy: 88, maxPrecip: 0, totalPrecip: 0,
  },
  {
    id: 'EVT-2025-0078', title: 'Al Qatif Coastal Zone Storm Surge', date: '15/11/2025',
    duration: '22 hrs', municipalities: ['Al Qatif', 'Ras Tanura'], status: 'closed',
    severity: 'very-high', displaced: 389, infrastructure: 'Coastal infrastructure, 2 schools flooded', responders: 112,
    forecastAccuracy: 79, maxPrecip: 4.1, totalPrecip: 38.2,
  },
];

// Selected event: Al Jubail flood (EVT-2026-0031) detailed data
const FORECAST_VS_ACTUAL = [
  { time: '00:00', forecast: 0.2, actual: 0.3 },
  { time: '02:00', forecast: 0.8, actual: 0.6 },
  { time: '04:00', forecast: 1.4, actual: 1.1 },
  { time: '06:00', forecast: 2.0, actual: 2.4 },
  { time: '08:00', forecast: 1.8, actual: 2.1 },
  { time: '10:00', forecast: 1.2, actual: 1.4 },
  { time: '12:00', forecast: 0.6, actual: 0.8 },
  { time: '14:00', forecast: 0.2, actual: 0.1 },
  { time: '16:00', forecast: 0.0, actual: 0.0 },
];

const RESPONSE_TIMELINE = [
  { t: '00:00', label: 'EWS threshold crossed — auto escalation', type: 'trigger' },
  { t: '00:08', label: 'Operations team alerted via QTalk', type: 'action' },
  { t: '00:22', label: 'Civil defense deployed — 2 units', type: 'action' },
  { t: '01:15', label: 'Road closures activated — Industrial Zone access', type: 'action' },
  { t: '02:30', label: 'Peak precipitation (2.4 mm/h)', type: 'peak' },
  { t: '04:00', label: 'Additional pumping resources requested', type: 'action' },
  { t: '06:45', label: 'Precipitation tapering — monitoring phase', type: 'info' },
  { t: '12:00', label: 'Drainage restored — road inspection begins', type: 'recovery' },
  { t: '14:00', label: 'All-Clear issued — damage assessment deployed', type: 'resolved' },
];

const LESSONS = [
  { id: 1, category: 'Early Warning', finding: 'ARDME1 forecast underestimated peak precipitation by 0.4 mm/h (17%) in the 6-hour window before event onset.', recommendation: 'Lower EWS trigger threshold for Al Jubail Industrial Zone to 1.5 mm/h. Cross-check with EC-IFS ensemble for industrial area forecasts.', status: 'in-progress', priority: 'high' },
  { id: 2, category: 'Response Coordination', finding: 'Civil defense deployment took 22 minutes from alert — target is 15 minutes per SOP-CD-001.', recommendation: 'Pre-position Unit Alpha at Al Jubail depot during April–May high-risk season. Update SOP-CD-001 with pre-positioning protocol.', status: 'pending', priority: 'high' },
  { id: 3, category: 'Resource Readiness', finding: 'Pumping capacity was 78% of required during peak drainage demand. 2 units were out for maintenance.', recommendation: 'Mandatory pre-event maintenance check 48h before forecast heavy precipitation. Backup units to be on standby at SABIC depot.', status: 'pending', priority: 'medium' },
  { id: 4, category: 'Communications', finding: 'Public alert (SMS) was issued 35 minutes after EWS trigger — within acceptable range (target: ≤60 min).', recommendation: 'Implement automated draft alert generation at L2 escalation to reduce composition time. Target: ≤20 minutes.', status: 'done', priority: 'low' },
  { id: 5, category: 'Infrastructure', finding: 'SABIC Zone 4 drainage showed 94% capacity utilization — nearly overwhelmed. Designed for 1.8 mm/h.', recommendation: 'Submit engineering review for Zone 4 drainage upgrade to 2.5 mm/h capacity. Coordinate with SABIC EHS.', status: 'pending', priority: 'critical' },
];

const TOOLTIP_STYLE = {
  contentStyle: {
    background: '#0D3B3E', border: '1px solid #1A4A4D',
    borderRadius: 8, color: 'white', fontSize: 11,
    fontFamily: 'Cairo, sans-serif',
  },
};

const SEV_COLORS: Record<string, string> = {
  'very-high': '#7F1D1D',
  high: '#EF4444',
  medium: '#EAB308',
  low: '#22C55E',
};

const LESSON_STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  done:        { bg: '#00E5AA20', text: '#00E5AA', label: 'Implemented' },
  'in-progress': { bg: '#EAB30820', text: '#EAB308', label: 'In Progress' },
  pending:     { bg: '#5A9A9D20', text: '#5A9A9D', label: 'Pending'     },
};

const PRIORITY_STYLES: Record<string, { color: string; bg: string }> = {
  critical: { color: '#EF4444', bg: '#EF444420' },
  high:     { color: '#F97316', bg: '#F9731620' },
  medium:   { color: '#EAB308', bg: '#EAB30820' },
  low:      { color: '#5A9A9D', bg: '#5A9A9D20' },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function EWSPostEvent() {
  const [selectedEvent, setSelectedEvent] = useState(PAST_EVENTS[0].id);
  const { t } = useLanguage();
  const event = PAST_EVENTS.find(e => e.id === selectedEvent)!;

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsPostEvent.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsPostEvent.subtitle}</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#8CCACC] border border-[#1A4A4D] hover:text-white transition-colors">
          <Download size={12} />
          Export Report
        </button>
      </div>

      {/* Event selector list */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">Closed Events — Select for Analysis</h3>
        </div>
        <div className="divide-y divide-[#1A4A4D]/50">
          {PAST_EVENTS.map(ev => (
            <button
              key={ev.id}
              onClick={() => setSelectedEvent(ev.id)}
              className="w-full px-4 py-3 flex items-center gap-4 hover:bg-[#1A4A4D]/20 transition-colors text-left"
              style={{
                background: selectedEvent === ev.id ? 'rgba(26,107,110,0.25)' : 'transparent',
                fontFamily: 'Cairo, sans-serif',
              }}
            >
              {selectedEvent === ev.id && (
                <div className="w-1 h-10 rounded-full bg-[#00E5AA] shrink-0 -ml-4 mr-3" />
              )}
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: SEV_COLORS[ev.severity] }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs text-white font-medium">{ev.title}</p>
                  <span className="text-[9px] font-mono text-[#4A7A7D]">{ev.id}</span>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-[9px] text-[#4A8A8D] flex items-center gap-1"><Clock size={8} />{ev.date}</span>
                  <span className="text-[9px] text-[#4A8A8D]">Duration: {ev.duration}</span>
                  <span className="text-[9px] text-[#4A8A8D]">{ev.municipalities.join(', ')}</span>
                  {ev.displaced > 0 && (
                    <span className="text-[9px] flex items-center gap-1 text-[#EF4444]">
                      <Users size={8} />{ev.displaced} displaced
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] font-bold font-mono" style={{ color: ev.forecastAccuracy >= 85 ? '#00E5AA' : ev.forecastAccuracy >= 75 ? '#EAB308' : '#EF4444' }}>
                  {ev.forecastAccuracy}%
                </p>
                <p className="text-[9px] text-[#4A8A8D]">forecast accuracy</p>
              </div>
              <ChevronRight size={12} color={selectedEvent === ev.id ? '#00E5AA' : '#4A8A8D'} />
            </button>
          ))}
        </div>
      </div>

      {/* ── SELECTED EVENT DETAIL ── */}
      <div className="space-y-5">
        {/* KPI strip for selected event */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: 'Duration', value: event.duration, icon: Clock, color: '#8CCACC' },
            { label: 'Max Precip', value: `${event.maxPrecip} mm/h`, icon: AlertTriangle, color: '#EF4444' },
            { label: 'Total Precip', value: `${event.totalPrecip} mm`, icon: TrendingDown, color: '#EAB308' },
            { label: 'Responders', value: event.responders, icon: Users, color: '#00E5AA' },
            { label: 'Forecast Accuracy', value: `${event.forecastAccuracy}%`, icon: CheckCircle, color: event.forecastAccuracy >= 85 ? '#00E5AA' : '#EAB308' },
          ].map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon size={11} color={k.color} />
                  <p className="text-[10px] text-[#4A8A8D]">{k.label}</p>
                </div>
                <p className="font-bold font-mono" style={{ fontSize: 18, color: k.color, lineHeight: 1.1 }}>{k.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Forecast vs Actual */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Forecast vs Observed Precipitation</h3>
              <p className="text-[10px] text-[#4A8A8D]">{event.title} · ARDME1 model</p>
            </div>
            <div className="p-4" style={{ height: 210 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={FORECAST_VS_ACTUAL} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A4A4D" />
                  <XAxis dataKey="time" tick={{ fill: '#5A9A9D', fontSize: 9 }} />
                  <YAxis tick={{ fill: '#5A9A9D', fontSize: 9 }} unit=" mm" />
                  <Tooltip {...TOOLTIP_STYLE} formatter={v => [`${v} mm/h`]} />
                  <Legend wrapperStyle={{ fontSize: 9, color: '#5A9A9D' }} />
                  <Line type="monotone" dataKey="actual" name="Observed" stroke="#ffffff" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="forecast" name="ARDME1 Forecast" stroke="#00E5AA" strokeWidth={2} dot={false} strokeDasharray="5 2" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Response Timeline */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="px-4 py-3 border-b border-[#1A4A4D]">
              <h3 className="text-white text-sm font-bold">Response Timeline Reconstruction</h3>
              <p className="text-[10px] text-[#4A8A8D]">Time relative to event onset T+00:00</p>
            </div>
            <div className="p-4 overflow-y-auto" style={{ maxHeight: 210 }}>
              <div className="relative pl-6">
                {/* Vertical line */}
                <div className="absolute left-2 top-0 bottom-0 w-px bg-[#1A4A4D]" />
                {RESPONSE_TIMELINE.map((item, i) => {
                  const color = item.type === 'trigger' ? '#EF4444'
                    : item.type === 'peak' ? '#EAB308'
                    : item.type === 'resolved' ? '#00E5AA'
                    : item.type === 'recovery' ? '#22C55E'
                    : '#1A6B6E';
                  return (
                    <div key={i} className="relative mb-3 last:mb-0">
                      <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full border-2 border-[#071A1C]"
                        style={{ background: color }} />
                      <div className="flex items-start gap-2">
                        <span className="text-[9px] font-mono shrink-0 text-[#4A8A8D] mt-0.5">T+{item.t}</span>
                        <p className="text-[10px]" style={{ color: item.type === 'trigger' ? '#FCA5A5' : '#C8EAEB' }}>
                          {item.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Lessons Learned */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
            <Lightbulb size={14} color="#FDE047" />
            <h3 className="text-white text-sm font-bold">Lessons Learned — {event.id}</h3>
            <span className="ml-auto text-[10px] text-[#4A8A8D]">{LESSONS.length} findings · {LESSONS.filter(l => l.status === 'done').length} implemented</span>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50">
            {LESSONS.map(lesson => {
              const ls = LESSON_STATUS_STYLES[lesson.status];
              const pr = PRIORITY_STYLES[lesson.priority];
              return (
                <div key={lesson.id} className="px-4 py-4 hover:bg-[#1A4A4D]/10 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: '#0D3B3E', border: '1px solid #1A4A4D' }}>
                      <span className="text-[9px] font-bold text-[#4A8A8D]">{lesson.id}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="text-[10px] font-bold text-[#00E5AA]">{lesson.category}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded font-bold uppercase" style={{ background: pr.bg, color: pr.color }}>
                          {lesson.priority}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: ls.bg, color: ls.text }}>
                          {ls.label}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[9px] text-[#4A8A8D] uppercase tracking-wider mb-1 flex items-center gap-1">
                            <AlertTriangle size={8} /> Finding
                          </p>
                          <p className="text-[11px] text-[#C8EAEB] leading-relaxed">{lesson.finding}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-[#4A8A8D] uppercase tracking-wider mb-1 flex items-center gap-1">
                            <FileText size={8} /> Recommendation
                          </p>
                          <p className="text-[11px] text-[#8CCACC] leading-relaxed">{lesson.recommendation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}