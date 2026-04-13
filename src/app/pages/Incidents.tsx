import { useState } from 'react';
import { Search, Plus, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import { INCIDENTS, Incident } from '../data/incidents';
import { MUNICIPALITIES } from '../data/municipalities';
import { SEVERITY_BG, SEVERITY_LABEL } from '../data/municipalities';

const TYPE_ICONS: Record<string, string> = {
  flood: '🌊', fire: '🔥', dust: '🌫', accident: '🚗', infrastructure: '🔧', chemical: '⚗️',
};

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-red-500/20 text-red-400 border-red-500/40',
  monitoring: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
  resolved: 'bg-green-500/20 text-green-400 border-green-500/40',
};

interface CreateIncidentDrawerProps {
  open: boolean;
  onClose: () => void;
}

function CreateIncidentDrawer({ open, onClose }: CreateIncidentDrawerProps) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />}
      <div className={`fixed right-0 top-0 bottom-0 w-96 z-50 border-l border-[#1A4A4D] flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ background: '#0A2E31', fontFamily: 'Cairo, sans-serif' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1A4A4D]">
          <h3 className="text-white text-sm font-bold">New Incident</h3>
          <button onClick={onClose} className="text-[#4A7A7D] hover:text-white text-xl leading-none">×</button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {[
            { label: 'Incident Type', type: 'select', options: ['Flood', 'Fire', 'Dust Storm', 'Road Accident', 'Infrastructure', 'Chemical'] },
            { label: 'Municipality', type: 'select', options: MUNICIPALITIES.map(m => m.nameEn) },
            { label: 'Risk Level', type: 'select', options: ['High', 'Medium', 'Low'] },
            { label: 'Street / Location', type: 'text' },
            { label: 'Number of Injuries', type: 'number' },
            { label: 'Number of Deaths', type: 'number' },
            { label: 'Description', type: 'textarea' },
          ].map(field => (
            <div key={field.label}>
              <label className="block text-xs text-[#5A9A9D] mb-1.5">{field.label}</label>
              {field.type === 'select' ? (
                <select className="w-full px-3 py-2.5 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0D3B3E] outline-none focus:border-[#1A6B6E]" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  <option value="">Select...</option>
                  {field.options?.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea rows={3} className="w-full px-3 py-2.5 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0D3B3E] outline-none focus:border-[#1A6B6E] resize-none" style={{ fontFamily: 'Cairo, sans-serif' }} />
              ) : (
                <input type={field.type} className="w-full px-3 py-2.5 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0D3B3E] outline-none focus:border-[#1A6B6E]" style={{ fontFamily: 'Cairo, sans-serif' }} />
              )}
            </div>
          ))}
        </div>
        <div className="p-5 border-t border-[#1A4A4D] flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-xs text-[#5A9A9D] border border-[#1A4A4D] hover:text-white transition-colors">Cancel</button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-xs text-white bg-[#1A6B6E] hover:bg-[#00A8AA] transition-colors">Create Incident</button>
        </div>
      </div>
    </>
  );
}

export default function Incidents() {
  const [search, setSearch] = useState('');
  const [muniFilter, setMuniFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = INCIDENTS.filter(inc => {
    const matchSearch = !search || inc.description.toLowerCase().includes(search.toLowerCase()) || inc.municipality.toLowerCase().includes(search.toLowerCase());
    const matchMuni = muniFilter === 'All' || inc.municipality === muniFilter;
    const matchRisk = riskFilter === 'All' || inc.riskLevel === riskFilter.toLowerCase();
    return matchSearch && matchMuni && matchRisk;
  });

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="p-5 space-y-5" style={{ fontFamily: 'Cairo, sans-serif', background: '#071A1C', minHeight: '100%' }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-bold">Incident Management</h2>
          <p className="text-[#5A9A9D] text-sm">Al Sharqiyah — Eastern Province · {INCIDENTS.length} total incidents</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Active', count: INCIDENTS.filter(i => i.status === 'active').length, color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
          { label: 'Monitoring', count: INCIDENTS.filter(i => i.status === 'monitoring').length, color: '#EAB308', bg: 'rgba(234,179,8,0.1)' },
          { label: 'Resolved', count: INCIDENTS.filter(i => i.status === 'resolved').length, color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
          { label: 'High Risk', count: INCIDENTS.filter(i => i.riskLevel === 'high').length, color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
        ].map(card => (
          <div key={card.label} className="p-4 rounded-xl border border-[#1A4A4D] flex items-center gap-3" style={{ background: card.bg }}>
            <div className="text-3xl font-bold" style={{ color: card.color, fontFamily: 'monospace' }}>{card.count}</div>
            <div>
              <p className="text-xs text-white font-medium">{card.label}</p>
              <p className="text-[10px] text-[#4A8A8D]">Incidents</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A7A7D]" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search incidents..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-xs text-white border border-[#1A4A4D] bg-[#0A2E31] outline-none focus:border-[#1A6B6E] placeholder-[#3A6A6D]"
            style={{ fontFamily: 'Cairo, sans-serif' }} />
        </div>
        <select value={muniFilter} onChange={e => { setMuniFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-lg text-xs text-[#8CCACC] border border-[#1A4A4D] bg-[#0A2E31] outline-none"
          style={{ fontFamily: 'Cairo, sans-serif' }}>
          <option>All</option>
          {MUNICIPALITIES.map(m => <option key={m.id}>{m.nameEn}</option>)}
        </select>
        <select value={riskFilter} onChange={e => { setRiskFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 rounded-lg text-xs text-[#8CCACC] border border-[#1A4A4D] bg-[#0A2E31] outline-none"
          style={{ fontFamily: 'Cairo, sans-serif' }}>
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button onClick={() => setDrawerOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs text-white bg-[#1A6B6E] hover:bg-[#00A8AA] transition-colors">
          <Plus size={13} />New Incident
        </button>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-[#1A4A4D] overflow-hidden" style={{ background: '#0A2E31' }}>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1A4A4D]" style={{ background: '#0D3B3E' }}>
              {['Type', 'ID', 'Description', 'Risk Level', 'Status', 'Injuries', 'Deaths', 'Municipality', 'Street', 'Date/Time'].map(h => (
                <th key={h} className="px-3 py-3 text-left text-[#4A8A8D] font-medium whitespace-nowrap">{h}</th>
              ))}
              <th className="px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            {paged.map((inc, i) => (
              <tr key={inc.id} className={`border-b border-[#1A4A4D]/40 hover:bg-[#1A4A4D]/20 transition-colors ${i % 2 === 1 ? 'bg-[#0D3B3E]/30' : ''}`}>
                <td className="px-3 py-3 text-center text-base">{TYPE_ICONS[inc.type]}</td>
                <td className="px-3 py-3 text-[#5A9A9D] font-mono whitespace-nowrap">{inc.id}</td>
                <td className="px-3 py-3 text-[#8CCACC] max-w-xs">
                  <p className="truncate" title={inc.description}>{inc.description}</p>
                </td>
                <td className="px-3 py-3">
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] ${SEVERITY_BG[inc.riskLevel]}`}>
                    {SEVERITY_LABEL[inc.riskLevel]}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] capitalize ${STATUS_STYLES[inc.status]}`}>
                    {inc.status}
                  </span>
                </td>
                <td className="px-3 py-3 text-center text-white font-mono">{inc.injuries}</td>
                <td className="px-3 py-3 text-center font-mono" style={{ color: inc.deaths > 0 ? '#EF4444' : '#8CCACC' }}>{inc.deaths}</td>
                <td className="px-3 py-3 text-[#8CCACC] whitespace-nowrap">{inc.municipality}</td>
                <td className="px-3 py-3 text-[#5A9A9D] max-w-32">
                  <p className="truncate text-[10px]">{inc.street}</p>
                </td>
                <td className="px-3 py-3 text-[#5A9A9D] whitespace-nowrap font-mono text-[10px]">
                  {new Date(inc.datetime).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })} {new Date(inc.datetime).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
                </td>
                <td className="px-3 py-3">
                  <button className="text-[#4A7A7D] hover:text-white transition-colors">
                    <MoreVertical size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[#1A4A4D]">
          <span className="text-[11px] text-[#4A8A8D]">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} incidents
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
              className="w-7 h-7 flex items-center justify-center rounded text-[#4A7A7D] hover:text-white hover:bg-[#1A4A4D]/50 disabled:opacity-30 transition-colors">
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i + 1} onClick={() => setPage(i + 1)}
                className={`w-7 h-7 flex items-center justify-center rounded text-xs transition-colors ${page === i + 1 ? 'bg-[#1A6B6E] text-white' : 'text-[#4A7A7D] hover:text-white hover:bg-[#1A4A4D]/50'}`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
              className="w-7 h-7 flex items-center justify-center rounded text-[#4A7A7D] hover:text-white hover:bg-[#1A4A4D]/50 disabled:opacity-30 transition-colors">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <CreateIncidentDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
