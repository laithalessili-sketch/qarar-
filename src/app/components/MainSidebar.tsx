import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import {
  Home, LayoutDashboard, Globe2,
  Zap, Cloud,
  AlertTriangle, Bell, FileText, BarChart3, ClipboardList,
  Inbox, MessageSquare, CheckSquare, Activity,
  Users, Package, Settings,
  ChevronRight, Bot, CloudSun, Leaf, Radio,
  TicketCheck, ScrollText, Dumbbell, FileSearch,
  Scale,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const HEADER_H = 56;

type RailGroup = 'hub' | 'operations' | 'environmental' | 'planning' | 'communication' | 'management' | 'admin' | 'ai';

interface FlyoutItem {
  icon: React.ElementType;
  labelEn: string;
  labelAr: string;
  path: string;
  available?: boolean;
  badge?: number;
  comingSoon?: boolean;
}

const RAIL_ITEMS: { id: RailGroup; icon: React.ElementType; labelEn: string; labelAr: string; badge?: number; directPath?: string }[] = [
  { id: 'hub',            icon: Home,          labelEn: 'Hub',                  labelAr: 'المركز الرئيسي',      directPath: '/hub' },
  { id: 'operations',     icon: Radio,         labelEn: 'Operations',           labelAr: 'العمليات',            badge: 4 },
  { id: 'environmental',  icon: Cloud,         labelEn: 'Environmental',        labelAr: 'البيئة' },
  { id: 'planning',       icon: ClipboardList, labelEn: 'Planning & Response',  labelAr: 'التخطيط والاستجابة' },
  { id: 'communication',  icon: MessageSquare, labelEn: 'Communication',        labelAr: 'التواصل',             badge: 4 },
  { id: 'management',     icon: Package,       labelEn: 'Management',           labelAr: 'الإدارة' },
  { id: 'admin',          icon: Settings,      labelEn: 'Admin',                labelAr: 'المسؤول' },
  { id: 'ai',             icon: Bot,           labelEn: 'AI Assistant',         labelAr: 'المساعد الذكي',       directPath: '/ai-assistant' },
];

interface FlatGroup {
  titleEn: string;
  titleAr: string;
  items: FlyoutItem[];
}

const FLYOUT_FLAT: Record<Exclude<RailGroup, 'ai'>, FlatGroup> = {
  hub: {
    titleEn: 'HUB', titleAr: 'المركز الرئيسي',
    items: [
      { icon: Home,            labelEn: 'Hub Home',        labelAr: 'الرئيسية',          path: '/hub',        available: true },
      { icon: LayoutDashboard, labelEn: 'Dashboard',       labelAr: 'لوحة البيانات',     path: '/dashboard',  available: true },
    ],
  },
  operations: {
    titleEn: 'OPERATIONS', titleAr: 'العمليات',
    items: [
      { icon: BarChart3,      labelEn: 'Command Center',        labelAr: 'مركز القيادة',                path: '/operations/command-center',  available: true },
      { icon: Zap,            labelEn: 'Early Warning System',  labelAr: 'نظام الإنذار المبكر',         path: '/ews/overview',               available: true },
      { icon: TicketCheck,    labelEn: 'Ticketing',             labelAr: 'التذاكر',                     path: '/operations/ticketing',       available: true },
      { icon: AlertTriangle,  labelEn: 'Incident Logs',         labelAr: 'سجلات الحوادث',               path: '/incidents',                  available: true, badge: 4 },
    ],
  },
  environmental: {
    titleEn: 'ENVIRONMENTAL', titleAr: 'البيئة',
    items: [
      { icon: CloudSun,  labelEn: 'Weather Monitoring',     labelAr: 'رصد الطقس',              path: '/environmental/weather-monitoring',   available: true },
      { icon: Activity,  labelEn: 'Air Quality Monitoring', labelAr: 'مراقبة جودة الهواء',     path: '/environmental/air-quality',          available: true },
      { icon: Leaf,      labelEn: 'Ecological Monitoring',  labelAr: 'الرصد البيئي',           path: '/environmental/ecological-monitoring', available: true },
      { icon: Radio,     labelEn: 'Monitoring Center',      labelAr: 'مركز المراقبة',          path: '/environmental/monitoring-center',    available: true },
    ],
  },
  planning: {
    titleEn: 'PLANNING & RESPONSE', titleAr: 'التخطيط والاستجابة',
    items: [
      { icon: ScrollText,    labelEn: 'SOP Plans',                    labelAr: 'خطط الإجراءات',            path: '/planning/sop-plans',       available: true },
      { icon: Globe2,        labelEn: 'Simulation',                   labelAr: 'المحاكاة',                 path: '/planning/simulation',      available: true },
      { icon: Dumbbell,      labelEn: 'Exercise & Drill Management',  labelAr: 'إدارة التمارين والتدريب',  path: '/planning/exercises',       available: true },
      { icon: FileSearch,    labelEn: 'After-Action Review',          labelAr: 'مراجعة ما بعد الحدث',      path: '/planning/after-action',    available: true },
    ],
  },
  communication: {
    titleEn: 'COMMUNICATION', titleAr: 'التواصل',
    items: [
      { icon: Bell,          labelEn: 'Notifications Center',  labelAr: 'مركز الإشعارات',      path: '/communication/notifications',  available: true },
      { icon: Inbox,         labelEn: 'Inbox',                 labelAr: 'البريد الوارد',        path: '/inbox',                        available: true, badge: 3 },
      { icon: MessageSquare, labelEn: 'QTalk',                 labelAr: 'كيوتوك',               path: '/qtalk',                        available: true, badge: 1 },
      { icon: CheckSquare,   labelEn: 'My Requests',           labelAr: 'طلباتي',               path: '/tasks',                        available: true },
      { icon: ClipboardList, labelEn: 'Survey Center',         labelAr: 'مركز الاستطلاعات',    path: '/surveys',                      available: true },
    ],
  },
  management: {
    titleEn: 'MANAGEMENT', titleAr: 'الإدارة',
    items: [
      { icon: Package,           labelEn: 'Manage Assets',      labelAr: 'إدارة الأصول',        path: '/management/manage-assets',   available: true },
      { icon: Users,            labelEn: 'User Management',    labelAr: 'إدارة المستخدمين',    path: '/users',                      available: true },
      { icon: BarChart3,        labelEn: 'Reports Center',     labelAr: 'مركز التقارير',       path: '/reports',                    available: true },
      { icon: LayoutDashboard,  labelEn: 'Dashboard Center',   labelAr: 'مركز لوحات البيانات', path: '/management/dashboards',      available: true },
    ],
  },
  admin: {
    titleEn: 'ADMIN', titleAr: 'المسؤول',
    items: [
      { icon: Settings,  labelEn: 'System Admin',       labelAr: 'إدارة النظام',       path: '/admin/system-admin',  available: true },
      { icon: Scale,     labelEn: 'Compliance Engine',  labelAr: 'محرك الامتثال',      path: '/admin/compliance',    available: true },
    ],
  },
};

// ─── Flyout Panel ─────────────────────────────────────────────────────────────
function FlyoutPanel({
  groupId, topPx, onNavigate, onMouseEnter, onMouseLeave, isRTL,
}: {
  groupId: RailGroup;
  topPx: number;
  onNavigate: (path: string) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  isRTL: boolean;
}) {
  const location = useLocation();
  const { lang } = useLanguage();

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const clampedTop = Math.max(HEADER_H + 4, topPx);
  const maxHeight = `calc(100vh - ${clampedTop}px - 8px)`;

  if (groupId === 'ai') return null;
  const flatGroup = FLYOUT_FLAT[groupId as Exclude<RailGroup, 'ai'>];
  if (!flatGroup) return null;
  const title = lang === 'ar' ? flatGroup.titleAr : flatGroup.titleEn;

  const flyoutStyle: React.CSSProperties = {
    position: 'fixed',
    top: clampedTop,
    width: 240,
    maxHeight,
    zIndex: 50,
    background: '#0A2E31',
    boxShadow: '6px 4px 24px rgba(0,0,0,0.5)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    fontFamily: 'Cairo, sans-serif',
    ...(isRTL
      ? {
          right: 64,
          borderTop: '1px solid #1A4A4D',
          borderLeft: '1px solid #1A4A4D',
          borderBottom: '1px solid #1A4A4D',
          borderRadius: '8px 0 0 8px',
          animation: 'qarar-flyout-in-rtl 0.15s ease-out',
        }
      : {
          left: 64,
          borderTop: '1px solid #1A4A4D',
          borderRight: '1px solid #1A4A4D',
          borderBottom: '1px solid #1A4A4D',
          borderRadius: '0 8px 8px 0',
          animation: 'qarar-flyout-in 0.15s ease-out',
        }),
  };

  return (
    <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} style={flyoutStyle}>
      <style>{`
        @keyframes qarar-flyout-in {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes qarar-flyout-in-rtl {
          from { opacity: 0; transform: translateX(6px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* Panel title */}
      <div style={{ padding: '10px 16px 9px', borderBottom: '1px solid #1A4A4D', flexShrink: 0 }}>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: lang === 'ar' ? '0.05em' : '0.22em', color: '#00E5AA', textTransform: 'uppercase' }}>
          {title}
        </span>
      </div>

      {/* Scrollable items */}
      <div style={{ overflowY: 'auto', flex: 1, paddingTop: 4, paddingBottom: 6 }}>

        {/* ── Flyout items ── */}
        {flatGroup && (
          <>
            {flatGroup.items.map(item => {
              const active = isActive(item.path);
              const Icon = item.icon;
              const unavailable = item.available === false;
              return (
                <button
                  key={item.path}
                  onClick={() => !unavailable && onNavigate(item.path)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: isRTL ? '9px 16px 9px 14px' : '9px 14px 9px 16px',
                    position: 'relative', border: 'none',
                    background: active ? 'rgba(26,107,110,0.35)' : 'transparent',
                    cursor: unavailable ? 'not-allowed' : 'pointer',
                    opacity: unavailable ? 0.45 : 1,
                    transition: 'background 0.12s',
                    direction: isRTL ? 'rtl' : 'ltr',
                  }}
                  onMouseEnter={e => { if (!active && !unavailable) (e.currentTarget as HTMLElement).style.background = 'rgba(26,74,77,0.5)'; }}
                  onMouseLeave={e => { if (!active && !unavailable) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  {active && (
                    <div style={{
                      position: 'absolute',
                      [isRTL ? 'right' : 'left']: 0,
                      top: 4, bottom: 4, width: 3,
                      borderRadius: isRTL ? '2px 0 0 2px' : '0 2px 2px 0',
                      background: '#00E5AA',
                    }} />
                  )}
                  <Icon size={15} color={active ? '#00E5AA' : '#5A9A9D'} style={{ flexShrink: 0 }} />
                  <span style={{ flex: 1, textAlign: isRTL ? 'right' : 'left', fontSize: 12, color: active ? '#ffffff' : '#C8EAEB', fontWeight: active ? 600 : 400 }}>
                    {lang === 'ar' ? item.labelAr : item.labelEn}
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span style={{ minWidth: 18, height: 18, borderRadius: 9, background: '#EF4444', color: '#fff', fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', flexShrink: 0 }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function MainSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, isRTL } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<RailGroup | null>(null);
  const [flyoutTop, setFlyoutTop] = useState(HEADER_H);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isGroupActive = (id: RailGroup): boolean => {
    const p = location.pathname;
    switch (id) {
      case 'hub':            return p === '/' || p === '/hub' || p.startsWith('/dashboard');
      case 'operations':     return p.startsWith('/operations') || p.startsWith('/ews') || p.startsWith('/incidents');
      case 'environmental':  return p.startsWith('/environmental');
      case 'planning':       return p.startsWith('/planning');
      case 'communication':  return ['/communication', '/inbox', '/qtalk', '/tasks', '/surveys'].some(px => p.startsWith(px));
      case 'management':     return ['/management', '/users', '/reports'].some(px => p.startsWith(px));
      case 'admin':          return p.startsWith('/admin');
      case 'ai':             return p.startsWith('/ai-assistant');
    }
  };

  const clearClose = useCallback(() => {
    if (closeTimerRef.current) { clearTimeout(closeTimerRef.current); closeTimerRef.current = null; }
  }, []);

  const scheduleClose = useCallback(() => {
    clearClose();
    closeTimerRef.current = setTimeout(() => setActiveGroup(null), 220);
  }, [clearClose]);

  const handleRailEnter = useCallback((id: RailGroup, el: HTMLElement) => {
    clearClose();
    const rect = el.getBoundingClientRect();
    setFlyoutTop(Math.max(HEADER_H + 4, rect.top));
    setActiveGroup(id);
  }, [clearClose]);

  const handleNavigate = useCallback((path: string) => {
    navigate(path);
    setActiveGroup(null);
  }, [navigate]);

  useEffect(() => { setActiveGroup(null); }, [location.pathname]);
  useEffect(() => () => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); }, []);

  return (
    <>
      <aside style={{
        width: 64, flexShrink: 0, background: '#071A1C',
        borderRight: isRTL ? 'none' : '1px solid #1A4A4D',
        borderLeft: isRTL ? '1px solid #1A4A4D' : 'none',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        minHeight: 0, position: 'relative', zIndex: 40, fontFamily: 'Cairo, sans-serif',
      }}>
        {/* Nav icons */}
        <div style={{ flex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 8, paddingBottom: 8, gap: 2 }}>
          {RAIL_ITEMS.map(item => {
            const Icon = item.icon;
            const active = isGroupActive(item.id);
            const hovered = activeGroup === item.id;
            return (
              <div key={item.id} style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                <button
                  onMouseEnter={e => item.directPath ? undefined : handleRailEnter(item.id, e.currentTarget)}
                  onMouseLeave={item.directPath ? undefined : scheduleClose}
                  onClick={() => item.directPath && handleNavigate(item.directPath)}
                  title={lang === 'ar' ? item.labelAr : item.labelEn}
                  style={{
                    position: 'relative', width: 48, height: 48, borderRadius: 10,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                    border: 'none', cursor: 'pointer',
                    background: active ? 'rgba(26,107,110,0.4)' : hovered ? 'rgba(26,74,77,0.5)' : 'transparent',
                    color: active ? '#00E5AA' : hovered ? '#C8EAEB' : '#5A9A9D',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                >
                  {active && (
                    <div style={{
                      position: 'absolute',
                      [isRTL ? 'right' : 'left']: -8,
                      top: 8, bottom: 8, width: 3,
                      borderRadius: isRTL ? '2px 0 0 2px' : '0 2px 2px 0',
                      background: '#00E5AA',
                    }} />
                  )}
                  <Icon size={20} />
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <div style={{
                      position: 'absolute', top: 6, right: 6, minWidth: 15, height: 15, borderRadius: 8,
                      background: '#EF4444', color: '#fff', fontSize: 8, fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', lineHeight: 1,
                    }}>
                      {item.badge > 9 ? '9+' : item.badge}
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Live indicator */}
        <div style={{ borderTop: '1px solid #1A4A4D', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 12, paddingBottom: 14, flexShrink: 0 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00E676', boxShadow: '0 0 6px #00E676', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
          <span style={{ fontSize: 7, color: '#4A8A8D', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            {lang === 'ar' ? 'مباشر' : 'LIVE'}
          </span>
        </div>
      </aside>

      {activeGroup && (
        <FlyoutPanel
          groupId={activeGroup}
          topPx={flyoutTop}
          onNavigate={handleNavigate}
          onMouseEnter={clearClose}
          onMouseLeave={scheduleClose}
          isRTL={isRTL}
        />
      )}
    </>
  );
}
