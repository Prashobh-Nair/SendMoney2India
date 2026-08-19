import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Clock,
  ArrowRight,
  TrendingUp,
  Star,
  Award,
  Zap,
} from 'lucide-react';
import { Provider } from '../../types';

export const ResultsTable: React.FC = () => {
  const { providers, calculateProviderQuote, amount, sourceCurrency, sortBy, transferType } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Filter providers by transfer type if selected
  const filteredProviders = providers.filter(p => {
    if (transferType === 'all') return true;
    if (transferType === 'cash') return p.payoutMethods.some(m => m.toLowerCase().includes('cash'));
    if (transferType === 'card') return p.paymentMethods.some(m => m.toLowerCase().includes('card'));
    if (transferType === 'bank') return p.payoutMethods.some(m => m.toLowerCase().includes('bank') || m.toLowerCase().includes('upi'));
    return true;
  });

  // Calculate quotes for filtered providers
  const quotes = filteredProviders.map(p => {
    const quote = calculateProviderQuote(p.id, amount, sourceCurrency);
    return {
      provider: p,
      ...quote,
    };
  });

  // Sort by INR received
  quotes.sort((a, b) => b.inrReceived - a.inrReceived);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <section id="results-section" className="py-12 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#070c14] transition-colors duration-200">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-emerald-500" />
            <span>LIVE COMPARISON LEADERBOARD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Top Rates for Your Transfer
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Comparing {quotes.length} licensed remittance providers for sending {sourceCurrency} {amount.toLocaleString()} → INR.
          </p>
        </div>

        <Link
          to="/compare"
          className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 group shrink-0"
        >
          <span>Compare Head-to-Head</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* MOBILE CARD VIEW FOR SMARTPHONES (< 640px) */}
      <div className="block sm:hidden space-y-4">
        {quotes.map((q, idx) => {
          const isTop = idx === 0;
          return (
            <div
              key={`mob-${q.provider.id}`}
              className={`p-5 rounded-3xl border transition-all ${
                isTop
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500/60 shadow-lg shadow-emerald-500/10'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src={q.provider.logo}
                    alt={q.provider.name}
                    className="w-9 h-9 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div>
                    <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {q.provider.name}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      ★ {q.provider.rating} • {q.deliverySpeed}
                    </div>
                  </div>
                </div>

                {isTop && (
                  <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950">
                    #1 Best Rate
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 py-3 border-y border-slate-200 dark:border-slate-800/80 text-xs">
                <div>
                  <div className="text-[10px] text-slate-500">Exchange Rate</div>
                  <div className="font-extrabold text-slate-900 dark:text-white">₹{q.effectiveRate.toFixed(4)}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">Transfer Fee</div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    {q.totalFeeUSD === 0 ? 'Free ($0)' : `$${q.totalFeeUSD.toFixed(2)}`}
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Recipient Receives</div>
                  <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                    ₹{q.inrReceived.toLocaleString()}
                  </div>
                </div>

                <a
                  href={q.provider.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-md transition-all active:scale-95"
                >
                  Send Money →
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* TABLE VIEW FOR TABLETS & DESKTOPS (>= 640px) */}
      <div className="hidden sm:block bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl transition-colors duration-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[750px]">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#070d17] border-b border-slate-200 dark:border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-4 px-6">PROVIDER</th>
                <th className="py-4 px-4 text-center">EXCHANGE RATE</th>
                <th className="py-4 px-4 text-center">FEE</th>
                <th className="py-4 px-4 text-center">SPEED</th>
                <th className="py-4 px-4 text-center">TRUST</th>
                <th className="py-4 px-6 text-right">RECEIVE (INR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {quotes.map((q, idx) => {
                const isTop = idx === 0;

                return (
                  <tr key={q.provider.id} className="hover:bg-slate-100/70 dark:hover:bg-[#111a2e] transition-colors duration-150 group">
                    {/* PROVIDER */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={q.provider.logo}
                          alt={q.provider.name}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700/80 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <Link
                              to={`/providers/${q.provider.slug}`}
                              className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                            >
                              {q.provider.name}
                            </Link>

                            {/* Badges */}
                            {isTop && (
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/40">
                                Best Rate
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* EXCHANGE RATE */}
                    <td className="py-4 px-4 text-center">
                      <div className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
                        {q.effectiveRate.toFixed(4)}
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 uppercase">
                        {sourceCurrency}→INR
                      </div>
                    </td>

                    {/* FEE */}
                    <td className="py-4 px-4 text-center">
                      {q.totalFeeUSD === 0 ? (
                        <span className="font-extrabold text-sm text-emerald-600 dark:text-emerald-400">Free</span>
                      ) : (
                        <span className="font-extrabold text-sm text-slate-800 dark:text-slate-200">
                          {sourceCurrency} {q.totalFeeUSD.toFixed(2)}
                        </span>
                      )}
                    </td>

                    {/* SPEED */}
                    <td className="py-4 px-4 text-center">
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
                        {q.deliverySpeed}
                      </span>
                    </td>

                    {/* TRUST */}
                    <td className="py-4 px-4 text-center">
                      <div className="inline-flex items-center gap-1 text-amber-500 dark:text-amber-400 font-extrabold text-xs bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
                        <span>★</span>
                        <span>{q.provider.rating}</span>
                      </div>
                    </td>

                    {/* RECEIVE (INR) */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <div>
                          <div className="font-black text-base text-emerald-600 dark:text-emerald-400">
                            ₹{q.inrReceived.toLocaleString()}
                          </div>
                          <div className="text-[10px] font-semibold text-slate-500">
                            Total INR
                          </div>
                        </div>

                        <a
                          href={q.provider.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-full border border-emerald-500 hover:bg-emerald-500 hover:text-slate-950 text-emerald-600 dark:text-emerald-400 font-bold text-xs transition-all flex items-center gap-1 shrink-0"
                        >
                          <span>Send</span>
                          <span>→</span>
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer row inside table card */}
        <div className="bg-slate-100 dark:bg-[#070d17] border-t border-slate-200 dark:border-slate-800/80 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Live FX Rate: ~{quotes[0]?.effectiveRate.toFixed(4)} per {sourceCurrency}</span>
          </div>
          <div>
            Updated {currentTime}
          </div>
        </div>
      </div>
    </section>
  );
};
