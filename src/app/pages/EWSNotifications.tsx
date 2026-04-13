import { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { ALERTS_DATA } from '../data/incidents';
import { useLanguage } from '../context/LanguageContext';

const ALL_ALERTS = [
  ...ALERTS_DATA,
  {
    id: 'ALT-2026-0137',
    severity: 'update' as const,
    title: 'All-Clear — Al Jubail Industrial Zone Flood',
    description: 'Water levels have receded in the Al Jubail Industrial Zone. Road access restored. Damage assessment teams have been deployed.',
    creator: 'Eng. Tariq Al-Mansouri',
    creatorRole: 'Industrial Safety Officer',
    timestamp: '2026-04-06T20:00:00',
    affectedAreas: ['Al Jubail Industrial Zone', 'SABIC Complex Zone 4'],
    channels: ['Email'],
    acknowledged: { read: 22, total: 22 },
  },
  {
    id: 'ALT-2026-0136',
    severity: 'urgent' as const,
    title: 'ARAMCO Abqaiq Facility Dust Storm Advisory',
    description: 'Extreme dust storm conditions expected Thursday 10/04. ARAMCO has issued internal advisory for Abqaiq processing complex. Operational restrictions may apply.',
    creator: 'Saudi Aramco EHS',
    creatorRole: 'Environmental Health & Safety',
    timestamp: '2026-04-06T17:30:00',
    affectedAreas: ['Abqaiq Processing Complex', 'Highway 65 Sector', 'Buqayq Residential Area'],
    channels: ['API Push', 'Email'],
    acknowledged: { read: 7, total: 10 },
  },
  {
    id: 'ALT-2026-0135',
    severity: 'update' as const,
    title: 'King Fahd Causeway Weather Advisory',
    description: 'Reduced visibility expected on King Fahd Causeway Thursday 10/04 due to dust storm. Speed restrictions will be enforced. Plan travel accordingly.',
    creator: 'Bahrain-Saudi Causeway Authority',
    creatorRole: 'Operations',
    timestamp: '2026-04-06T15:00:00',
    affectedAreas: ['King Fahd Causeway', 'Al Khobar Port', 'Bay Area'],
    channels: ['SMS', 'Social Media'],
    acknowledged: { read: 18, total: 24 },
  },
];

const SEV_STYLES: Record<string, { badge: string; border: string }> = {
  urgent: { badge: 'bg-red-900/60 text-red-300 border-red-800', border: 'border-l-red-500' },
  update: { badge: 'bg-green-900/60 text-green-300 border-green-800', border: 'border-l-green-500' },
  warning: { badge: 'bg-yellow-900/60 text-yellow-300 border-yellow-800', border: 'border-l-yellow-500' },
};

export default function EWSNotifications() {
  const [expandedAreas, setExpandedAreas] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const { t } = useLanguage();

  const totalPages = Math.ceil(ALL_ALERTS.length / itemsPerPage);
  const paged = ALL_ALERTS.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const toggleAreas = (id: string) => {
    setExpandedAreas(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">{t.ewsNotifications.title}</h2>
          <p className="text-[#5A9A9D] text-sm">{t.ewsNotifications.subtitle}</p>
        </div>
        <button className="px-4 py-2 rounded-lg text-xs text-[#5A9A9D] border border-[#1A4A4D] hover:text-white transition-colors">
          Alert Templates
        </button>
      </div>

      {/* Severity summary */}
      <div className="flex gap-3">
        {[
          { label: 'Critical', color: '#7F1D1D', count: 0 },
          { label: 'Urgent', color: '#EF4444', count: ALL_ALERTS.filter(a => a.severity === 'urgent').length },
          { label: 'Warning', color: '#EAB308', count: 0 },
          { label: 'Watch', color: '#F97316', count: 0 },
          { label: 'Advisory', color: '#3B82F6', count: 0 },
          { label: 'Update', color: '#22C55E', count: ALL_ALERTS.filter(a => a.severity === 'update').length },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#1A4A4D]" style={{ background: '#0A2E31' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
            <span className="text-[11px] text-[#5A9A9D]">{item.label}</span>
            <span className="text-xs font-bold" style={{ color: item.color }}>{item.count}</span>
          </div>
        ))}
      </div>

      {/* Alert list */}
      <div className="space-y-3">
        {paged.map(alert => {
          const style = SEV_STYLES[alert.severity] || SEV_STYLES.update;
          const areasExpanded = expandedAreas.includes(alert.id);

          return (
            <div key={alert.id} className={`rounded-xl border-l-4 ${style.border} border-y border-r border-[#1A4A4D] overflow-hidden`}
              style={{ background: '#0A2E31' }}>
              <div className="px-5 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${style.badge}`}>
                        {alert.severity}
                      </span>
                      <span className="text-[10px] text-[#4A7A7D]">
                        {new Date(alert.timestamp).toLocaleString('en-SA', {
                          day: '2-digit', month: 'short', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                      <span className="text-[10px] text-[#3A6A6D]">{alert.id}</span>
                    </div>

                    <h3 className="text-white font-bold mb-1.5 leading-snug">{alert.title}</h3>
                    <p className="text-[11px] text-[#5A9A9D] leading-relaxed mb-3">{alert.description}</p>

                    {/* Affected areas */}
                    <div className="flex items-start gap-2 flex-wrap">
                      <span className="text-[10px] text-[#4A7A7D] shrink-0 mt-1">Affected Areas:</span>
                      {(areasExpanded ? alert.affectedAreas : alert.affectedAreas.slice(0, 4)).map(area => (
                        <span key={area} className="px-2 py-0.5 rounded-full text-[10px] text-[#6DB5B8]" style={{ background: '#0D3B3E' }}>{area}</span>
                      ))}
                      {alert.affectedAreas.length > 4 && (
                        <button onClick={() => toggleAreas(alert.id)}
                          className="px-2 py-0.5 rounded-full text-[10px] text-[#4A7A7D] border border-[#1A4A4D] flex items-center gap-0.5 hover:text-white transition-colors">
                          {areasExpanded ? 'Show less' : `+${alert.affectedAreas.length - 4}`}
                          <ChevronDown size={9} className={`transition-transform ${areasExpanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>

                    {/* Read status */}
                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#1A4A4D]">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-[#4A7A7D]">Read by</span>
                        <span className="text-[10px] text-white">{alert.acknowledged.read}</span>
                        <span className="text-[10px] text-[#4A7A7D]">of {alert.acknowledged.total}</span>
                        <div className="w-20 h-1.5 rounded-full bg-[#1A4A4D] overflow-hidden">
                          <div className="h-full rounded-full bg-[#1A6B6E]"
                            style={{ width: `${(alert.acknowledged.read / alert.acknowledged.total) * 100}%` }} />
                        </div>
                      </div>
                      <span className="text-[10px] text-[#4A7A7D]">
                        By: {alert.creator} · {alert.creatorRole}
                      </span>
                      <div className="flex gap-1.5 ml-auto">
                        {alert.channels.map(ch => (
                          <span key={ch} className="px-1.5 py-0.5 rounded text-[9px] text-[#5A9A9D]" style={{ background: '#0D3B3E' }}>{ch}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-[#4A8A8D]">Items per page:</span>
          <select value={itemsPerPage} onChange={e => { setItemsPerPage(+e.target.value); setPage(1); }}
            className="px-2 py-1 rounded text-xs text-[#8CCACC] border border-[#1A4A4D] bg-[#0A2E31] outline-none"
            style={{ fontFamily: 'Cairo, sans-serif' }}>
            {[5, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <span className="text-[11px] text-[#4A8A8D]">Showing {Math.min((page - 1) * itemsPerPage + 1, ALL_ALERTS.length)}–{Math.min(page * itemsPerPage, ALL_ALERTS.length)} of {ALL_ALERTS.length}</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setPage(1)} disabled={page === 1}
            className="px-2 py-1 rounded text-[11px] text-[#4A7A7D] hover:text-white disabled:opacity-30 transition-colors">First</button>
          <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
            className="w-7 h-7 flex items-center justify-center rounded text-[#4A7A7D] hover:text-white disabled:opacity-30 transition-colors">
            <ChevronLeft size={14} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i + 1} onClick={() => setPage(i + 1)}
              className={`w-7 h-7 flex items-center justify-center rounded text-xs transition-colors ${page === i + 1 ? 'bg-[#1A6B6E] text-white' : 'text-[#4A7A7D] hover:text-white'}`}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
            className="w-7 h-7 flex items-center justify-center rounded text-[#4A7A7D] hover:text-white disabled:opacity-30 transition-colors">
            <ChevronRight size={14} />
          </button>
          <button onClick={() => setPage(totalPages)} disabled={page === totalPages}
            className="px-2 py-1 rounded text-[11px] text-[#4A7A7D] hover:text-white disabled:opacity-30 transition-colors">Last</button>
        </div>
      </div>
    </div>
  );
}