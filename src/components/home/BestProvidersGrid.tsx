import React from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ExternalLink, ShieldCheck, Check } from 'lucide-react';

export const BestProvidersGrid: React.FC = () => {
  const { providers, sourceCurrency, calculateProviderQuote } = useApp();

  const featured = providers.slice(0, 6);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
            Top Regulated Providers
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            The Best Remittance Services to India, Ranked
          </h2>
        </div>

        <Link
          to="/providers"
          className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 group"
        >
          <span>View All 15+ Providers</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map(p => {
          const quote = calculateProviderQuote(p.id, 1000, sourceCurrency);

          return (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-200 group hover:shadow-xl shadow-slate-200/50 dark:shadow-none"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <img src={p.logo} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700" />
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {p.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-amber-500 dark:text-amber-400 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 dark:fill-amber-400" />
                        <span>{p.rating} / 5.0</span>
                        <span className="text-slate-400 dark:text-slate-500">({p.reviewCount.toLocaleString()})</span>
                      </div>
                    </div>
                  </div>

                  {p.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30">
                      {p.badge}
                    </span>
                  )}
                </div>

                {/* Best For Tag */}
                <div className="bg-slate-100 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 mb-4 flex items-start gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">Best for:</span>
                  <span>{p.bestFor}</span>
                </div>

                {/* Rates Highlight Box */}
                <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 mb-4 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Rate (1 {sourceCurrency}):</span>
                    <span className="font-bold text-slate-900 dark:text-white">₹{quote.effectiveRate.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Transfer Speed:</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{quote.deliverySpeed}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-1">
                    <span className="text-slate-500 dark:text-slate-400 font-semibold">1,000 {sourceCurrency} Delivers:</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">₹{quote.inrReceived.toLocaleString()}</span>
                  </div>
                </div>

                {/* Top Pros */}
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 mb-6">
                  {p.pros.slice(0, 2).map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Link
                  to={`/providers/${p.slug}`}
                  className="flex-1 text-center py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors"
                >
                  Read Review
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
    </section>
  );
};
