import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Star,
  ExternalLink,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Clock,
  Lock,
  Award,
  ArrowRight,
} from 'lucide-react';

export const ProviderDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { providers, sourceCurrency, calculateProviderQuote, amount } = useApp();
  const navigate = useNavigate();

  const provider = providers.find(p => p.slug === slug) || providers[0];
  const quote = calculateProviderQuote(provider.id, amount, sourceCurrency);

  const alternatives = providers.filter(p => p.id !== provider.id).slice(0, 3);

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Back link */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Providers Directory</span>
      </button>

      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <img
              src={provider.logo}
              alt={provider.name}
              className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-md"
            />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-4xl font-black text-white">{provider.name} Review</h1>
                {provider.badge && (
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-500/40">
                    {provider.badge}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">{provider.summary}</p>
            </div>
          </div>

          <a
            href={provider.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-transform hover:scale-105"
          >
            <span>Visit {provider.name} Official Site</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">User Rating</div>
            <div className="text-lg font-black text-amber-400 flex items-center justify-center gap-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{provider.rating} / 5.0</span>
            </div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">Trust Score</div>
            <div className="text-lg font-black text-emerald-400 flex items-center justify-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{provider.trustScore} / 10</span>
            </div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">Established</div>
            <div className="text-lg font-black text-white">{provider.establishedYear}</div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400">Transfer Speed</div>
            <div className="text-sm font-black text-emerald-400 flex items-center justify-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{quote.deliverySpeed}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Calculator & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Deep Review Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Pros & Cons */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-black text-white">Pros & Cons</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Pros */}
              <div className="bg-emerald-950/40 border border-emerald-500/20 p-4 rounded-2xl space-y-2">
                <div className="font-extrabold text-emerald-400 text-sm flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  <span>What We Like</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {provider.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="bg-rose-950/40 border border-rose-500/20 p-4 rounded-2xl space-y-2">
                <div className="font-extrabold text-rose-400 text-sm flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  <span>Keep in Mind</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {provider.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Fee & Rate Analysis */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-black text-white">Fee & Exchange Rate Structure</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              When sending money to India through {provider.name}, your total transfer cost consists of the upfront fixed fee plus any exchange rate margin charged on top of the mid-market rate.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="font-bold text-slate-200">Exchange Rate Margin</div>
                <div className="text-emerald-400 font-black text-lg">
                  {quote.percentFee === 0 ? '0% (True Mid-Market Rate)' : `${quote.percentFee}% Margin`}
                </div>
                <p className="text-slate-400">
                  {quote.percentFee === 0
                    ? 'No hidden rate markups added to conversion.'
                    : `FX conversion includes a small ${quote.percentFee}% margin above mid-market.`}
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="font-bold text-slate-200">Upfront Fixed Fee</div>
                <div className="text-white font-black text-lg">
                  {quote.fixedFee === 0 ? '$0.00 (Zero Upfront Fee)' : `$${quote.fixedFee.toFixed(2)} ${sourceCurrency}`}
                </div>
                <p className="text-slate-400">
                  Standard transfer fee for bank account funding.
                </p>
              </div>
            </div>
          </div>

          {/* Licensing & Security */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
            <h2 className="text-xl font-black text-white">Licensing & Regulatory Security</h2>
            <p className="text-xs text-slate-300">
              {provider.name} is fully regulated by official financial authorities in all operating jurisdictions:
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {provider.licenses.map(lic => (
                <span
                  key={lic}
                  className="bg-slate-950 border border-emerald-500/40 text-emerald-300 font-semibold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lic}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Quote Sidebar & Alternatives */}
        <div className="lg:col-span-4 space-y-6">
          {/* Live Quote Card */}
          <div className="bg-slate-900 border border-emerald-500/50 rounded-3xl p-6 space-y-4 shadow-xl shadow-emerald-500/5 sticky top-20">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Live Quote Calculator
            </div>
            <div className="text-2xl font-black text-white">
              {sourceCurrency} {amount.toLocaleString()} Transfer
            </div>

            <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Exchange Rate:</span>
                <span className="text-white font-semibold">1 {sourceCurrency} = ₹{quote.effectiveRate}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Upfront Fee:</span>
                <span className="text-white font-semibold">${quote.totalFeeUSD.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Delivery Time:</span>
                <span className="text-emerald-400 font-semibold">{quote.deliverySpeed}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-sm text-emerald-400">
                <span>Recipient Gets:</span>
                <span className="text-base">₹{quote.inrReceived.toLocaleString()}</span>
              </div>
            </div>

            <a
              href={provider.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-transform active:scale-95"
            >
              <span>Transfer with {provider.name}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Alternatives */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Top Alternatives to {provider.name}
              </div>
              <div className="space-y-2">
                {alternatives.map(alt => (
                  <Link
                    key={alt.id}
                    to={`/providers/${alt.slug}`}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={alt.logo} alt={alt.name} className="w-7 h-7 rounded-lg object-cover" />
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-emerald-400">
                        {alt.name}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
