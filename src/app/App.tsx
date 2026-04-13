import { RouterProvider } from 'react-router';
import { router } from './routes';
import '../styles/fonts.css';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function AppInner() {
  const { isRTL } = useLanguage();
  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="dark"
      style={{ height: '100vh', overflow: 'hidden', fontFamily: 'Cairo, sans-serif' }}
    >
      <RouterProvider router={router} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}
