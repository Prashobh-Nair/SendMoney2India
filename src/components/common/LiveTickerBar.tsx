import React from 'react';
import { useApp } from '../../context/AppContext';
import { CurrencyCode } from '../../types';

export const LiveTickerBar: React.FC = () => {
  const { currencies, setSourceCurrency } = useApp();

  const currencyList = Object.values(currencies);
  const tickerItems = [...currencyList, ...currencyList, ...currencyList];

  return (
    <div className="bg-slate-100 dark:bg-[#050911] border-b border-slate-200 dark:border-slate-800/80 text-[11px] py-2 overflow-hidden relative select-none transition-colors duration-200">
      <div className="animate-marquee flex items-center gap-8 py-0.5 text-slate-600 dark:text-slate-400">
        {tickerItems.map((curr, idx) => {
          const isPositive = curr.change24h >= 0;
          return (
            <button
              key={`${curr.code}-${idx}`}
              onClick={() => setSourceCurrency(curr.code as CurrencyCode)}
              className="flex items-center gap-2 shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer group whitespace-nowrap"
              title={`Click to select ${curr.code} (Live Mid-Market Rate: ₹${curr.inrMidRate})`}
            >
              <span className="font-bold text-slate-600 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                {curr.code}/INR
              </span>
              <span className="font-black text-slate-900 dark:text-slate-100 text-xs">
                ₹{curr.inrMidRate.toFixed(2)}
              </span>
              <span className={`flex items-center text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                isPositive
                  ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400'
                  : 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-400'
              }`}>
                {isPositive ? '↑' : '↓'}{Math.abs(curr.change24h)}%
              </span>
              <span className="text-slate-300 dark:text-slate-700 ml-1">•</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
