import { useState } from 'react';
import { Plus, Save, GitBranch, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ESCALATION_RULES = [
  { id: 'RULE-001', condition: 'Precipitation Rate', operator: '>=', value: '2.0 mm/h', scope: 'Al Qatif, Ras Tanura', active: true, level: 3 },
  { id: 'RULE-002', condition: 'Wind Speed', operator: '>=', value: '45 km/h', scope: 'All Municipalities', active: true, level: 2 },
  { id: 'RULE-003', condition: 'Drainage Capacity', operator: '>=', value: '85%', scope: 'Dammam, Al Khobar', active: true, level: 2 },
  { id: 'RULE-004', condition: 'Temperature', operator: '>=', value: '42°C', scope: 'All Municipalities', active: false, level: 1 },
];

const ACTIVE_ESCALATIONS = [
  { id: 'ESC-2026-0041', event: 'Flash Flood — Al Qatif Coastal Zone', level: 2, color: '#EF4444', since: '08:42', trigger: 'Precip 1.8 mm/h ≥ threshold 1.0 mm/h' },
  { id: 'ESC-2026-0040', event: 'Flash Flood — Ras Tanura Terminal Road', level: 2, color: '#EF4444', since: '16:10 (prev day)', trigger: 'Precip 2.1 mm/h ≥ threshold 1.0 mm/h' },
  { id: 'ESC-2026-0039', event: 'Flash Flood — King Abdulaziz Road Dammam', level: 3, color: '#7F1D1D', since: '09:14', trigger: 'Active Incident + Drainage 72% + Precip 1.2 mm/h' },
];

const AUDIT_LOG = [
  { time: '09:20', event: 'INC-2026-0874 created', condition: 'Precip 1.2 mm/h ≥ 1.0 mm/h', action: 'Auto-created incident + sent alert', recipients: 18 },
  { time: '09:15', event: 'ESC-2026-0039 → Level 3', condition: 'No resolution after 30 min', action: 'Civil Defense Director notified via SMS', recipients: 5 },
  { time: '08:45', event: 'ESC-2026-0041 triggered', condition: 'Precip 1.8 mm/h ≥ 1.0 mm/h', action: 'Operations team alerted via QTalk + email', recipients: 12 },
  { time: '08:00', event: 'Alert ALT-2026-0142 sent', condition: 'Manual trigger by Dr. Al-Rashidi', action: 'SMS + Email + API Push distributed', recipients: 31 },
];

export default function EWSEscalation() {
  const [rules, setRules] = useState(ESCALATION_RULES);
  const { t } = useLanguage();

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <div>
        <h2 className="text-white text-lg font-bold">{t.ewsEscalation.title}</h2>
        <p className="text-[#5A9A9D] text-sm">{t.ewsEscalation.subtitle}</p>
      </div>

      {/* Active Escalations */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <h3 className="text-white text-sm font-bold">Active Escalations Dashboard</h3>
        </div>
        <div className="p-4 grid grid-cols-3 gap-4">
          {ACTIVE_ESCALATIONS.map(esc => (
            <div key={esc.id} className="p-4 rounded-xl border" style={{ background: '#0D3B3E', borderColor: esc.color + '40' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-[#4A8A8D]">{esc.id}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white" style={{ background: esc.color }}>LEVEL {esc.level}</span>
              </div>
              <p className="text-xs text-white font-medium leading-snug mb-2">{esc.event}</p>
              <p className="text-[10px] text-[#4A8A8D]">Since: {esc.since}</p>
              <p className="text-[10px] text-[#3A6A6D] mt-1">{esc.trigger}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Escalation Rules */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
            <h3 className="text-white text-sm font-bold">Escalation Rules</h3>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs text-[#00E5AA] border border-[#1A4A4D] hover:bg-[#1A4A4D]/50 transition-colors">
              <Plus size={12} />Add Rule
            </button>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50">
            {rules.map(rule => (
              <div key={rule.id} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono text-[#4A7A7D]">{rule.id}</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-blue-500/20 text-blue-400">Level {rule.level}</span>
                    </div>
                    <p className="text-xs text-white">
                      <span className="text-[#8CCACC]">{rule.condition}</span>
                      {' '}<span className="text-yellow-400">{rule.operator}</span>
                      {' '}<span className="text-white font-bold">{rule.value}</span>
                    </p>
                    <p className="text-[10px] text-[#4A7A7D] mt-0.5">Scope: {rule.scope}</p>
                  </div>
                  <button onClick={() => setRules(prev => prev.map(r => r.id === rule.id ? {...r, active: !r.active} : r))}
                    className={`w-9 h-5 rounded-full transition-all relative shrink-0 ${rule.active ? 'bg-[#00E5AA]' : 'bg-[#1A4A4D]'}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${rule.active ? 'left-4.5' : 'left-0.5'}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Escalation Chains */}
        <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">Escalation Chains</h3>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-3">
              {[
                { level: 1, title: 'Level 1', delay: 'Immediate', actions: ['📧 Email', '💬 QTalk'], recipients: 12, color: '#EAB308' },
                { level: 2, title: 'Level 2', delay: '+30 min', actions: ['📱 SMS', '🔔 Alert', '📋 Incident'], recipients: 8, color: '#F97316' },
                { level: 3, title: 'Level 3', delay: '+60 min', actions: ['📱 SMS', '🚨 SOP', '👮 Civil Def'], recipients: 5, color: '#EF4444' },
              ].map((level, i) => (
                <div key={level.level} className="flex items-center gap-3">
                  <div className="p-3 rounded-xl border flex-1" style={{ background: '#0D3B3E', borderColor: level.color + '40', minWidth: 120 }}>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white mb-2 inline-block" style={{ background: level.color }}>
                      {level.title}
                    </span>
                    <p className="text-[10px] text-[#5A9A9D] mb-2">{level.delay}</p>
                    {level.actions.map(a => <p key={a} className="text-[10px] text-[#8CCACC]">{a}</p>)}
                    <p className="text-[10px] text-[#4A7A7D] mt-1">{level.recipients} recipients</p>
                  </div>
                  {i < 2 && <ChevronRight size={14} className="text-[#4A7A7D] shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Audit Trail */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">Escalation Audit Trail — Today 07/04/2026</h3>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
              {['Time', 'Event', 'Trigger Condition', 'Auto-Action', 'Recipients'].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-[#4A8A8D] font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {AUDIT_LOG.map((log, i) => (
              <tr key={i} className="border-b border-[#1A4A4D]/40 hover:bg-[#1A4A4D]/20 transition-colors">
                <td className="px-4 py-2.5 text-[#5A9A9D] font-mono whitespace-nowrap">{log.time}</td>
                <td className="px-4 py-2.5 text-white">{log.event}</td>
                <td className="px-4 py-2.5 text-[#8CCACC]">{log.condition}</td>
                <td className="px-4 py-2.5 text-[#5A9A9D]">{log.action}</td>
                <td className="px-4 py-2.5 text-center text-white font-mono">{log.recipients}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}