import React, { useState } from 'react';
import { Gift, Copy, Check, Sparkles, ExternalLink } from 'lucide-react';
import { PROVIDERS } from '../../data/providers';

export const ActiveOffersSection: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const promos = PROVIDERS.filter(p => p.activePromo);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1">
        <Sparkles className="w-4 h-4" />
        <span>Exclusive NRI Promos</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-black text-white mb-8">
        Active Coupons, Discounts & Rate Boosts
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {promos.map(p => (
          <div
            key={p.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between hover:border-emerald-500/50 transition-all group"
          >
            {/* Top accent badge */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <img src={p.logo} alt={p.name} className="w-9 h-9 rounded-lg object-cover" />
                <span className="font-extrabold text-base text-white">{p.name}</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                {p.activePromo?.discountValue}
              </span>
            </div>

            <div className="space-y-2 mb-6">
              <p className="text-sm font-bold text-slate-200">{p.activePromo?.description}</p>
              <p className="text-xs text-slate-400">Validity: {p.activePromo?.expiresIn}</p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <code className="text-xs font-mono font-bold text-emerald-400">
                  {p.activePromo?.code}
                </code>
                <button
                  onClick={() => handleCopy(p.activePromo!.code)}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white font-semibold"
                >
                  {copiedCode === p.activePromo?.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={p.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
              >
                <span>Claim Offer on {p.name}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
