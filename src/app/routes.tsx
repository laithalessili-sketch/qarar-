import { createBrowserRouter } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { EWSLayout } from './layouts/EWSLayout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Incidents from './pages/Incidents';
import Alerts from './pages/Alerts';
import EWSOverview from './pages/EWSOverview';
import EWSOperations from './pages/EWSOperations';
import EWSRiskMaps from './pages/EWSRiskMaps';
import EWSForecastDetails from './pages/EWSForecastDetails';
import EWSAIAnalytics from './pages/EWSAIAnalytics';
import EWSImpactAssessment from './pages/EWSImpactAssessment';
import EWSEscalation from './pages/EWSEscalation';
import EWSResourceReadiness from './pages/EWSResourceReadiness';
import EWSNotifications from './pages/EWSNotifications';
import EWSHistoricalAnalytics from './pages/EWSHistoricalAnalytics';
import EWSForecastAccuracy from './pages/EWSForecastAccuracy';
import EWSResponsePlanning from './pages/EWSResponsePlanning';
import EWSPublicAlerts from './pages/EWSPublicAlerts';
import EWSPostEvent from './pages/EWSPostEvent';
import EnvironmentalMonitoringCenter from './pages/EnvironmentalMonitoringCenter';

const Simulation = () => (
  <div className="p-5 flex flex-col items-center justify-center min-h-96" style={{ fontFamily: 'Cairo, sans-serif', background: '#071A1C' }}>
    <div className="text-5xl mb-4">🏙️</div>
    <h2 className="text-white text-xl font-bold mb-2">Digital Twin — Al Sharqiyah</h2>
    <p className="text-[#5A9A9D] text-sm text-center max-w-md">3D city aerial visualization with weather event overlay, readiness gauges, and infrastructure layer toggles for Eastern Province municipalities.</p>
  </div>
);

const GenericPage = ({ title }: { title: string }) => (
  <div className="p-5" style={{ background: '#071A1C', minHeight: '100%', fontFamily: 'Cairo, sans-serif' }}>
    <h2 className="text-white text-xl font-bold mb-2">{title}</h2>
    <p className="text-[#5A9A9D] text-sm">Al Sharqiyah — Eastern Province</p>
    <div className="mt-6 grid grid-cols-3 gap-4">
      {[...Array(6)].map((_, i) => <div key={i} className="h-32 rounded-xl border border-[#1A4A4D] animate-pulse" style={{ background: '#0A2E31' }} />)}
    </div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      // Hub
      { path: 'hub', Component: Home },
      { path: 'dashboard', Component: Dashboard },
      // Operations
      { path: 'operations/command-center', Component: Dashboard },
      { path: 'operations/ticketing', element: <GenericPage title="Ticketing" /> },
      { path: 'incidents', Component: Incidents },
      { path: 'alerts', Component: Alerts },
      // Environmental
      { path: 'environmental/weather-monitoring', element: <GenericPage title="Weather Monitoring" /> },
      { path: 'environmental/air-quality', element: <GenericPage title="Air Quality Monitoring" /> },
      { path: 'environmental/ecological-monitoring', element: <GenericPage title="Ecological Monitoring" /> },
      { path: 'environmental/monitoring-center', Component: EnvironmentalMonitoringCenter },
      // Planning & Response
      { path: 'planning/sop-plans', element: <GenericPage title="SOP Plans" /> },
      { path: 'planning/simulation', Component: Simulation },
      { path: 'planning/exercises', element: <GenericPage title="Exercise & Drill Management" /> },
      { path: 'planning/after-action', element: <GenericPage title="After-Action Review" /> },
      // Communication
      { path: 'communication/notifications', element: <GenericPage title="Notifications Center" /> },
      { path: 'inbox', element: <GenericPage title="Inbox" /> },
      { path: 'qtalk', element: <GenericPage title="QTalk" /> },
      { path: 'tasks', element: <GenericPage title="My Requests" /> },
      { path: 'surveys', element: <GenericPage title="Survey Center" /> },
      // Management
      { path: 'management/manage-assets', element: <GenericPage title="Manage Assets" /> },
      { path: 'users', element: <GenericPage title="User Management" /> },
      { path: 'reports', element: <GenericPage title="Reports Center" /> },
      { path: 'management/dashboards', element: <GenericPage title="Dashboard Center" /> },
      // Admin
      { path: 'admin/system-admin', element: <GenericPage title="System Admin" /> },
      { path: 'admin/compliance', element: <GenericPage title="Compliance Engine" /> },
      // AI Assistant
      { path: 'ai-assistant', element: <GenericPage title="AI Assistant" /> },
    ],
  },
  {
    path: '/ews',
    Component: EWSLayout,
    children: [
      // MONITOR
      { path: 'overview',    Component: EWSOverview },
      { path: 'operations',  Component: EWSOperations },
      { path: 'risk-maps',   Component: EWSRiskMaps },
      { path: 'forecast',    Component: EWSForecastDetails },
      // ANALYZE
      { path: 'ai-analytics', Component: EWSAIAnalytics },
      { path: 'impact',       Component: EWSImpactAssessment },
      { path: 'historical',   Component: EWSHistoricalAnalytics },
      { path: 'accuracy',     Component: EWSForecastAccuracy },
      // RESPOND
      { path: 'escalation',  Component: EWSEscalation },
      { path: 'response',    Component: EWSResponsePlanning },
      { path: 'resources',   Component: EWSResourceReadiness },
      // COMMUNICATE
      { path: 'notifications',  Component: EWSNotifications },
      { path: 'public-alerts',  Component: EWSPublicAlerts },
      // REVIEW
      { path: 'post-event',  Component: EWSPostEvent },
    ],
  },
]);
