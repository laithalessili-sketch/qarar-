import { Outlet } from 'react-router';
import { GlobalHeader } from '../components/GlobalHeader';
import { MainSidebar } from '../components/MainSidebar';

export function MainLayout() {
  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: '#071A1C', fontFamily: 'Cairo, sans-serif' }}>
      <GlobalHeader />
      <div className="flex flex-1 overflow-hidden">
        <MainSidebar />
        <main className="flex-1 overflow-y-auto" style={{ background: '#071A1C' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
