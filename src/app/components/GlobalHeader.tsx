import { useState } from 'react';
import {
  Bell, Mail, MessageSquare, X, Search,
  Home, LayoutDashboard, GitBranch, AlertTriangle, FileText,
  ClipboardList, BarChart3, Radio, Inbox, CheckSquare, Users, Box, Settings,
  Zap, Shield, Globe, Layers, ChevronRight,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

const FILTERS_EN = ['All', 'Plan', 'Prepare', 'Detect', 'Respond', 'Recover'];
const FILTERS_AR = ['الكل', 'تخطيط', 'استعداد', 'رصد', 'استجابة', 'تعافٍ'];

export function GlobalHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filterTab, setFilterTab] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, isRTL, t, toggleLang } = useLanguage();

  const isEws = location.pathname.startsWith('/ews');

  const MODULES = [
    {
      group: t.nav.commandCenter,
      items: [
        { icon: Home, label: t.navItems.home, path: '/', available: true },
        { icon: LayoutDashboard, label: t.navItems.dashboard, path: '/dashboard', available: true },
        { icon: Globe, label: t.navItems.digitalTwin, path: '/simulation', available: true },
      ],
    },
    {
      group: t.nav.workspaces,
      items: [
        { icon: Zap, label: t.navItems.earlyWarning, path: '/ews/overview', available: true },
        { icon: Shield, label: t.navItems.traffic, path: '/traffic', available: false, badge: t.navItems.comingSoon },
        { icon: Layers, label: t.navItems.publicSafety, path: '/safety', available: false, badge: t.navItems.comingSoon },
      ],
    },
    {
      group: t.nav.sharedOps,
      items: [
        { icon: AlertTriangle, label: t.navItems.incidents, path: '/incidents', available: true },
        { icon: Bell, label: t.navItems.alerts, path: '/alerts', available: true },
        { icon: FileText, label: t.navItems.sopPlans, path: '/sop', available: true },
        { icon: BarChart3, label: t.navItems.reports, path: '/reports', available: true },
        { icon: ClipboardList, label: t.navItems.surveys, path: '/surveys', available: true },
      ],
    },
    {
      group: t.nav.collaboration,
      items: [
        { icon: Inbox, label: t.navItems.inbox, path: '/inbox', available: true },
        { icon: MessageSquare, label: t.navItems.qtalk, path: '/qtalk', available: true },
        { icon: CheckSquare, label: t.navItems.myTasks, path: '/tasks', available: true },
      ],
    },
    {
      group: t.nav.administration,
      items: [
        { icon: Users, label: t.navItems.userMgmt, path: '/users', available: true },
        { icon: Box, label: t.navItems.assetMgmt, path: '/assets', available: true },
        { icon: Settings, label: t.navItems.systemConfig, path: '/admin', available: true },
      ],
    },
  ];

  const FILTERS = lang === 'ar' ? FILTERS_AR : FILTERS_EN;

  return (
    <>
      <header
        className="h-14 flex items-center justify-between px-4 border-b border-[#1A4A4D] shrink-0 z-50"
        style={{ background: 'linear-gradient(90deg, #0A2E31 0%, #0D3B3E 100%)' }}
      >
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-black text-white"
              style={{ background: '#1A6B6E' }}
            >
              ard.
            </div>
          </div>

          <span
            className="text-white font-bold text-lg tracking-wide"
            style={{ fontFamily: 'Cairo, sans-serif', letterSpacing: '0.1em' }}
          >
            {t.appName}
          </span>

          {isEws && (
            <div className="hidden md:flex items-center gap-2 ms-2 text-[#6DB5B8]">
              <ChevronRight size={14} className={isRTL ? 'rotate-180' : ''} />
              <span className="text-sm text-[#6DB5B8]" style={{ fontFamily: 'Cairo, sans-serif' }}>
                {t.ewsBreadcrumb}
              </span>
            </div>
          )}
        </div>

        {/* Center: Province label */}
        <div className="hidden lg:flex flex-col items-center">
          <span
            className="text-[11px] text-[#6DB5B8] uppercase tracking-widest"
            style={{ fontFamily: 'Cairo, sans-serif' }}
          >
            {lang === 'ar' ? 'المنطقة الشرقية — المملكة العربية السعودية' : 'Al Sharqiyah — Eastern Province'}
          </span>
          <span className="text-[10px] text-[#4A8A8D]" style={{ fontFamily: 'Cairo, sans-serif' }}>
            {lang === 'ar' ? 'Al Sharqiyah Smart City Command Center' : 'المنطقة الشرقية'}
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            title={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="h-7 px-2.5 rounded border border-[#1A6B6E] text-[#00E5AA] hover:bg-[#1A6B6E]/30 transition-colors flex items-center gap-1"
            style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: lang === 'en' ? '0.05em' : 0 }}
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>

          {[
            { icon: Mail, tip: lang === 'ar' ? 'البريد الوارد' : 'Inbox' },
            { icon: MessageSquare, tip: lang === 'ar' ? 'كيوتوك' : 'QTalk' },
          ].map(({ icon: Icon, tip }) => (
            <button
              key={tip}
              title={tip}
              className="w-8 h-8 flex items-center justify-center rounded text-[#8CCACC] hover:bg-[#1A6B6E]/30 hover:text-white transition-colors"
            >
              <Icon size={17} />
            </button>
          ))}

          <button className="relative w-8 h-8 flex items-center justify-center rounded text-[#8CCACC] hover:bg-[#1A6B6E]/30 hover:text-white transition-colors">
            <Bell size={17} />
            <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold leading-none">
              7
            </span>
          </button>

          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ms-1"
            style={{ background: 'linear-gradient(135deg, #1A6B6E, #00A8AA)' }}
          >
            م
          </button>
        </div>
      </header>

      {/* Main Menu Launcher Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center" style={{ background: 'rgba(5,22,24,0.97)' }}>
          <div className="w-full max-w-4xl pt-10 px-8 pb-12">
            {/* Close */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 end-6 w-10 h-10 flex items-center justify-center rounded-full text-[#8CCACC] hover:text-white hover:bg-[#1A6B6E]/40 transition-colors"
            >
              <X size={22} />
            </button>

            {/* Search */}
            <div className="relative mb-6">
              <Search size={18} className="absolute start-4 top-1/2 -translate-y-1/2 text-[#4A8A8D]" />
              <input
                type="text"
                placeholder={t.common.search}
                className="w-full h-12 ps-11 pe-4 rounded-xl border border-[#1A6B6E] bg-[#0D3B3E] text-white placeholder-[#4A8A8D] outline-none focus:border-[#00A8AA]"
                style={{ fontFamily: 'Cairo, sans-serif' }}
              />
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-8">
              {FILTERS.map((f, i) => (
                <button
                  key={f}
                  onClick={() => setFilterTab(i)}
                  className={`px-4 py-1.5 rounded-full text-sm transition-all ${filterTab === i ? 'bg-[#00A8AA] text-white' : 'text-[#6DB5B8] border border-[#1A6B6E] hover:border-[#00A8AA]'}`}
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Module grid */}
            <div className="space-y-8 overflow-y-auto max-h-[60vh]">
              {MODULES.map(group => (
                <div key={group.group}>
                  <p
                    className="text-[11px] text-[#4A8A8D] uppercase tracking-widest mb-3 font-medium"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                  >
                    {group.group}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {group.items.map(item => (
                      <button
                        key={item.label}
                        onClick={() => { if (item.available) { navigate(item.path); setMenuOpen(false); } }}
                        className={`relative flex flex-col items-center gap-2 p-3 w-24 rounded-xl border transition-all group ${
                          item.available
                            ? 'border-[#1A6B6E] hover:border-[#00A8AA] hover:bg-[#0D3B3E] cursor-pointer'
                            : 'border-[#1A3A3C] opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center"
                          style={{ background: item.available ? 'linear-gradient(135deg, #1A6B6E, #0D4A4D)' : '#0A2E31' }}
                        >
                          <item.icon size={24} className={item.available ? 'text-[#00E5AA]' : 'text-[#2A5A5D]'} />
                        </div>
                        <span
                          className="text-xs text-center leading-tight"
                          style={{ fontFamily: 'Cairo, sans-serif', color: item.available ? '#C8EAEB' : '#4A6A6D' }}
                        >
                          {item.label}
                        </span>
                        {'badge' in item && item.badge && (
                          <span className="absolute top-1 end-1 text-[9px] px-1 rounded bg-[#1A4A4D] text-[#6DB5B8]">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
