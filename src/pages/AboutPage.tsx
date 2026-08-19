import React, { useState } from 'react';
import { Send, ShieldCheck, Heart, Lock, CheckCircle, Mail } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          <Send className="w-4 h-4" />
          <span>About SendMoney2India</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Empowering NRIs with Total Exchange Rate Transparency
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          We built SendMoney2India to solve a single problem: helping global non-resident Indians maximize every single Rupee sent home to family.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-2">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-white">100% Independent</h3>
          <p className="text-xs text-slate-400">
            Our comparison rankings are calculated strictly based on net INR delivered to your receiver.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-2">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-white">Only Regulated Operators</h3>
          <p className="text-xs text-slate-400">
            We only index providers licensed by top international monetary regulators (FCA, FinCEN, MAS, RBI).
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-2">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-white">Free for Everyone</h3>
          <p className="text-xs text-slate-400">
            Our comparison tools are completely free to use without any mandatory account registration or hidden charges.
          </p>
        </div>
      </div>

      {/* Editorial Policy */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-2xl font-black text-white">Our Editorial & Methodology Policy</h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Exchange rates, transfer fees, and promotional coupon codes are retrieved from provider feeds and updated every 60 seconds. Our ranking algorithm factors in:
        </p>
        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">1.</span>
            <span><strong>Net INR Delivered:</strong> The final amount received after subtracting upfront transfer fees and exchange rate markups.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">2.</span>
            <span><strong>Transfer Speed & Payout Modes:</strong> Speed score based on UPI/IMPS instant deposit capabilities.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">3.</span>
            <span><strong>Trust & Licensing:</strong> Financial regulation status across origin countries and recipient banking infrastructure in India.</span>
          </li>
        </ul>
      </div>

      {/* Contact Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Get in Touch</h2>
            <p className="text-xs text-slate-400">Have questions or feedback? Our team is happy to assist.</p>
          </div>
        </div>

        {submitted ? (
          <div className="bg-emerald-950/80 border border-emerald-500/40 rounded-2xl p-5 flex items-center gap-3 text-emerald-300 text-sm font-bold">
            <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
            <span>Thank you for contacting SendMoney2India! We will get back to you shortly.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Rahul Sharma"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-emerald-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
