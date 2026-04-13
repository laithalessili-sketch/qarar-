import { useLanguage } from '../context/LanguageContext';
import { useState } from 'react';
import {
  CheckSquare, Square, ChevronDown, ChevronRight,
  Clock, User, AlertTriangle, CheckCircle, Circle,
  Plus, Play, Pause,
} from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

type TaskStatus = 'done' | 'in-progress' | 'pending' | 'blocked';
type Priority = 'critical' | 'high' | 'medium' | 'low';

interface Task {
  id: string;
  title: string;
  assignee: string;
  role: string;
  municipality: string;
  status: TaskStatus;
  priority: Priority;
  dueTime: string;
  sop: string;
}

const ACTIVE_EVENTS = [
  {
    id: 'EVT-2026-0041', title: 'Flash Flood — Al Qatif Coastal Zone', level: 2,
    since: '07/04/2026 08:42', municipalities: ['Al Qatif', 'Ras Tanura'],
    completion: 64, color: '#EF4444',
  },
  {
    id: 'EVT-2026-0039', title: 'Flash Flood — King Abdulaziz Road, Dammam', level: 3,
    since: '07/04/2026 09:14', municipalities: ['Dammam', 'Al Khobar'],
    completion: 38, color: '#7F1D1D',
  },
  {
    id: 'EVT-2026-0038', title: 'Thunderstorm Watch — Al-Ahsa Region', level: 1,
    since: '07/04/2026 06:00', municipalities: ['Al-Ahsa', 'Abqaiq'],
    completion: 80, color: '#EAB308',
  },
];

const TASKS: Task[] = [
  { id: 'T-001', title: 'Deploy flood barriers — Corniche Road, Al Qatif', assignee: 'Eng. Abdulrahman Al-Sayed', role: 'Civil Defense Lead', municipality: 'Al Qatif', status: 'done', priority: 'critical', dueTime: '09:00', sop: 'SOP-FL-002' },
  { id: 'T-002', title: 'Activate emergency pumping stations — Zone 4', assignee: 'Eng. Salma Hassan', role: 'Infrastructure Engineer', municipality: 'Al Qatif', status: 'in-progress', priority: 'critical', dueTime: '09:30', sop: 'SOP-FL-004' },
  { id: 'T-003', title: 'Evacuate residents — Low-lying Sectors 12–14', assignee: 'Col. Majed Al-Rashidi', role: 'Emergency Coordinator', municipality: 'Al Qatif', status: 'in-progress', priority: 'high', dueTime: '10:00', sop: 'SOP-EV-001' },
  { id: 'T-004', title: 'Set up temporary shelter — Al Qatif Sports Hall', assignee: 'Dr. Noura Al-Hamdan', role: 'Social Affairs Director', municipality: 'Al Qatif', status: 'pending', priority: 'high', dueTime: '10:30', sop: 'SOP-SH-003' },
  { id: 'T-005', title: 'Road closure — Highway 605 intersection', assignee: 'Traffic Ops Center', role: 'Traffic Management', municipality: 'Ras Tanura', status: 'done', priority: 'medium', dueTime: '08:50', sop: 'SOP-TR-007' },
  { id: 'T-006', title: 'Deploy water rescue unit — King Abdulaziz Road', assignee: 'Rescue Team Alpha', role: 'SAR Unit', municipality: 'Dammam', status: 'in-progress', priority: 'critical', dueTime: '09:45', sop: 'SOP-SAR-001' },
  { id: 'T-007', title: 'Coordinate with ARAMCO — Abqaiq facility check', assignee: 'Liaison Officer', role: 'Industrial Coordinator', municipality: 'Abqaiq', status: 'pending', priority: 'medium', dueTime: '11:00', sop: 'SOP-IND-002' },
  { id: 'T-008', title: 'Issue public advisory — Al-Ahsa thunderstorm', assignee: 'Media Relations', role: 'Communications Officer', municipality: 'Al-Ahsa', status: 'blocked', priority: 'high', dueTime: '09:15', sop: 'SOP-COM-001' },
];

const SOP_CHECKLIST = [
  { id: 'SOP-FL-002', title: 'Flash Flood Response — Barrier Deployment', steps: [
    { step: 'Alert maintenance teams via QTalk', done: true },
    { step: 'Confirm barrier inventory at depot', done: true },
    { step: 'Deploy to Corniche Road priority sections', done: true },
    { step: 'Secondary barrier placement — Storm drains', done: false },
    { step: 'Inspect & report barrier integrity', done: false },
  ]},
  { id: 'SOP-EV-001', title: 'Evacuation Protocol — Residential Zones', steps: [
    { step: 'Identify at-risk households in affected sectors', done: true },
    { step: 'Dispatch door-to-door teams', done: true },
    { step: 'Activate SMS evacuation advisory', done: false },
    { step: 'Coordinate transport to shelter points', done: false },
    { step: 'Register evacuees and issue meal tickets', done: false },
  ]},
];

const STATUS_STYLES: Record<TaskStatus, { bg: string; text: string; label: string; Icon: React.ElementType }> = {
  done:        { bg: '#00E5AA20', text: '#00E5AA', label: 'Done',        Icon: CheckCircle },
  'in-progress': { bg: '#EAB30820', text: '#EAB308', label: 'In Progress', Icon: Play },
  pending:     { bg: '#5A9A9D20', text: '#5A9A9D', label: 'Pending',     Icon: Circle },
  blocked:     { bg: '#EF444420', text: '#EF4444', label: 'Blocked',     Icon: Pause },
};

const PRIORITY_STYLES: Record<Priority, { color: string; bg: string }> = {
  critical: { color: '#EF4444', bg: '#EF444420' },
  high:     { color: '#F97316', bg: '#F9731620' },
  medium:   { color: '#EAB308', bg: '#EAB30820' },
  low:      { color: '#5A9A9D', bg: '#5A9A9D20' },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function EWSResponsePlanning() {
  const [selectedEvent, setSelectedEvent] = useState(ACTIVE_EVENTS[0].id);
  const [expandedSop, setExpandedSop] = useState<string | null>('SOP-FL-002');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const { t } = useLanguage();

  const filteredTasks = statusFilter === 'all' ? TASKS : TASKS.filter(t => t.status === statusFilter);

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsResponsePlanning.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsResponsePlanning.subtitle}</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#00E5AA] border border-[#1A6B6E] hover:bg-[#1A6B6E]/30 transition-colors">
          <Plus size={12} />
          New Response Plan
        </button>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Active Events', value: ACTIVE_EVENTS.length, color: '#EF4444' },
          { label: 'Tasks In Progress', value: TASKS.filter(t => t.status === 'in-progress').length, color: '#EAB308' },
          { label: 'Tasks Completed', value: TASKS.filter(t => t.status === 'done').length, color: '#00E5AA' },
          { label: 'Blocked Tasks', value: TASKS.filter(t => t.status === 'blocked').length, color: '#EF4444' },
        ].map(k => (
          <div key={k.label} className="p-4 rounded-xl border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
            <p className="text-[10px] text-[#4A8A8D] mb-1">{k.label}</p>
            <p className="text-3xl font-bold font-mono" style={{ color: k.color }}>{k.value}</p>
          </div>
        ))}
      </div>

      {/* Active event cards */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <h3 className="text-white text-sm font-bold">Active Response Events</h3>
        </div>
        <div className="p-4 grid grid-cols-3 gap-4">
          {ACTIVE_EVENTS.map(ev => (
            <button
              key={ev.id}
              onClick={() => setSelectedEvent(ev.id)}
              className="p-4 rounded-xl border text-left transition-all"
              style={{
                background: selectedEvent === ev.id ? 'rgba(26,107,110,0.3)' : '#0D3B3E',
                borderColor: selectedEvent === ev.id ? ev.color : '#1A4A4D',
                fontFamily: 'Cairo, sans-serif',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-mono text-[#4A8A8D]">{ev.id}</span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded text-white" style={{ background: ev.color }}>
                  LVL {ev.level}
                </span>
              </div>
              <p className="text-xs text-white font-medium leading-snug mb-2">{ev.title}</p>
              <div className="flex gap-1 flex-wrap mb-2">
                {ev.municipalities.map(m => (
                  <span key={m} className="text-[9px] px-1.5 py-0.5 rounded text-[#6DB5B8]" style={{ background: '#1A4A4D' }}>{m}</span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${ev.completion}%`, background: ev.color }} />
                </div>
                <span className="text-[10px] font-mono" style={{ color: ev.color }}>{ev.completion}%</span>
              </div>
              <p className="text-[9px] text-[#4A7A7D] mt-1 flex items-center gap-1">
                <Clock size={8} /> Since {ev.since.split(' ')[1]}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-5">
        {/* Task list (col-span-3) */}
        <div className="col-span-3 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D] flex items-center justify-between">
            <h3 className="text-white text-sm font-bold">Response Tasks</h3>
            <div className="flex gap-1">
              {(['all', 'in-progress', 'pending', 'blocked', 'done'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className="px-2 py-1 rounded text-[9px] transition-all capitalize"
                  style={{
                    background: statusFilter === s ? '#1A6B6E' : '#0D3B3E',
                    color: statusFilter === s ? '#fff' : '#5A9A9D',
                    fontFamily: 'Cairo, sans-serif',
                  }}
                >
                  {s === 'all' ? 'All' : s.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50">
            {filteredTasks.map(task => {
              const st = STATUS_STYLES[task.status];
              const pr = PRIORITY_STYLES[task.priority];
              const StatusIcon = st.Icon;
              return (
                <div key={task.id} className="px-4 py-3 hover:bg-[#1A4A4D]/20 transition-colors">
                  <div className="flex items-start gap-3">
                    <StatusIcon size={14} color={st.text} className="mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-xs text-white font-medium">{task.title}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded font-bold uppercase" style={{ background: pr.bg, color: pr.color }}>
                          {task.priority}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="flex items-center gap-1 text-[9px] text-[#4A8A8D]">
                          <User size={8} />{task.assignee}
                        </span>
                        <span className="text-[9px] text-[#3A6A6D]">{task.municipality}</span>
                        <span className="flex items-center gap-1 text-[9px] text-[#4A8A8D]">
                          <Clock size={8} />Due {task.dueTime}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: '#0D3B3E', color: '#5A9A9D' }}>
                          {task.sop}
                        </span>
                      </div>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded shrink-0" style={{ background: st.bg, color: st.text }}>
                      {st.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SOP Checklists (col-span-2) */}
        <div className="col-span-2 rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
          <div className="px-4 py-3 border-b border-[#1A4A4D]">
            <h3 className="text-white text-sm font-bold">SOP Checklists</h3>
            <p className="text-[10px] text-[#4A8A8D]">Active standard operating procedures</p>
          </div>
          <div className="divide-y divide-[#1A4A4D]/50">
            {SOP_CHECKLIST.map(sop => {
              const doneCount = sop.steps.filter(s => s.done).length;
              const pct = Math.round((doneCount / sop.steps.length) * 100);
              const isOpen = expandedSop === sop.id;
              return (
                <div key={sop.id}>
                  <button
                    onClick={() => setExpandedSop(isOpen ? null : sop.id)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#1A4A4D]/20 transition-colors text-left"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                  >
                    {isOpen ? <ChevronDown size={12} color="#5A9A9D" /> : <ChevronRight size={12} color="#5A9A9D" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white font-medium">{sop.id}</p>
                      <p className="text-[9px] text-[#5A9A9D] truncate">{sop.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1 rounded-full bg-[#1A4A4D] overflow-hidden">
                        <div className="h-full rounded-full bg-[#1A6B6E]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[9px] font-mono text-[#00E5AA]">{doneCount}/{sop.steps.length}</span>
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3 space-y-2">
                      {sop.steps.map((step, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          {step.done
                            ? <CheckSquare size={12} color="#00E5AA" className="shrink-0" />
                            : <Square size={12} color="#4A8A8D" className="shrink-0" />}
                          <span className="text-[10px]" style={{ color: step.done ? '#C8EAEB' : '#5A9A9D' }}>{step.step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Response timeline */}
          <div className="border-t border-[#1A4A4D] px-4 py-3">
            <p className="text-[10px] text-[#4A8A8D] mb-3 font-medium uppercase tracking-wider">Response Timeline — EVT-2026-0041</p>
            <div className="space-y-3">
              {[
                { time: '08:42', label: 'Escalation triggered', type: 'trigger' },
                { time: '08:45', label: 'Operations team alerted', type: 'action' },
                { time: '09:00', label: 'Flood barriers deployed — Corniche', type: 'done' },
                { time: '09:14', label: 'Pumping stations activated', type: 'in-progress' },
                { time: '10:00', label: 'Evacuation target deadline', type: 'pending' },
              ].map((evt, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[9px] font-mono text-[#4A8A8D] shrink-0 w-10">{evt.time}</span>
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    evt.type === 'done' ? 'bg-[#00E5AA]' :
                    evt.type === 'in-progress' ? 'bg-[#EAB308] animate-pulse' :
                    evt.type === 'trigger' ? 'bg-[#EF4444]' : 'bg-[#1A4A4D]'
                  }`} />
                  <span className="text-[10px]" style={{ color: evt.type === 'pending' ? '#4A8A8D' : '#C8EAEB' }}>
                    {evt.label}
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