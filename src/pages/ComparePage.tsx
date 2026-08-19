import React, { useState } from 'react';
import { COMPARISONS } from '../data/comparisons';
import { PROVIDERS } from '../data/providers';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import {
  ArrowRightLeft,
  Trophy,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Percent,
  SlidersHorizontal,
  ChevronRight,
  ExternalLink,
  Info,
  Clock,
  DollarSign,
  Check,
} from 'lucide-react';
import { CurrencyCode } from '../types';

export const ComparePage: React.FC = () => {
  const { calculateProviderQuote, sourceCurrency, setSourceCurrency, currencies } = useApp();

  const [providerAId, setProviderAId] = useState<string>('unplex');
  const [providerBId, setProviderBId] = useState<string>('wise');
  const [customAmount, setCustomAmount] = useState<number>(1000);
  const [activePurposeFilter, setActivePurposeFilter] = useState<string>('all');

  // Compute live quotes
  const quoteA = calculateProviderQuote(providerAId, customAmount, sourceCurrency);
  const quoteB = calculateProviderQuote(providerBId, customAmount, sourceCurrency);
  const providerAObj = PROVIDERS.find(p => p.id === providerAId) || PROVIDERS[0];
  const providerBObj = PROVIDERS.find(p => p.id === providerBId) || PROVIDERS[1];

  const diffINR = Math.abs(quoteA.inrReceived - quoteB.inrReceived);
  const isAWinner = quoteA.inrReceived >= quoteB.inrReceived;
  const winnerObj = isAWinner ? providerAObj : providerBObj;
  const winnerQuote = isAWinner ? quoteA : quoteB;

  // Preset quick matchups
  const PRESET_MATCHUPS = [
    { name: 'Unplex vs Wise', pA: 'unplex', pB: 'wise', badge: 'WhatsApp vs Low Margin' },
    { name: 'Unplex vs Remitly', pA: 'unplex', pB: 'remitly', badge: 'Zero Fee vs Express Cash' },
    { name: 'Wise vs Remitly', pA: 'wise', pB: 'remitly', badge: 'Transparency vs Speed' },
    { name: 'Instarem vs Wise', pA: 'instarem', pB: 'wise', badge: 'InstaPoints vs Mid-Market' },
    { name: 'Unplex vs SBI', pA: 'unplex', pB: 'sbi-express-remit', badge: 'Instant UPI vs Bank' },
  ];

  // Transfer purpose filters
  const PURPOSE_FILTERS = [
    { id: 'all', label: 'All Matchups' },
    { id: 'small', label: 'Small Transfers ($100 - $1,000)' },
    { id: 'whatsapp', label: 'Instant UPI & WhatsApp' },
    { id: 'large', label: 'Large Transfers ($5,000+)' },
    { id: 'banks', label: 'Banks vs Fintech' },
  ];

  const filteredComparisons = COMPARISONS.filter(c => {
    if (activePurposeFilter === 'small') return c.id.includes('unplex') || c.id.includes('remitly');
    if (activePurposeFilter === 'whatsapp') return c.id.includes('unplex');
    if (activePurposeFilter === 'large') return c.id.includes('wise') || c.id.includes('ofx');
    if (activePurposeFilter === 'banks') return c.id.includes('sbi') || c.id.includes('icici');
    return true;
  });

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 animate-fade-up">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold shadow-sm">
          <ArrowRightLeft className="w-4 h-4" />
          <span>Practical Remittance Comparison Engine</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Compare Money Transfer Providers Side-by-Side
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Unbiased real-time comparison of exchange rates, transfer fees, payout speeds, and net Indian Rupees delivered to your recipient's bank or UPI ID.
        </p>
      </div>

      {/* -------------------- 1-CLICK QUICK MATCHUP BAR -------------------- */}
      <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-3xl shadow-lg space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-emerald-500" />
          <span>Popular 1-Click Matchups</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {PRESET_MATCHUPS.map(m => {
            const isSelected = providerAId === m.pA && providerBId === m.pB;
            return (
              <button
                key={m.name}
                onClick={() => {
                  setProviderAId(m.pA);
                  setProviderBId(m.pB);
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                  isSelected
                    ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <span>{m.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                  isSelected ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}>
                  {m.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* -------------------- INTERACTIVE LIVE COMPARISON TOOL -------------------- */}
      <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Inputs Control Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              Transfer Currency
            </label>
            <select
              value={sourceCurrency}
              onChange={e => setSourceCurrency(e.target.value as CurrencyCode)}
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 text-xs font-extrabold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {Object.values(currencies).map(c => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} ({c.name})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              Sending Amount ({sourceCurrency})
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-black text-slate-400">
                {currencies[sourceCurrency]?.symbol || '$'}
              </span>
              <input
                type="number"
                value={customAmount}
                onChange={e => setCustomAmount(Math.max(1, Number(e.target.value)))}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-2.5 pl-8 pr-4 text-base font-black text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              Quick Presets
            </label>
            <div className="flex gap-1.5">
              {[300, 1000, 3000, 5000].map(amt => (
                <button
                  key={amt}
                  onClick={() => setCustomAmount(amt)}
                  className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                    customAmount === amt
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {currencies[sourceCurrency]?.symbol || '$'}{amt >= 1000 ? `${amt / 1000}k` : amt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Match Winner Verdict Banner */}
        <div className="bg-emerald-100/80 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 p-4 sm:p-5 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-xl shrink-0 shadow-md">
              🏆
            </div>
            <div>
              <div className="font-black text-slate-900 dark:text-white text-sm sm:text-base">
                Winner: {winnerObj.name} (Delivers +₹{diffINR.toLocaleString()} More)
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {winnerObj.id === 'unplex' ? (
                  <span>
                    <strong>Unplex</strong> wins for small & medium transfers with <strong>$0 zero fixed fee</strong> and instant 30-second UPI deposit to India!
                  </span>
                ) : (
                  <span>
                    <strong>{winnerObj.name}</strong> offers the best rate markup for sending {currencies[sourceCurrency]?.symbol || '$'}{customAmount.toLocaleString()} {sourceCurrency} to India.
                  </span>
                )}
              </div>
            </div>
          </div>

          <a
            href={winnerObj.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 cursor-pointer text-center flex items-center justify-center gap-1.5"
          >
            <span>Send Money via {winnerObj.name}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* MOBILE CARD STACK VIEW (< 768px) - 100% Responsive, Zero Horizontal Overflow */}
        <div className="block md:hidden space-y-4">
          {/* PROVIDER A MOBILE CARD */}
          <div className={`p-5 rounded-3xl border ${
            isAWinner
              ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500/60 shadow-lg'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <img src={providerAObj.logo} alt={providerAObj.name} className="w-8 h-8 rounded-xl object-contain" />
                <span className="font-extrabold text-sm text-slate-900 dark:text-white">{providerAObj.name}</span>
              </div>
              {isAWinner && (
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950">
                  🏆 WINNER (+₹{diffINR.toLocaleString()})
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs border-y border-slate-200 dark:border-slate-800 py-3">
              <div className="flex justify-between">
                <span className="text-slate-500">Recipient Receives:</span>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-base">₹{quoteA.inrReceived.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Exchange Rate:</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{quoteA.effectiveRate.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Transfer Fee:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{quoteA.totalFeeUSD === 0 ? 'Free ($0)' : `$${quoteA.totalFeeUSD.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Speed:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{quoteA.deliverySpeed}</span>
              </div>
            </div>

            <a
              href={providerAObj.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <span>Visit {providerAObj.name}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="text-center font-black text-xs text-slate-400 uppercase tracking-widest">
            — VS —
          </div>

          {/* PROVIDER B MOBILE CARD */}
          <div className={`p-5 rounded-3xl border ${
            !isAWinner
              ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500/60 shadow-lg'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <img src={providerBObj.logo} alt={providerBObj.name} className="w-8 h-8 rounded-xl object-contain" />
                <span className="font-extrabold text-sm text-slate-900 dark:text-white">{providerBObj.name}</span>
              </div>
              {!isAWinner && (
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950">
                  🏆 WINNER (+₹{diffINR.toLocaleString()})
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs border-y border-slate-200 dark:border-slate-800 py-3">
              <div className="flex justify-between">
                <span className="text-slate-500">Recipient Receives:</span>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-base">₹{quoteB.inrReceived.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Exchange Rate:</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{quoteB.effectiveRate.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Transfer Fee:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{quoteB.totalFeeUSD === 0 ? 'Free ($0)' : `$${quoteB.totalFeeUSD.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Speed:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{quoteB.deliverySpeed}</span>
              </div>
            </div>

            <a
              href={providerBObj.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <span>Visit {providerBObj.name}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* TABLE VIEW FOR TABLETS & DESKTOPS (>= 768px) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-4 w-1/3">FEATURE / METRIC</th>
                <th className="py-3.5 px-4 w-1/3">
                  <div className="flex items-center gap-2">
                    <select
                      value={providerAId}
                      onChange={e => setProviderAId(e.target.value)}
                      className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2 py-1 font-extrabold text-slate-900 dark:text-white"
                    >
                      {PROVIDERS.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                    {isAWinner && <span className="text-[10px] font-black text-emerald-500">🏆 WINNER</span>}
                  </div>
                </th>
                <th className="py-3.5 px-4 w-1/3">
                  <div className="flex items-center gap-2">
                    <select
                      value={providerBId}
                      onChange={e => setProviderBId(e.target.value)}
                      className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2 py-1 font-extrabold text-slate-900 dark:text-white"
                    >
                      {PROVIDERS.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                    {!isAWinner && <span className="text-[10px] font-black text-emerald-500">🏆 WINNER</span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
              {/* Row 1: Total Received INR */}
              <tr className="bg-slate-50/50 dark:bg-slate-900/40">
                <td className="py-4 px-4 font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span>Total Received in India</span>
                </td>
                <td className={`py-4 px-4 font-black text-base ${isAWinner ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                  ₹{quoteA.inrReceived.toLocaleString()}
                </td>
                <td className={`py-4 px-4 font-black text-base ${!isAWinner ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                  ₹{quoteB.inrReceived.toLocaleString()}
                </td>
              </tr>

              {/* Row 2: Effective Exchange Rate */}
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-700 dark:text-slate-300">
                  Effective Exchange Rate
                </td>
                <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                  ₹{quoteA.effectiveRate.toFixed(4)}
                </td>
                <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                  ₹{quoteB.effectiveRate.toFixed(4)}
                </td>
              </tr>

              {/* Row 3: Fixed Fee */}
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-700 dark:text-slate-300">
                  Transfer Fee
                </td>
                <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-slate-200">
                  {quoteA.totalFeeUSD === 0 ? '₹0 (Zero Fee)' : `${currencies[sourceCurrency]?.symbol || '$'}${quoteA.totalFeeUSD}`}
                </td>
                <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-slate-200">
                  {quoteB.totalFeeUSD === 0 ? '₹0 (Zero Fee)' : `${currencies[sourceCurrency]?.symbol || '$'}${quoteB.totalFeeUSD}`}
                </td>
              </tr>

              {/* Row 4: Delivery Speed */}
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-700 dark:text-slate-300">
                  Delivery Speed
                </td>
                <td className="py-3.5 px-4 font-extrabold text-emerald-600 dark:text-emerald-400">
                  {quoteA.deliverySpeed}
                </td>
                <td className="py-3.5 px-4 font-extrabold text-emerald-600 dark:text-emerald-400">
                  {quoteB.deliverySpeed}
                </td>
              </tr>

              {/* Row 5: Payout Methods */}
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-700 dark:text-slate-300">
                  Supported Payouts
                </td>
                <td className="py-3.5 px-4 text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                  {providerAObj.payoutMethods.join(', ')}
                </td>
                <td className="py-3.5 px-4 text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                  {providerBObj.payoutMethods.join(', ')}
                </td>
              </tr>

              {/* Row 6: User Rating */}
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-700 dark:text-slate-300">
                  Trust Score & Rating
                </td>
                <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                  ★ {providerAObj.rating}/5 ({providerAObj.trustScore}/10 Trust)
                </td>
                <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                  ★ {providerBObj.rating}/5 ({providerBObj.trustScore}/10 Trust)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* -------------------- SHOWDOWN CARDS WITH PURPOSE FILTERS -------------------- */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Curated Head-to-Head Showdowns
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Filter comparisons based on your transfer amount and preferred payout method.
            </p>
          </div>

          {/* Purpose Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
            {PURPOSE_FILTERS.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActivePurposeFilter(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  activePurposeFilter === cat.id
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Showdown Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredComparisons.map(comp => {
            const providerA = PROVIDERS.find(p => p.id === comp.providerAId)!;
            const providerB = PROVIDERS.find(p => p.id === comp.providerBId)!;
            const winner = PROVIDERS.find(p => p.id === comp.winnerId)!;

            const qA = calculateProviderQuote(providerA.id, 1000, 'USD');
            const qB = calculateProviderQuote(providerB.id, 1000, 'USD');

            return (
              <div
                key={comp.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover-lift hover:border-emerald-500/60 shadow-xl shadow-slate-200/50 dark:shadow-none group transition-all"
              >
                <div className="space-y-4">
                  {/* Header: Provider A vs Provider B */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                    {/* Provider A */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        <img src={providerA.logo} alt={providerA.name} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white">{providerA.name}</div>
                        <div className="text-[10px] text-slate-500">Rate: ₹{qA.effectiveRate.toFixed(2)}</div>
                      </div>
                    </div>

                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase px-2.5 py-1 bg-slate-100 dark:bg-slate-950 rounded-lg">
                      VS
                    </span>

                    {/* Provider B */}
                    <div className="flex items-center gap-2.5">
                      <div className="text-right">
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white">{providerB.name}</div>
                        <div className="text-[10px] text-slate-500">Rate: ₹{qB.effectiveRate.toFixed(2)}</div>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        <img src={providerB.logo} alt={providerB.name} className="w-full h-full object-contain" />
                      </div>
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-1.5">
                      {comp.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {comp.summary}
                    </p>
                  </div>

                  {/* Winner Banner */}
                  <div className="bg-emerald-100/70 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/30 p-3 rounded-2xl flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-extrabold">
                      <Trophy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Winner: {winner.name}</span>
                    </div>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-wider">
                      Recommended
                    </span>
                  </div>
                </div>

                <Link
                  to={`/compare/${comp.slug}`}
                  className="mt-6 w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-800 dark:text-slate-200 font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Read Full Analysis</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
