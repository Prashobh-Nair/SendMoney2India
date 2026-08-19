import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { COMPARISONS } from '../data/comparisons';
import { PROVIDERS } from '../data/providers';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Trophy, Check, ExternalLink, ArrowRightLeft, ShieldCheck } from 'lucide-react';

export const CompareDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { sourceCurrency } = useApp();

  const comp = COMPARISONS.find(c => c.slug === slug) || COMPARISONS[0];
  const providerA = PROVIDERS.find(p => p.id === comp.providerAId)!;
  const providerB = PROVIDERS.find(p => p.id === comp.providerBId)!;
  const winner = PROVIDERS.find(p => p.id === comp.winnerId)!;

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Back Link */}
      <button
        onClick={() => navigate('/compare')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Comparisons Hub</span>
      </button>

      {/* Hero Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <img src={providerA.logo} alt={providerA.name} className="w-14 h-14 rounded-2xl object-cover border border-slate-700" />
            <span className="font-black text-2xl text-slate-500">VS</span>
            <img src={providerB.logo} alt={providerB.name} className="w-14 h-14 rounded-2xl object-cover border border-slate-700" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-white">{comp.title}</h1>
            <p className="text-xs text-slate-400 max-w-xl">{comp.summary}</p>
          </div>
        </div>

        {/* Verdict Box */}
        <div className="bg-emerald-950/80 border border-emerald-500/40 p-5 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm">
            <Trophy className="w-5 h-5" />
            <span>Editor's Verdict: {winner.name} Wins Overall</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed">
            {comp.verdict}
          </p>
        </div>
      </div>

      {/* Feature by Feature Comparison Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="text-xl font-black text-white">Side-by-Side Feature Matrix</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
                <th className="p-3">Feature</th>
                <th className="p-3 font-extrabold text-white text-sm">{providerA.name}</th>
                <th className="p-3 font-extrabold text-white text-sm">{providerB.name}</th>
                <th className="p-3 text-right">Winner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comp.comparisonPoints.map((point, idx) => (
                <tr key={idx} className="hover:bg-slate-850">
                  <td className="p-3 font-semibold text-slate-300">{point.feature}</td>
                  <td className={`p-3 font-medium ${point.winner === 'A' ? 'text-emerald-400 font-bold' : 'text-slate-200'}`}>
                    {point.providerAValue}
                  </td>
                  <td className={`p-3 font-medium ${point.winner === 'B' ? 'text-emerald-400 font-bold' : 'text-slate-200'}`}>
                    {point.providerBValue}
                  </td>
                  <td className="p-3 text-right font-bold">
                    {point.winner === 'A' ? (
                      <span className="text-emerald-400">{providerA.name}</span>
                    ) : point.winner === 'B' ? (
                      <span className="text-emerald-400">{providerB.name}</span>
                    ) : (
                      <span className="text-slate-400">Tie</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-tier INR Payout Comparison Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="text-xl font-black text-white">INR Received Across Transfer Sizes</h2>
        <p className="text-xs text-slate-400">
          Comparing total Indian Rupees (INR) delivered at different transfer amounts from USD to India.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
                <th className="p-3">Transfer Amount</th>
                <th className="p-3">{providerA.name} Recipient INR</th>
                <th className="p-3">{providerB.name} Recipient INR</th>
                <th className="p-3 text-right">Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {comp.feeBreakdown.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-850">
                  <td className="p-3 font-extrabold text-white">${row.amountUSD.toLocaleString()} USD</td>
                  <td className="p-3 font-bold text-emerald-400">₹{row.providerAReceiveINR.toLocaleString()}</td>
                  <td className="p-3 font-bold text-emerald-400">₹{row.providerBReceiveINR.toLocaleString()}</td>
                  <td className="p-3 text-right font-bold text-amber-400">
                    +₹{row.differenceINR.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Provider Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-3">
            <img src={providerA.logo} alt={providerA.name} className="w-10 h-10 rounded-xl object-cover" />
            <h3 className="font-extrabold text-lg text-white">{providerA.name}</h3>
          </div>
          <p className="text-xs text-slate-400">{providerA.summary}</p>
          <a
            href={providerA.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg"
          >
            <span>Visit {providerA.name} Official Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-3">
            <img src={providerB.logo} alt={providerB.name} className="w-10 h-10 rounded-xl object-cover" />
            <h3 className="font-extrabold text-lg text-white">{providerB.name}</h3>
          </div>
          <p className="text-xs text-slate-400">{providerB.summary}</p>
          <a
            href={providerB.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg"
          >
            <span>Visit {providerB.name} Official Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
