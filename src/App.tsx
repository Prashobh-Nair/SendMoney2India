import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LiveTickerBar } from './components/common/LiveTickerBar';
import { SearchModal } from './components/common/SearchModal';
import { HomePage } from './pages/HomePage';
import { ProvidersPage } from './pages/ProvidersPage';
import { ProviderDetailPage } from './pages/ProviderDetailPage';
import { ComparePage } from './pages/ComparePage';
import { CompareDetailPage } from './pages/CompareDetailPage';
import { RatesPage } from './pages/RatesPage';
import { ToolsPage } from './pages/ToolsPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { BlogPage } from './pages/BlogPage';
import { AboutPage } from './pages/AboutPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-emerald-500 selection:text-slate-950 transition-colors duration-200">
          {/* Sticky Navbar Header Container */}
          <div className="sticky top-0 z-40 bg-white/90 dark:bg-[#070c14]/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 py-2.5 shadow-sm dark:shadow-none transition-colors duration-200">
            <Navbar />
          </div>

          {/* Non-sticky Live Ticker Bar */}
          <LiveTickerBar />

          <SearchModal />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/providers" element={<ProvidersPage />} />
              <Route path="/providers/:slug" element={<ProviderDetailPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/compare/:slug" element={<CompareDetailPage />} />
              <Route path="/rates" element={<RatesPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/tools/:tool" element={<ToolsPage />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/guides/:slug" element={<GuideDetailPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
