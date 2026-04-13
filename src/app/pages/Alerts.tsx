import { useState } from 'react';
import { Search, Plus, MoreVertical, AlertTriangle, Info, CheckCircle, ChevronRight } from 'lucide-react';
import { ALERTS_DATA } from '../data/incidents';
import { MUNICIPALITIES } from '../data/municipalities';

function CreateAlertDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />}
      <div className={`fixed right-0 top-0 bottom-0 w-96 z-50 border-l border-[#1A4A4D] flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ background: '#0A2E31', fontFamily: 'Cairo, sans-serif' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">Create Alert</h3>
          <button onClick={onClose} className="text-[#4A7A7D] hover:text-white text-xl leading-none">×</button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div>
            <label className="block text-xs text-[#5A9A9D] mb-1.5">Alert Type</label>
            <div className="grid grid-cols-3 gap-2">
              {['Urgent', 'Warning', 'Update'].map(type => (
                <button key={type} className={`py-2 rounded-lg text-xs border transition-colors ${type === 'Urgent' ? 'bg-red-500/20 text-red-400 border-red-500/40' : type === 'Warning' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40' : 'bg-green-500/20 text-green-400 border-green-500/40'}`}>
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#5A9A9D] mb-1.5">Alert Title</label>
            <input className="w-full px-3 py-2.5 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0D3B3E] outline-none focus:border-[#1A6B6E]" style={{ fontFamily: 'Cairo, sans-serif' }} />
          </div>
          <div>
            <label className="block text-xs text-[#5A9A9D] mb-1.5">Affected Municipalities</label>
            <div className="grid grid-cols-2 gap-2">
              {MUNICIPALITIES.map(m => (
                <label key={m.id} className="flex items-center gap-2 text-xs text-[#8CCACC] cursor-pointer">
                  <input type="checkbox" className="accent-[#1A6B6E]" />
                  {m.nameEn}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#5A9A9D] mb-1.5">Description</label>
            <textarea rows={4} className="w-full px-3 py-2.5 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0D3B3E] outline-none focus:border-[#1A6B6E] resize-none" style={{ fontFamily: 'Cairo, sans-serif' }} />
          </div>
          <div>
            <label className="block text-xs text-[#5A9A9D] mb-2">Distribution Channels</label>
            {['SMS Broadcast', 'Email Distribution', 'API Push', 'Social Media'].map(ch => (
              <label key={ch} className="flex items-center gap-2 text-xs text-[#8CCACC] cursor-pointer py-1.5">
                <input type="checkbox" className="accent-[#1A6B6E]" />
                {ch}
              </label>
            ))}
          </div>
        </div>
        <div className="p-5 border-t border-[#1A4A4D] flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-xs text-[#5A9A9D] border border-[#1A4A4D] hover:text-white transition-colors">Cancel</button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-xs text-white bg-[#1A6B6E] hover:bg-[#00A8AA] transition-colors">Send Alert</button>
        </div>
      </div>
    </>
  );
}

const SEVERITY_STYLES: Record<string, { border: string; icon: React.ElementType; badge: string; color: string }> = {
  urgent: { border: 'border-l-red-500', icon: AlertTriangle, badge: 'bg-red-900/60 text-red-400', color: 'text-red-400' },
  update: { border: 'border-l-green-500', icon: CheckCircle, badge: 'bg-green-900/60 text-green-400', color: 'text-green-400' },
  warning: { border: 'border-l-yellow-500', icon: Info, badge: 'bg-yellow-900/60 text-yellow-400', color: 'text-yellow-400' },
};

export default function Alerts() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = ALERTS_DATA.filter(a => {
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || a.severity === typeFilter.toLowerCase();
    return matchSearch && matchType;
  });

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif', background: '#071A1C', minHeight: '100%' }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">Alerts Management</h2>
          <p className="text-[#5A9A9D] text-sm">Al Sharqiyah — Eastern Province · {ALERTS_DATA.length} active alerts</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Urgent Alerts', count: ALERTS_DATA.filter(a => a.severity === 'urgent').length, color: '#EF4444' },
          { label: 'Update Alerts', count: ALERTS_DATA.filter(a => a.severity === 'update').length, color: '#22C55E' },
          { label: 'Total Recipients', count: ALERTS_DATA.reduce((s, a) => s + a.acknowledged.total, 0), color: '#1A6B6E' },
        ].map(card => (
          <div key={card.label} className="p-4 rounded-xl border border-[#1A4A4D] flex items-center gap-3" style={{ background: '#0A2E31' }}>
            <div className="text-3xl font-bold font-mono" style={{ color: card.color }}>{card.count}</div>
            <p className="text-xs text-[#8CCACC]">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A7A7D]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search alerts..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0A2E31] outline-none focus:border-[#1A6B6E] placeholder-[#3A6A6D]"
            style={{ fontFamily: 'Cairo, sans-serif' }} />
        </div>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
          className="px-3 py-2 rounded-lg text-xs text-[#8CCACC] border border-[#1A4A4D] bg-[#0A2E31] outline-none"
          style={{ fontFamily: 'Cairo, sans-serif' }}>
          <option>All</option>
          <option>Urgent</option>
          <option>Warning</option>
          <option>Update</option>
        </select>
        <button onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs text-white bg-[#1A6B6E] hover:bg-[#00A8AA] transition-colors">
          <Plus size={13} />Create Alert
        </button>
      </div>

      {/* Alert list */}
      <div className="space-y-3">
        {filtered.map(alert => {
          const style = SEVERITY_STYLES[alert.severity] || SEVERITY_STYLES.update;
          const Icon = style.icon;
          const isExpanded = expandedId === alert.id;

          return (
            <div key={alert.id} className={`rounded-xl border border-l-4 ${style.border} border-[#1A4A4D] overflow-hidden transition-all cursor-pointer hover:border-[#1A6B6E] hover:border-l-current`}
              style={{ background: '#0A2E31' }}
              onClick={() => setExpandedId(isExpanded ? null : alert.id)}>
              <div className="px-5 py-4">
                <div className="flex items-start gap-4">
                  <Icon size={18} className={style.color + ' shrink-0 mt-0.5'} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${style.badge}`}>
                        {alert.severity}
                      </span>
                      <span className="text-[10px] text-[#4A7A7D]">
                        {new Date(alert.timestamp).toLocaleString('en-SA', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className="text-[10px] text-[#4A7A7D]">{alert.id}</span>
                    </div>
                    <h3 className="text-white text-sm font-bold mt-2 leading-snug">{alert.title}</h3>
                    <p className="text-[11px] text-[#5A9A9D] mt-1 leading-relaxed">{alert.description}</p>

                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <span className="text-[10px] text-[#4A7A7D]">Affected Areas:</span>
                      {alert.affectedAreas.slice(0, isExpanded ? undefined : 3).map(area => (
                        <span key={area} className="px-2 py-0.5 rounded-full text-[10px] text-[#6DB5B8]" style={{ background: '#0D3B3E' }}>{area}</span>
                      ))}
                      {!isExpanded && alert.affectedAreas.length > 3 && (
                        <button className="px-2 py-0.5 rounded-full text-[10px] text-[#4A7A7D] border border-[#1A4A4D] flex items-center gap-0.5">
                          +{alert.affectedAreas.length - 3} <ChevronRight size={9} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0 space-y-2">
                    <button className="text-[#4A7A7D] hover:text-white transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[#1A4A4D] grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-[10px] text-[#4A8A8D] mb-1">Creator</p>
                      <p className="text-xs text-white">{alert.creator}</p>
                      <p className="text-[10px] text-[#4A8A8D]">{alert.creator}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#4A8A8D] mb-1">Acknowledgment</p>
                      <p className="text-xs text-white">{alert.acknowledged.read}/{alert.acknowledged.total} read</p>
                      <div className="h-1.5 rounded-full bg-[#1A4A4D] mt-1 overflow-hidden">
                        <div className="h-full rounded-full bg-[#1A6B6E]" style={{ width: `${(alert.acknowledged.read / alert.acknowledged.total) * 100}%` }} />
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#4A8A8D] mb-1">Channels</p>
                      <div className="flex gap-1 flex-wrap">
                        {alert.channels.map(ch => (
                          <span key={ch} className="px-1.5 py-0.5 rounded text-[9px] text-[#6DB5B8]" style={{ background: '#0D3B3E' }}>{ch}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <CreateAlertDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
