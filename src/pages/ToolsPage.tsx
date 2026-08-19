import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calculator, Percent, Bell, ArrowRight, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';
import { CurrencyCode } from '../types';

export const ToolsPage: React.FC = () => {
  const { sourceCurrency, setSourceCurrency, amount, setAmount, currencies, providers, calculateProviderQuote } = useApp();
  const [activeTab, setActiveTab] = useState<'calculator' | 'tcs' | 'alerts'>('calculator');

  // TCS Calculator State
  const [tcsRemittanceINR, setTcsRemittanceINR] = useState<number>(1000000); // Default 10 Lakhs INR
  const [remittancePurpose, setRemittancePurpose] = useState<'other' | 'education_loan' | 'education_self' | 'medical'>('other');

  // Rate Alert State
  const [alertEmail, setAlertEmail] = useState<string>('');
  const [alertTargetRate, setAlertTargetRate] = useState<number>(88.00);
  const [alertSuccess, setAlertSuccess] = useState<boolean>(false);

  // TCS Tax Calculation logic (LRS 2026 Rules)
  // Threshold: ₹700,000 INR per financial year
  const tcsThreshold = 700000;
  const taxableAmount = Math.max(0, tcsRemittanceINR - tcsThreshold);
  
  let tcsRatePercent = 20; // Default 20% for generic foreign remittances > 7L
  if (remittancePurpose === 'education_loan') tcsRatePercent = 0.5;
  else if (remittancePurpose === 'education_self' || remittancePurpose === 'medical') tcsRatePercent = 5;

  const estimatedTCSLiability = Math.round((taxableAmount * tcsRatePercent) / 100);

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertEmail) return;
    setAlertSuccess(true);
    setTimeout(() => setAlertSuccess(false), 5000);
  };

  const quotes = providers.map(p => calculateProviderQuote(p.id, amount, sourceCurrency));
  quotes.sort((a, b) => b.inrReceived - a.inrReceived);
  const bestQuote = quotes[0];

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold shadow-sm">
          <Calculator className="w-4 h-4" />
          <span>NRI Financial Utilities & Calculators</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Smart Tools for Sending Money to India
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Calculate live effective exchange rates, estimate TCS tax liabilities under RBI LRS rules, and set instant target rate alerts.
        </p>
      </div>

      {/* Main Tool Selection Tabs */}
      <div className="flex bg-white dark:bg-[#0b121e] p-1.5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
            activeTab === 'calculator'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Rate & Fee Calculator</span>
        </button>

        <button
          onClick={() => setActiveTab('tcs')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
            activeTab === 'tcs'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Percent className="w-4 h-4" />
          <span>TCS Tax Calculator</span>
        </button>

        <button
          onClick={() => setActiveTab('alerts')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
            activeTab === 'alerts'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Rate Alert Notifier</span>
        </button>
      </div>

      {/* TAB 1: Rate & Fee Calculator */}
      {activeTab === 'calculator' && (
        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto space-y-8">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Live Remittance Rate & Payout Calculator</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Enter transfer details to compare net INR payout across all 15 regulated money transfer operators in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                You Send ({sourceCurrency})
              </label>
              <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2.5">
                <input
                  type="number"
                  value={amount}
                  onChange={e => setAmount(Math.max(1, Number(e.target.value)))}
                  className="w-full bg-transparent text-2xl font-black text-slate-900 dark:text-white focus:outline-none px-2"
                  min={1}
                />
                <select
                  value={sourceCurrency}
                  onChange={e => setSourceCurrency(e.target.value as CurrencyCode)}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-extrabold text-xs py-2 px-3 rounded-xl cursor-pointer"
                >
                  {Object.values(currencies).map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Best Guaranteed Payout (INR)
              </label>
              <div className="bg-emerald-50 dark:bg-[#04241a] border border-emerald-300 dark:border-emerald-500/60 rounded-2xl p-3.5 flex items-center justify-between text-emerald-800 dark:text-emerald-400">
                <div>
                  <div className="text-2xl font-black">₹{bestQuote?.inrReceived.toLocaleString()}</div>
                  <div className="text-[10px] font-bold">Via {providers.find(p => p.id === bestQuote?.providerId)?.name}</div>
                </div>
                <div className="text-right text-xs font-extrabold">
                  1 {sourceCurrency} = ₹{bestQuote?.effectiveRate}
                </div>
              </div>
            </div>
          </div>

          {/* Leaderboard Summary Table */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Top 5 Provider Rates for {amount} {sourceCurrency}</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              {quotes.slice(0, 5).map(q => {
                const p = providers.find(pr => pr.id === q.providerId)!;
                return (
                  <div key={q.providerId} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors">
                    <div className="flex items-center gap-3">
                      <img src={p.logo} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
                      <div>
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white">{p.name}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Fee: {q.totalFeeUSD === 0 ? 'Free' : `$${q.totalFeeUSD}`} • {q.deliverySpeed}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-black text-base text-emerald-600 dark:text-emerald-400">₹{q.inrReceived.toLocaleString()}</div>
                      <div className="text-[10px] text-slate-500">Rate: ₹{q.effectiveRate}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TCS Tax Calculator */}
      {activeTab === 'tcs' && (
        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto space-y-8">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">LRS / TCS Remittance Tax Calculator 2026</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Under RBI Liberalised Remittance Scheme (LRS), remittances out of India exceeding ₹7 Lakhs per fiscal year attract TCS (Tax Collected at Source).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Total Annual Remittance Out of India (INR)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-extrabold text-slate-400">₹</span>
                  <input
                    type="number"
                    value={tcsRemittanceINR}
                    onChange={e => setTcsRemittanceINR(Math.max(0, Number(e.target.value)))}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-8 pr-4 text-lg font-black text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Purpose of Remittance
                </label>
                <select
                  value={remittancePurpose}
                  onChange={e => setRemittancePurpose(e.target.value as any)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 px-4 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="other">General Transfer / Investments / Family Maintenance (20% TCS above ₹7L)</option>
                  <option value="education_loan">Overseas Education via Education Loan (0.5% TCS above ₹7L)</option>
                  <option value="education_self">Overseas Education via Self Funding (5% TCS above ₹7L)</option>
                  <option value="medical">Medical Treatment Abroad (5% TCS above ₹7L)</option>
                </select>
              </div>
            </div>

            {/* TCS Calculation Breakdown Box */}
            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                TCS Tax Breakdown
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Exemption Limit:</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹7,00,000</span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Taxable Amount (Above ₹7L):</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹{taxableAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Applicable TCS Rate:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{tcsRatePercent}%</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Estimated TCS Liability:</span>
                  <span className="text-emerald-600 dark:text-emerald-400">₹{estimatedTCSLiability.toLocaleString()}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 text-[11px] text-amber-800 dark:text-amber-300">
                <strong>Note:</strong> TCS is not a final tax cost. You can claim full refund or credit for TCS paid while filing your Income Tax Return (ITR) in India.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Rate Alert Notifier */}
      {activeTab === 'alerts' && (
        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto space-y-8">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Set Target Exchange Rate Alert</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Never miss a peak exchange rate. Receive instant notification when the mid-market rate reaches your target INR.
            </p>
          </div>

          <form onSubmit={handleCreateAlert} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Target Rate (1 USD to INR)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-extrabold text-slate-400">₹</span>
                  <input
                    type="number"
                    step="0.05"
                    value={alertTargetRate}
                    onChange={e => setAlertTargetRate(Number(e.target.value))}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-8 pr-4 text-lg font-black text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Notification Email Address
                </label>
                <input
                  type="email"
                  value={alertEmail}
                  onChange={e => setAlertEmail(e.target.value)}
                  placeholder="nri.investor@gmail.com"
                  required
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 px-4 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span>Create Rate Alert</span>
              </button>

              {alertSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Rate alert active! We will notify {alertEmail} when rate hits ₹{alertTargetRate}.</span>
                </div>
              )}
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Current Market Rate</span>
              </div>
              <p>
                1 USD = <strong className="text-emerald-600 dark:text-emerald-400 font-extrabold text-base">₹{currencies['USD'].inrMidRate.toFixed(2)} INR</strong>
              </p>
              <p>
                Rates fluctuate continuously. By setting an alert, our system polls rates 24/7 and dispatches instant notifications so you convert at peak rates.
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
