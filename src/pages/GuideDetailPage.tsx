import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import { ArrowLeft, Clock, Calendar, User, BookOpen, Share2 } from 'lucide-react';

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const guide = GUIDES.find(g => g.slug === slug) || GUIDES[0];

  return (
    <div className="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Back button */}
      <button
        onClick={() => navigate('/guides')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Guides</span>
      </button>

      {/* Article Header */}
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-500/30">
            {guide.category}
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {guide.readTime}
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {guide.publishedDate}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {guide.title}
        </h1>

        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium pt-2">
          <User className="w-4 h-4 text-emerald-400" />
          <span>Written by {guide.author}</span>
        </div>
      </div>

      {/* Table of Contents Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
        <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4" />
          <span>Table of Contents</span>
        </div>
        <ul className="space-y-1 text-xs text-slate-300">
          {guide.tableOfContents.map(item => (
            <li key={item.id} className="hover:text-emerald-400 cursor-pointer transition-colors">
              • {item.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Article Rich Content Body */}
      <div
        className="prose prose-invert prose-emerald max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-4"
        dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
      />

      {/* Bottom CTA Box */}
      <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl">
        <h3 className="text-xl sm:text-2xl font-black text-white">
          Ready to Compare Live Remittance Rates?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          See which licensed provider delivers the most Indian Rupees (INR) for your transfer amount today.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
        >
          Run Live Rate Comparison
        </Link>
      </div>
    </div>
  );
};
