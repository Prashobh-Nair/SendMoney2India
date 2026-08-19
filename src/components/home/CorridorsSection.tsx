import React from 'react';
import { useApp } from '../../context/AppContext';
import { CurrencyCode } from '../../types';

export const CorridorsSection: React.FC = () => {
  const { setSourceCurrency, currencies } = useApp();

  const corridors = [
    { country: 'United States', flag: '🇺🇸', currencyCode: 'USD', name: 'USA to India', annual: '$50.2 Billion', popular: ['Wise', 'Remitly', 'Unplex', 'Xe'] },
    { country: 'Canada', flag: '🇨🇦', currencyCode: 'CAD', name: 'Canada to India', annual: '$14.8 Billion', popular: ['Wise', 'LemFi', 'Instarem'] },
    { country: 'United Kingdom', flag: '🇬🇧', currencyCode: 'GBP', name: 'UK to India', annual: '$18.5 Billion', popular: ['Wise', 'LemFi', 'Remitly'] },
    { country: 'Eurozone', flag: '🇪🇺', currencyCode: 'EUR', name: 'Europe to India', annual: '$12.1 Billion', popular: ['Wise', 'Instarem', 'Xe'] },
    { country: 'Australia', flag: '🇦🇺', currencyCode: 'AUD', name: 'Australia to India', annual: '$9.4 Billion', popular: ['Wise', 'OFX', 'Remitly'] },
    { country: 'United Arab Emirates', flag: '🇦🇪', currencyCode: 'AED', name: 'UAE to India', annual: '$24.6 Billion', popular: ['Remitly', 'Unplex', 'Wise'] },
    { country: 'Singapore', flag: '🇸🇬', currencyCode: 'SGD', name: 'Singapore to India', annual: '$8.2 Billion', popular: ['Instarem', 'Wise', 'Xe'] },
    { country: 'New Zealand', flag: '🇳🇿', currencyCode: 'NZD', name: 'New Zealand to India', annual: '$3.1 Billion', popular: ['Wise', 'Remitly', 'OFX'] },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
        <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
          Global NRI Remittance Hub
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Every Remittance Corridor Covered
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Select your country of origin to instantly filter mid-market exchange rates and top licensed providers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {corridors.map(c => {
          const curr = currencies[c.currencyCode];
          return (
            <button
              key={c.currencyCode}
              onClick={() => setSourceCurrency(c.currencyCode as CurrencyCode)}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-left hover:border-emerald-500/50 hover:bg-slate-850 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl">{c.flag}</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                  ₹{curr.inrMidRate.toFixed(2)} INR
                </span>
              </div>

              <div className="font-extrabold text-base text-white group-hover:text-emerald-400 transition-colors">
                {c.name}
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Annual Volume: {c.annual}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>Top Providers:</span>
                <span className="font-semibold text-slate-200">{c.popular.join(', ')}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
