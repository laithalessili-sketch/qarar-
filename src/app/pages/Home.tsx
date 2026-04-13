import { useState } from 'react';
import {
  LayoutDashboard, FileText, ClipboardList, Users, Bell,
  Clock, Monitor, Chrome, MapPin, Hash, Grip, ExternalLink,
  AlertTriangle, CheckCircle, Circle, RefreshCw,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { INCIDENTS, ALERTS_DATA } from '../data/incidents';
import { SEVERITY_BG, SEVERITY_LABEL } from '../data/municipalities';
import { useLanguage } from '../context/LanguageContext';

const QUICK_LINKS = [
  { icon: LayoutDashboard, label: 'Dashboard Center', path: '/dashboard', color: '#1A6B6E' },
  { icon: FileText, label: 'Reports Center', path: '/reports', color: '#1A5A9E' },
  { icon: ClipboardList, label: 'Survey Center', path: '/surveys', color: '#5A1A9E' },
  { icon: Users, label: 'Manage Users', path: '/users', color: '#1A7A5E' },
  { icon: Bell, label: 'Alerts Mgmt', path: '/alerts', color: '#9E4A1A' },
];

const ACTIVITY_LOGS = [
  { user: 'M', name: 'Mohammed Al-Rashidi', action: 'Created Alert', detail: 'Flash Flood Warning — Al Qatif', time: '09:20', os: 'Windows', browser: 'Chrome', location: 'Dammam', userId: 'USR-0041', color: '#1A6B6E' },
  { user: 'S', name: 'Sara Al-Zahrani', action: 'Dashboard Updated', detail: 'Crisis Room A configuration modified', time: '09:05', os: 'macOS', browser: 'Safari', location: 'Dammam', userId: 'USR-0018', color: '#5A1A9E' },
  { user: 'K', name: 'Khalid Al-Dosari', action: 'Incident Logged', detail: 'INC-2026-0874 – Flash flood Dammam', time: '09:14', os: 'Windows', browser: 'Edge', location: 'Dammam', userId: 'USR-0027', color: '#1A7A5E' },
  { user: 'F', name: 'Fatima Al-Otaibi', action: 'Report Generated', detail: 'EWS Daily Brief — 07/04/2026', time: '08:30', os: 'Windows', browser: 'Chrome', location: 'Dammam', userId: 'USR-0034', color: '#9E4A1A' },
  { user: 'A', name: 'Ahmed Al-Hamdan', action: 'SOP Activated', detail: 'Emergency Response SOP — Flood Protocol', time: '08:00', os: 'Linux', browser: 'Firefox', location: 'Dammam', userId: 'USR-0009', color: '#1A3A9E' },
  { user: 'N', name: 'Nora Al-Qahtani', action: 'User Login', detail: 'Session started from Dammam Control Room', time: '07:55', os: 'Windows', browser: 'Chrome', location: 'Dammam', userId: 'USR-0052', color: '#9E1A6B' },
];

const ACTIVE_USERS = [
  { initial: 'M', name: 'Mohammed Al-Rashidi', role: 'Chief Meteorologist', device: 'Desktop', seen: 'Now', color: '#1A6B6E' },
  { initial: 'S', name: 'Sara Al-Zahrani', role: 'Operations Manager', device: 'Desktop', seen: '2m ago', color: '#5A1A9E' },
  { initial: 'K', name: 'Khalid Al-Dosari', role: 'Meteorologist', device: 'Desktop', seen: '5m ago', color: '#1A7A5E' },
  { initial: 'F', name: 'Fatima Al-Otaibi', role: 'Operations Coordinator', device: 'Tablet', seen: '8m ago', color: '#9E4A1A' },
  { initial: 'A', name: 'Ahmed Al-Hamdan', role: 'Civil Defense Director', device: 'Desktop', seen: '12m ago', color: '#1A3A9E' },
  { initial: 'N', name: 'Nora Al-Qahtani', role: 'GIS Analyst', device: 'Desktop', seen: '15m ago', color: '#9E1A6B' },
];

const REQUEST_TABS = ['All Requests', 'New', 'Under Review', 'Needs Modification', 'Completed'];
const REQUESTS = [
  { type: 'Report', status: 'Under Review', title: 'April Flood Risk Assessment Report', requester: 'K', reqName: 'K. Al-Dosari', num: 'REQ-2026-0312', time: '3h ago', color: '#1A5A9E' },
  { type: 'Survey', status: 'Completed', title: 'Post-Event Damage Survey — March Flood', requester: 'F', reqName: 'F. Al-Otaibi', num: 'REQ-2026-0308', time: '1d ago', color: '#22C55E' },
  { type: 'Alert', status: 'New', title: 'Public Alert Template — Dust Storm', requester: 'M', reqName: 'M. Al-Rashidi', num: 'REQ-2026-0311', time: '45m ago', color: '#EAB308' },
  { type: 'SOP', status: 'New', title: 'Updated Flash Flood Response SOP', requester: 'A', reqName: 'A. Al-Hamdan', num: 'REQ-2026-0310', time: '1h ago', color: '#EF4444' },
];

const INCIDENT_TYPE_ICONS: Record<string, string> = {
  flood: '🌊', fire: '🔥', dust: '🌫', accident: '🚗', infrastructure: '🔧', chemical: '⚗️',
};

export default function Home() {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [reqTab, setReqTab] = useState(lang === 'ar' ? t.home.allRequests : 'All Requests');

  const now = new Date();
  const timeStr = now.toLocaleTimeString(lang === 'ar' ? 'ar-SA' : 'en-SA', { hour: '2-digit', minute: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const REQUEST_TABS_LOCALIZED = lang === 'ar'
    ? [t.home.allRequests, t.home.newStatus, t.home.underReview, t.home.needsModification, t.home.completed]
    : ['All Requests', 'New', 'Under Review', 'Needs Modification', 'Completed'];

  const statusBg: Record<string, string> = {
    'New': 'bg-blue-500/20 text-blue-400',
    'Under Review': 'bg-yellow-500/20 text-yellow-400',
    'Needs Modification': 'bg-orange-500/20 text-orange-400',
    'Completed': 'bg-green-500/20 text-green-400',
    'جديد': 'bg-blue-500/20 text-blue-400',
    'قيد المراجعة': 'bg-yellow-500/20 text-yellow-400',
    'يحتاج تعديل': 'bg-orange-500/20 text-orange-400',
    'مكتمل': 'bg-green-500/20 text-green-400',
  };

  return (
    <div className="p-5 space-y-5" style={{ background: '#071A1C', minHeight: '100%' }}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-white text-2xl" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700 }}>
            {t.home.greeting}
          </h1>
          <p className="text-[#5A9A9D] text-sm mt-0.5" style={{ fontFamily: 'Cairo, sans-serif' }}>
            {dateStr} — {timeStr} | {t.home.commandCenter}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
          <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
          <span className="text-[#5A9A9D] text-xs" style={{ fontFamily: 'Cairo, sans-serif' }}>{t.home.liveActive}</span>
        </div>
      </div>

      {/* Quick Links */}
      <div className="flex gap-3">
        {QUICK_LINKS.map(ql => (
          null
        ))}
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Activity Logs */}
        <div className="col-span-1 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1A4A4D]">
            <div className="flex items-center gap-2">
              <Grip size={14} className="text-[#4A7A7D]" />
              <span className="text-sm text-white" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{t.home.activityLogs}</span>
            </div>
            <button className="text-[#4A7A7D] hover:text-white transition-colors"><ExternalLink size={14} /></button>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50 max-h-80 overflow-y-auto">
            <div className="px-4 py-1.5">
              <span className="text-[10px] text-[#4A7A7D] uppercase tracking-widest" style={{ fontFamily: 'Cairo, sans-serif' }}>
                {t.common.today} — {lang === 'ar' ? '٧ أبريل ٢٠٢٦' : 'April 7, 2026'}
              </span>
            </div>
            {ACTIVITY_LOGS.map((log, i) => (
              <div key={i} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5"
                    style={{ background: log.color }}>
                    {log.user}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white truncate" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{log.name}</span>
                      <span className="text-[10px] text-[#4A7A7D] shrink-0 ms-1">{log.time}</span>
                    </div>
                    <p className="text-[11px] text-[#4A9A9D] mt-0.5 truncate" style={{ fontFamily: 'Cairo, sans-serif' }}>{log.action}</p>
                    <p className="text-[10px] text-[#3A7A7D] truncate">{log.detail}</p>
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {[
                        { icon: Monitor, text: log.os },
                        { icon: Chrome, text: log.browser },
                        { icon: MapPin, text: log.location },
                        { icon: Hash, text: log.userId },
                      ].map(({ icon: Icon, text }) => (
                        <span key={text} className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] text-[#4A8A8D]" style={{ background: '#0D3B3E' }}>
                          <Icon size={8} />{text}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Active Users + Incident Logs */}
        <div className="col-span-1 space-y-4">
          {/* Active Users */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1A4A4D]">
              <div className="flex items-center gap-2">
                <Grip size={14} className="text-[#4A7A7D]" />
                <span className="text-sm text-white" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{t.home.activeUsers}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-400">{ACTIVE_USERS.length} {t.common.online}</span>
              </div>
              <ExternalLink size={14} className="text-[#4A7A7D] cursor-pointer hover:text-white" />
            </div>
            <div className="p-3 grid grid-cols-2 gap-2">
              {ACTIVE_USERS.map((u, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: '#0D3B3E' }}>
                  <div className="relative">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: u.color }}>
                      {u.initial}
                    </div>
                    <div className="absolute bottom-0 end-0 w-2 h-2 rounded-full bg-green-400 border border-[#0A2E31]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-white truncate" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{u.name.split(' ')[0]}</p>
                    <p className="text-[9px] text-[#4A8A8D] truncate">{u.seen}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Incident Logs */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1A4A4D]">
              <div className="flex items-center gap-2">
                <Grip size={14} className="text-[#4A7A7D]" />
                <span className="text-sm text-white" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{t.home.incidentLogs}</span>
              </div>
              <button onClick={() => navigate('/incidents')} className="text-[#4A7A7D] hover:text-white transition-colors"><ExternalLink size={14} /></button>
            </div>
            <div className="divide-y divide-[#1A4A4D]/50 max-h-48 overflow-y-auto">
              {INCIDENTS.slice(0, 5).map(inc => (
                <div key={inc.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1A4A4D]/20 transition-colors">
                  <span className="text-base shrink-0">{INCIDENT_TYPE_ICONS[inc.type]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-white truncate" style={{ fontFamily: 'Cairo, sans-serif' }}>{inc.description.slice(0, 45)}...</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] text-[#4A8A8D]">{inc.municipality}</span>
                      <span className="text-[#2A5A5D]">·</span>
                      <span className="text-[10px] text-[#4A8A8D]">{new Date(inc.datetime).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${SEVERITY_BG[inc.riskLevel]} shrink-0`}>
                    {SEVERITY_LABEL[inc.riskLevel]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* My Requests + Inbox */}
        <div className="col-span-1 space-y-4">
          {/* My Requests */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1A4A4D]">
              <div className="flex items-center gap-2">
                <Grip size={14} className="text-[#4A7A7D]" />
                <span className="text-sm text-white" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{t.home.myRequests}</span>
              </div>
              <ExternalLink size={14} className="text-[#4A7A7D] cursor-pointer hover:text-white" />
            </div>
            <div className="flex border-b border-[#1A4A4D] overflow-x-auto">
              {REQUEST_TABS_LOCALIZED.map(tab => (
                <button key={tab} onClick={() => setReqTab(tab)}
                  className={`px-3 py-2 text-[10px] whitespace-nowrap shrink-0 transition-colors ${reqTab === tab ? 'text-[#00E5AA] border-b border-[#00E5AA]' : 'text-[#4A8A8D] hover:text-white'}`}
                  style={{ fontFamily: 'Cairo, sans-serif' }}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="divide-y divide-[#1A4A4D]/50">
              {REQUESTS.map((req, i) => (
                <div key={i} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${statusBg[req.status]}`}>{req.status}</span>
                      <p className="text-[11px] text-white mt-1 leading-tight" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{req.title}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] text-white font-bold" style={{ background: req.color }}>{req.requester}</div>
                        <span className="text-[10px] text-[#4A8A8D]">{req.reqName}</span>
                        <span className="text-[#2A5A5D]">·</span>
                        <span className="text-[10px] text-[#4A8A8D]">{req.num}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#4A7A7D] shrink-0">{req.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1A4A4D]">
              <div className="flex items-center gap-2">
                <Grip size={14} className="text-[#4A7A7D]" />
                <span className="text-sm text-white" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{t.home.recentAlerts}</span>
              </div>
              <button onClick={() => navigate('/alerts')} className="text-[#4A7A7D] hover:text-white transition-colors"><ExternalLink size={14} /></button>
            </div>
            <div className="divide-y divide-[#1A4A4D]/50">
              {ALERTS_DATA.slice(0, 3).map(alert => (
                <div key={alert.id} className="flex items-start gap-3 px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                  {alert.severity === 'urgent'
                    ? <AlertTriangle size={14} className="text-red-400 mt-0.5 shrink-0" />
                    : <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
                  }
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-white truncate" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>{alert.title}</p>
                    <p className="text-[10px] text-[#4A8A8D] mt-0.5">{alert.creator} · {new Date(alert.timestamp).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${alert.severity === 'urgent' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                    {alert.severity === 'urgent' ? t.home.urgent : t.home.update}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}