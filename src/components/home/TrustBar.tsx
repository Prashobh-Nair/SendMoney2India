import React from 'react';
import { ShieldCheck, Zap, TrendingUp, Users } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const stats = [
    { label: 'Annual Comparisons Run', value: '1.2M+', icon: Users },
    { label: 'Licensed Providers Tracked', value: '15+', icon: ShieldCheck },
    { label: 'Rates Updated Frequency', value: 'Every 60s', icon: Zap },
    { label: 'Est. NRI Savings (2026)', value: '$4.2 Million', icon: TrendingUp },
  ];

  return (
    <section className="py-10 border-y border-slate-800/80 bg-slate-950/60 my-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1.5 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="w-8 h-8 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-2">
                <stat.icon className="w-4 h-4" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
