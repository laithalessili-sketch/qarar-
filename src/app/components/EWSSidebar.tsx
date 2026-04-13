import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import {
  Eye, Brain, Shield, Megaphone, ClipboardList,
  ChevronDown, ChevronRight, LayoutGrid, Zap,
  Map, BarChart2, Activity, AlertCircle,
  TrendingUp, Waves, History, Target,
  GitBranch, BookOpen, Truck, Bell, Radio, FileText, PanelLeftClose, PanelLeftOpen,
} from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

interface NavGroup {
  id: string;
  label: string;
  icon: React.ElementType;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'monitor',
    label: 'MONITOR',
    icon: Eye,
    items: [
      { label: 'Overview', path: '/ews/overview', icon: LayoutGrid },
      { label: 'Operations Center', path: '/ews/operations', icon: Activity },
      { label: 'Risk Maps', path: '/ews/risk-maps', icon: Map },
      { label: 'Forecast Details', path: '/ews/forecast', icon: BarChart2 },
    ],
  },
  {
    id: 'analyze',
    label: 'ANALYZE',
    icon: Brain,
    items: [
      { label: 'AI Predictive Analytics', path: '/ews/ai-analytics', icon: Zap },
      { label: 'Impact Assessment', path: '/ews/impact', icon: Target },
      { label: 'Flood & Hydrology', path: '/ews/flood', icon: Waves },
      { label: 'Historical Analytics', path: '/ews/historical', icon: History },
      { label: 'Forecast Accuracy', path: '/ews/accuracy', icon: TrendingUp },
    ],
  },
  {
    id: 'respond',
    label: 'RESPOND',
    icon: Shield,
    items: [
      { label: 'Escalation Engine', path: '/ews/escalation', icon: GitBranch },
      { label: 'Response Planning', path: '/ews/response', icon: BookOpen },
      { label: 'Resource Readiness', path: '/ews/resources', icon: Truck },
    ],
  },
  {
    id: 'communicate',
    label: 'COMMUNICATE',
    icon: Megaphone,
    items: [
      { label: 'Notifications Center', path: '/ews/notifications', icon: Bell },
      { label: 'Public Dissemination', path: '/ews/public-alerts', icon: Radio },
    ],
  },
  {
    id: 'review',
    label: 'REVIEW',
    icon: ClipboardList,
    items: [
      { label: 'Post-Event Analysis', path: '/ews/post-event', icon: FileText },
    ],
  },
];

interface EWSSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function EWSSidebar({ collapsed, onToggle }: EWSSidebarProps) {
  const [openGroups, setOpenGroups] = useState<string[]>(['monitor']);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleGroup = (id: string) => {
    setOpenGroups(prev => prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className={`flex flex-col shrink-0 border-r border-[#1A4A4D] transition-all duration-300 ${collapsed ? 'w-16' : 'w-56'}`}
      style={{ background: '#0A2E31', minHeight: 0 }}>

      {/* Title & Toggle */}
      <div className={`h-12 flex items-center border-b border-[#1A4A4D] px-3 gap-2 shrink-0 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <span className="text-[10px] text-[#4A8A8D] uppercase tracking-widest truncate" style={{ fontFamily: 'Cairo, sans-serif' }}>
            Early Warning System
          </span>
        )}
        <button onClick={onToggle} className="text-[#4A8A8D] hover:text-white transition-colors shrink-0">
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-2 space-y-0.5">
        {NAV_GROUPS.map(group => {
          const isOpen = openGroups.includes(group.id);
          const hasActive = group.items.some(i => isActive(i.path));

          return (
            <div key={group.id}>
              {/* Group header */}
              <button onClick={() => toggleGroup(group.id)}
                className={`w-full flex items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-[#1A4A4D]/50 ${hasActive ? 'text-[#00E5AA]' : 'text-[#5A9A9D]'}`}>
                <group.icon size={15} className="shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-[11px] uppercase tracking-widest font-medium" style={{ fontFamily: 'Cairo, sans-serif' }}>
                      {group.label}
                    </span>
                    {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </>
                )}
              </button>

              {/* Items */}
              {isOpen && !collapsed && (
                <div className="pb-1">
                  {group.items.map(item => (
                    <button key={item.path} onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-2.5 pl-8 pr-3 py-2 text-left transition-all group relative ${
                        isActive(item.path)
                          ? 'text-white bg-[#1A6B6E]/40'
                          : 'text-[#7AACAE] hover:text-white hover:bg-[#1A4A4D]/60'
                      }`}>
                      {isActive(item.path) && (
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#00E5AA] rounded-r" />
                      )}
                      <item.icon size={13} className="shrink-0" />
                      <span className="text-xs truncate" style={{ fontFamily: 'Cairo, sans-serif' }}>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Live indicator */}
      {!collapsed && (
        <div className="p-3 border-t border-[#1A4A4D] flex items-center gap-2 shrink-0">
          <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
          <span className="text-[11px] text-[#5A9A9D]" style={{ fontFamily: 'Cairo, sans-serif' }}>Live update is active</span>
        </div>
      )}
    </aside>
  );
}
