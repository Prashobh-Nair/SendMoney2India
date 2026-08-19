import React from 'react';
import { useApp } from '../context/AppContext';
import { LiveRatesChartSection } from '../components/home/LiveRatesChartSection';
import { TrendingUp, RefreshCw, Zap } from 'lucide-react';
import { CurrencyCode } from '../types';

export const RatesPage: React.FC = () => {
  const { currencies, setSourceCurrency } = useApp();

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          <TrendingUp className="w-4 h-4" />
          <span>Real-Time Currency Rates Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">
          Live Mid-Market Exchange Rates to Indian Rupee (INR)
        </h1>
        <p className="text-sm text-slate-400">
          Track official interbank exchange rates, 24-hour fluctuations, and historical rate charts for USD, CAD, GBP, EUR, AUD, AED, SGD, and NZD.
        </p>
      </div>

      {/* Grid of all currency rate cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(currencies).map(c => (
          <button
            key={c.code}
            onClick={() => setSourceCurrency(c.code as CurrencyCode)}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-left hover:border-emerald-500/50 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">{c.flag}</span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded ${
                  c.change24h >= 0 ? 'bg-emerald-950 text-emerald-400' : 'bg-rose-950 text-rose-400'
                }`}
              >
                {c.change24h >= 0 ? '+' : ''}{c.change24h}%
              </span>
            </div>
            <div className="font-extrabold text-base text-white group-hover:text-emerald-400 transition-colors">
              1 {c.code} ({c.name})
            </div>
            <div className="text-2xl font-black text-emerald-400 mt-1">
              ₹{c.inrMidRate.toFixed(2)} INR
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Chart & Alert */}
      <LiveRatesChartSection />
    </div>
  );
};
