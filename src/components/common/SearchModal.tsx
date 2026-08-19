import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, ArrowRight, ShieldCheck, FileText, ArrowRightLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { COMPARISONS } from '../../data/comparisons';
import { GUIDES } from '../../data/guides';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, providers, setSourceCurrency } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  if (!searchOpen) return null;

  const lowerQuery = query.toLowerCase().trim();

  const matchingProviders = lowerQuery
    ? providers.filter(p => p.name.toLowerCase().includes(lowerQuery) || p.bestFor.toLowerCase().includes(lowerQuery))
    : providers.slice(0, 4);

  const matchingComparisons = lowerQuery
    ? COMPARISONS.filter(c => c.title.toLowerCase().includes(lowerQuery) || c.summary.toLowerCase().includes(lowerQuery))
    : COMPARISONS.slice(0, 3);

  const matchingGuides = lowerQuery
    ? GUIDES.filter(g => g.title.toLowerCase().includes(lowerQuery) || g.excerpt.toLowerCase().includes(lowerQuery))
    : GUIDES.slice(0, 3);

  const handleSelect = (url: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-16 px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Search Header Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-emerald-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search providers (Wise, Remitly), comparisons, guides, tax laws..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-base font-medium"
            autoFocus
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {/* Quick Currencies */}
          {!lowerQuery && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Popular Corridors
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
                  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
                  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
                  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
                  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
                  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪' },
                ].map(item => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setSourceCurrency(item.code as any);
                      handleSelect('/');
                    }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-emerald-950 hover:border-emerald-500/50 border border-slate-700/60 text-xs font-medium text-slate-200 transition-colors"
                  >
                    <span>{item.flag}</span>
                    <span>{item.code} to INR</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Providers */}
          {matchingProviders.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Providers ({matchingProviders.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchingProviders.map(p => (
                  <div
                    key={p.id}
                    onClick={() => handleSelect(`/providers/${p.slug}`)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/40 cursor-pointer transition-colors group"
                  >
                    <img src={p.logo} alt={p.name} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-slate-200 group-hover:text-emerald-400">
                          {p.name}
                        </span>
                        <span className="text-xs text-amber-400">★ {p.rating}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate">{p.bestFor}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comparisons */}
          {matchingComparisons.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
                <span>Head-to-Head Comparisons</span>
              </div>
              <div className="space-y-2">
                {matchingComparisons.map(c => (
                  <div
                    key={c.id}
                    onClick={() => handleSelect(`/compare/${c.slug}`)}
                    className="p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/40 cursor-pointer transition-colors group"
                  >
                    <div className="font-medium text-sm text-slate-200 group-hover:text-emerald-400 flex items-center justify-between">
                      <span>{c.title}</span>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-1">{c.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Guides */}
          {matchingGuides.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Guides & NRI Articles</span>
              </div>
              <div className="space-y-2">
                {matchingGuides.map(g => (
                  <div
                    key={g.id}
                    onClick={() => handleSelect(`/guides/${g.slug}`)}
                    className="p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/40 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium mb-1">
                      <span>{g.category}</span>
                      <span>•</span>
                      <span className="text-slate-400">{g.readTime}</span>
                    </div>
                    <div className="font-medium text-sm text-slate-200 group-hover:text-emerald-400">
                      {g.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">ESC</kbd> to close</span>
          <span>SendMoney2India Search</span>
        </div>
      </div>
    </div>
  );
};
