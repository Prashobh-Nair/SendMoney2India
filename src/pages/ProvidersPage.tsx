import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Star, ExternalLink, ArrowRight, Check } from 'lucide-react';

export const ProvidersPage: React.FC = () => {
  const { providers, sourceCurrency, calculateProviderQuote } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);

  const tags = [
    { id: 'all', label: 'All 15+ Providers' },
    { id: 'rate', label: 'Best Exchange Rates' },
    { id: 'fast', label: 'Instant Delivery' },
    { id: 'zero_fee', label: 'Zero Upfront Fee' },
    { id: 'large', label: 'Large Remittances ($10k+)' },
  ];

  const filtered = providers.filter(p => {
    if (selectedProviderId && p.id !== selectedProviderId) return false;

    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.bestFor.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;

    if (selectedTag === 'rate') return p.badge === 'Best Exchange Rate';
    if (selectedTag === 'fast') return p.badge === 'Fastest';
    if (selectedTag === 'zero_fee') return p.badge === 'Zero Fee';
    if (selectedTag === 'large') return p.maxTransfer >= 100000;
    return true;
  });

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold shadow-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>Verified & Regulated Directory</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Compare 15+ Licensed Money Transfer Operators
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Independent reviews, real exchange rates, speed ratings, and fee structures for every major money transfer service to India.
        </p>
      </div>

      {/* Quick Select 1-Click Provider Bar */}
      <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 p-4 rounded-3xl shadow-lg space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <span>Quick Select Provider (Click to view review & rates)</span>
          {selectedProviderId && (
            <button
              onClick={() => setSelectedProviderId(null)}
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-bold text-xs"
            >
              Show All Providers
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setSelectedProviderId(null)}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold shrink-0 transition-all ${
              selectedProviderId === null
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            All (15)
          </button>

          {providers.map(p => {
            const isSelected = selectedProviderId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedProviderId(isSelected ? null : p.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 border transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-md scale-105'
                    : 'bg-slate-100 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <img src={p.logo} alt={p.name} className="w-5 h-5 rounded-md object-cover" />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search provider name..."
            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Filter tags */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {tags.map(t => (
            <button
              key={t.id}
              onClick={() => {
                setSelectedTag(t.id);
                setSelectedProviderId(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                selectedTag === t.id && !selectedProviderId
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => {
          const quote = calculateProviderQuote(p.id, 1000, sourceCurrency);

          return (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/60 transition-all duration-200 group hover:shadow-xl shadow-slate-200/50 dark:shadow-none"
            >
              <div>
                {/* Clickable Header */}
                <Link to={`/providers/${p.slug}`} className="block">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <img src={p.logo} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700" />
                      <div>
                        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                          <span>{p.name}</span>
                          <ArrowRight className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-amber-500 dark:text-amber-400 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 dark:fill-amber-400" />
                          <span>{p.rating} / 5.0</span>
                          <span className="text-slate-400 dark:text-slate-500">({p.reviewCount.toLocaleString()})</span>
                        </div>
                      </div>
                    </div>

                    {p.badge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30">
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <div className="bg-slate-100 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 mb-4">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">Best for: </span>
                    <span>{p.bestFor}</span>
                  </div>

                  {/* Rate Quote Pill */}
                  <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 mb-4 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                      <span>1,000 {sourceCurrency} Delivers:</span>
                      <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">₹{quote.inrReceived.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                      <span>Rate: 1 {sourceCurrency} = ₹{quote.effectiveRate.toFixed(2)}</span>
                      <span>Speed: {quote.deliverySpeed}</span>
                    </div>
                  </div>
                </Link>

                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 mb-6">
                  {p.pros.slice(0, 3).map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <Link
                  to={`/providers/${p.slug}`}
                  className="flex-1 text-center py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors"
                >
                  Full Review
                </Link>
                <a
                  href={p.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-transform hover:scale-[1.02]"
                >
                  <span>Visit Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
