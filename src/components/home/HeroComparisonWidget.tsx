import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CurrencyCode, TransferType } from '../../types';
import { Sparkles, ArrowRight, CheckCircle2, Zap, ChevronDown } from 'lucide-react';

export const HeroComparisonWidget: React.FC = () => {
  const {
    sourceCurrency,
    setSourceCurrency,
    amount,
    setAmount,
    transferType,
    setTransferType,
    currencies,
  } = useApp();

  const currentCurrency = currencies[sourceCurrency] || currencies['USD'];
  const [selectedPill, setSelectedPill] = useState<string>('Bank');

  const transferPills = ['Bank', 'Cash', 'NRE', 'NRO', 'Business'];

  const handlePillClick = (pill: string) => {
    setSelectedPill(pill);
    if (pill === 'Bank') setTransferType('bank');
    else if (pill === 'Cash') setTransferType('cash');
    else setTransferType('all');
  };

  const scrollToResults = () => {
    const el = document.getElementById('results-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 pb-16 overflow-hidden bg-slate-50 dark:bg-[#070c14] transition-colors duration-200">
      {/* Background ambient glowing gradient */}
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Trusted Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Trusted by 1.2M+ senders worldwide</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Compare live rates to <br />
              <span className="text-emerald-600 dark:text-emerald-400">send money to India.</span>
            </h1>

            {/* Description Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Compare rates from Wise, Remitly, Unplex, Xe, Instarem, LemFi and more — across every major corridor. Independent. Free. Updated every minute.
            </p>

            {/* 3 Checkmarks Row */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>15+ regulated providers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Live mid-market rates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Always free, never biased</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Calculator Card */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl dark:shadow-2xl space-y-6 transition-colors duration-200">
              {/* Card Top Header: LIVE COMPARISON + Live badge */}
              <div className="flex items-center justify-between">
                <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  LIVE COMPARISON
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-400 text-xs font-extrabold">
                  <Zap className="w-3 h-3 fill-emerald-600 dark:fill-emerald-400" />
                  <span>Live</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Compare Rates Now
              </h2>

              {/* YOU SEND Input Box */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  YOU SEND
                </label>
                <div className="flex items-center bg-slate-100 dark:bg-[#070d17] border border-slate-200 dark:border-slate-800 rounded-2xl p-2.5 hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                  <input
                    type="number"
                    value={amount}
                    onChange={e => setAmount(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-transparent text-2xl font-black text-slate-900 dark:text-white focus:outline-none px-2"
                    min={1}
                  />

                  <div className="relative shrink-0">
                    <select
                      value={sourceCurrency}
                      onChange={e => setSourceCurrency(e.target.value as CurrencyCode)}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-extrabold text-xs py-2 px-3 rounded-xl appearance-none pr-8 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      {Object.values(currencies).map(c => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* FROM & TO side-by-side inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* FROM */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    FROM
                  </label>
                  <div className="bg-slate-100 dark:bg-[#070d17] border border-slate-200 dark:border-slate-800 rounded-2xl py-3 px-4 flex items-center gap-2">
                    <span className="text-xl">{currentCurrency.flag}</span>
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-200">{currentCurrency.name}</span>
                  </div>
                </div>

                {/* TO */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    TO
                  </label>
                  <div className="bg-emerald-50 dark:bg-[#04241a] border border-emerald-300 dark:border-emerald-500/60 rounded-2xl py-3 px-4 flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                    <span className="text-xl">🇮🇳</span>
                    <span>India (INR)</span>
                  </div>
                </div>
              </div>

              {/* TRANSFER TYPE Horizontal Pill Filter */}
              <div className="space-y-2">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  TRANSFER TYPE
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {transferPills.map(pill => (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => handlePillClick(pill)}
                      className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                        selectedPill === pill
                          ? 'bg-emerald-500 text-slate-950 border border-emerald-500 shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Width Green Compare Rates Button */}
              <button
                type="button"
                onClick={scrollToResults}
                className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/25 transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <span>Compare Rates</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
