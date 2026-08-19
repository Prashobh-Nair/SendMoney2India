import React, { useState, useEffect } from 'react';
import { Newspaper, Clock, ArrowRight, ExternalLink, RefreshCw, Sparkles } from 'lucide-react';
import { fetchLiveRemittanceNews, LiveNewsItem } from '../services/newsService';

export const BlogPage: React.FC = () => {
  const [news, setNews] = useState<LiveNewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadNews = async () => {
    setLoading(true);
    const data = await fetchLiveRemittanceNews();
    setNews(data);
    setLoading(false);
  };

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold shadow-sm">
          <Newspaper className="w-4 h-4" />
          <span>Real-Time Remittance News & Market Insights</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Latest NRI Remittance News & Market Trends
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Live real-time news feeds on foreign exchange fluctuations, RBI monetary updates, NRI taxation laws, and cross-border UPI innovations.
        </p>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={loadNews}
            disabled={loading}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-500' : ''}`} />
            <span>{loading ? 'Fetching Live News...' : 'Refresh Live News Feed'}</span>
          </button>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map(post => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-emerald-500/60 transition-all duration-200 group hover:shadow-xl shadow-slate-200/50 dark:shadow-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="font-bold text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-300 dark:border-emerald-500/30">
                  {post.category}
                </span>
                <span className="font-semibold text-[11px]">{post.date}</span>
              </div>

              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2 leading-snug">
                {post.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {post.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              <div className="flex items-center gap-1.5">
                <span>{post.source}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 font-medium text-[11px]">{post.readTime}</span>
              </div>

              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
