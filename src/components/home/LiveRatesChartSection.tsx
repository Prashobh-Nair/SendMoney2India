import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CurrencyCode } from '../../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, Bell, CheckCircle, RefreshCw } from 'lucide-react';

export const LiveRatesChartSection: React.FC = () => {
  const { currencies, sourceCurrency, setSourceCurrency } = useApp();
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D' | '1Y'>('30D');
  const [alertEmail, setAlertEmail] = useState('');
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  const currentCurr = currencies[sourceCurrency] || currencies['USD'];

  // Generate historical chart data relative to current rate
  const baseRate = currentCurr.inrMidRate;
  const sampleChartData = [
    { date: 'Day 1', rate: Number((baseRate - 0.85).toFixed(2)) },
    { date: 'Day 5', rate: Number((baseRate - 0.60).toFixed(2)) },
    { date: 'Day 10', rate: Number((baseRate - 0.20).toFixed(2)) },
    { date: 'Day 15', rate: Number((baseRate - 0.45).toFixed(2)) },
    { date: 'Day 20', rate: Number((baseRate + 0.15).toFixed(2)) },
    { date: 'Day 25', rate: Number((baseRate - 0.10).toFixed(2)) },
    { date: 'Today', rate: baseRate },
  ];

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (alertEmail) {
      setAlertSubmitted(true);
      setTimeout(() => {
        setAlertSubmitted(false);
        setAlertEmail('');
      }, 4000);
    }
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Chart Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  <span>Real-Time Exchange Rate Chart</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  1 {currentCurr.code} to INR Rate History
                </h2>
              </div>

              {/* Timeframe selector */}
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                {(['7D', '30D', '90D', '1Y'] as const).map(tf => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                      timeframe === tf ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Current rate summary pill */}
            <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
              <div>
                <div className="text-xs text-slate-400">Current Mid-Market Rate</div>
                <div className="text-2xl font-black text-emerald-400">
                  ₹{currentCurr.inrMidRate.toFixed(2)} INR
                </div>
              </div>
              <div className="h-8 w-[1px] bg-slate-800"></div>
              <div>
                <div className="text-xs text-slate-400">24h Change</div>
                <div className={`text-sm font-extrabold ${currentCurr.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {currentCurr.change24h >= 0 ? '+' : ''}{currentCurr.change24h}%
                </div>
              </div>
            </div>

            {/* Recharts Chart Container */}
            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sampleChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis domain={['auto', 'auto']} stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '12px' }}
                    labelStyle={{ color: '#94a3b8' }}
                    itemStyle={{ color: '#34d399', fontWeight: 'bold' }}
                    formatter={(val: number) => [`₹${val} INR`, `1 ${currentCurr.code}`]}
                  />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981', r: 4 }}
                    activeDot={{ r: 6, fill: '#34d399' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Rate Alert Subscription Box */}
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Bell className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-extrabold text-xl text-white">
                Set Rate Alert for {currentCurr.code} / INR
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Never miss an exchange rate peak. Receive instant email notifications when the rate reaches your target INR.
              </p>
            </div>

            {alertSubmitted ? (
              <div className="bg-emerald-950/80 border border-emerald-500/40 rounded-xl p-4 flex items-center gap-3 text-emerald-300 text-xs font-semibold">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Rate alert configured! We will notify you when {currentCurr.code} rises.</span>
              </div>
            ) : (
              <form onSubmit={handleAlertSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Target Rate (INR)
                  </label>
                  <input
                    type="text"
                    defaultValue={`₹${(currentCurr.inrMidRate + 0.5).toFixed(2)}`}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-sm font-bold text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    value={alertEmail}
                    onChange={e => setAlertEmail(e.target.value)}
                    placeholder="nri.investor@gmail.com"
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-transform active:scale-95"
                >
                  Create Rate Alert
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
