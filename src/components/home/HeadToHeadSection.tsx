import React from 'react';
import { COMPARISONS } from '../../data/comparisons';
import { PROVIDERS } from '../../data/providers';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowRightLeft, Trophy } from 'lucide-react';

export const HeadToHeadSection: React.FC = () => {
  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1.5">
            <ArrowRightLeft className="w-4 h-4" />
            <span>Popular Head-to-Head Comparisons</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Which Provider Delivers More INR?
          </h2>
        </div>

        <Link
          to="/compare"
          className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 group"
        >
          <span>Explore All Pairings</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COMPARISONS.map(comp => {
          const providerA = PROVIDERS.find(p => p.id === comp.providerAId)!;
          const providerB = PROVIDERS.find(p => p.id === comp.providerBId)!;
          const winner = PROVIDERS.find(p => p.id === comp.winnerId)!;

          return (
            <div
              key={comp.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Header Brands */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                  <div className="flex items-center gap-3">
                    <img src={providerA.logo} alt={providerA.name} className="w-10 h-10 rounded-xl object-cover" />
                    <span className="font-extrabold text-white text-base">{providerA.name}</span>
                  </div>

                  <span className="text-xs font-black text-slate-500 uppercase px-2 py-1 bg-slate-950 rounded-lg">
                    VS
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-white text-base">{providerB.name}</span>
                    <img src={providerB.logo} alt={providerB.name} className="w-10 h-10 rounded-xl object-cover" />
                  </div>
                </div>

                <h3 className="font-extrabold text-lg text-slate-100 group-hover:text-emerald-400 transition-colors mb-2">
                  {comp.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {comp.summary}
                </p>

                {/* Winner Pill */}
                <div className="bg-emerald-950/60 border border-emerald-500/30 p-3 rounded-xl flex items-center justify-between text-xs mb-4">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <Trophy className="w-4 h-4 text-emerald-400" />
                    <span>Verdict Winner: {winner.name}</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold uppercase">Top Recommendation</span>
                </div>
              </div>

              <Link
                to={`/compare/${comp.slug}`}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Read Full Comparison Breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};
