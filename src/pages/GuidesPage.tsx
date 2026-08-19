import React, { useState } from 'react';
import { GUIDES } from '../data/guides';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Clock, ArrowRight } from 'lucide-react';

export const GuidesPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categories = ['all', 'Taxation', 'Banking', 'Tutorials', 'Large Transfers'];

  const filtered = GUIDES.filter(g => {
    if (selectedCat === 'all') return true;
    return g.category === selectedCat;
  });

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          <BookOpen className="w-4 h-4" />
          <span>NRI Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">
          NRI Money Transfer & Tax Guides
        </h1>
        <p className="text-sm text-slate-400">
          Everything you need to know about NRE vs NRO bank accounts, TCS tax laws, RBI remittance compliance, and transfer tutorials.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
              selectedCat === cat
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {cat === 'all' ? 'All Guides' : cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(guide => (
          <div
            key={guide.id}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-emerald-500/50 transition-all group"
          >
            <div>
              <div className="flex items-center gap-3 text-xs mb-3">
                <span className="font-bold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  {guide.category}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
              </div>

              <h3 className="font-extrabold text-lg text-white group-hover:text-emerald-400 transition-colors mb-2">
                {guide.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {guide.excerpt}
              </p>
            </div>

            <Link
              to={`/guides/${guide.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 pt-4 border-t border-slate-800"
            >
              <span>Read Full Article</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
