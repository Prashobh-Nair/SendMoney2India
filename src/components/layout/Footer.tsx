import React from 'react';
import { Link } from 'react-router-dom';
import { Send, Shield, Lock, ExternalLink, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: About Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-500/20">
                <Send className="w-4 h-4 text-slate-950 fill-slate-950" />
              </div>
              <div className="flex items-center gap-1 font-extrabold text-xl tracking-tight text-white">
                <span>SendMoney</span>
                <span className="text-emerald-400">2India</span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              SendMoney2India is an independent remittance comparison platform helping NRIs and global senders find the highest exchange rates, lowest fees, and fastest transfer providers to India.
            </p>

            <div className="flex items-center gap-6 pt-2 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>100% Independent</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Verified Regulated Providers</span>
              </div>
            </div>
          </div>

          {/* Col 2: Top Providers */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Top Remittance Providers
            </div>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Wise Review', slug: 'wise' },
                { name: 'Remitly Review', slug: 'remitly' },
                { name: 'Instarem Review', slug: 'instarem' },
                { name: 'Xe Money Transfer', slug: 'xe' },
                { name: 'Unplex WhatsApp', slug: 'unplex' },
                { name: 'OFX Large Remittances', slug: 'ofx' },
                { name: 'SBI Express Remit', slug: 'sbi-express-remit' },
                { name: 'ICICI Money2India', slug: 'icici-money2india' },
              ].map(item => (
                <li key={item.slug}>
                  <Link
                    to={`/providers/${item.slug}`}
                    className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                  >
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Comparisons */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Head-to-Head Comparisons
            </div>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Wise vs Remitly', slug: 'wise-vs-remitly' },
                { name: 'Wise vs Xe Money', slug: 'wise-vs-xe' },
                { name: 'Remitly vs Unplex', slug: 'remitly-vs-unplex' },
                { name: 'Wise vs Instarem', slug: 'wise-vs-instarem' },
                { name: 'Xe vs Instarem', slug: 'xe-vs-instarem' },
                { name: 'Wise vs Unplex', slug: 'wise-vs-unplex' },
              ].map(item => (
                <li key={item.slug}>
                  <Link
                    to={`/compare/${item.slug}`}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Corridors & Guides */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Corridors & NRI Guides
            </div>
            <ul className="space-y-2 text-xs">
              <li><Link to="/guides/how-to-send-money-to-india" className="hover:text-emerald-400 transition-colors">How to Send Money to India</Link></li>
              <li><Link to="/guides/nre-accounts-explained" className="hover:text-emerald-400 transition-colors">NRE vs NRO Accounts Guide</Link></li>
              <li><Link to="/guides/tcs-on-foreign-remittances" className="hover:text-emerald-400 transition-colors">TCS Tax Laws & LRS Slabs</Link></li>
              <li><Link to="/guides/large-transfers-to-india" className="hover:text-emerald-400 transition-colors">Large Transfers ($10k+)</Link></li>
              <li><Link to="/rates" className="hover:text-emerald-400 transition-colors">Live Currency Ticker & Converter</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">Editorial & Transparency Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="pt-8 pb-6 border-b border-slate-800/80 text-[11px] text-slate-500 space-y-2 leading-relaxed">
          <p>
            <strong>Editorial Disclaimer:</strong> SendMoney2India provides free comparison tools for informational and educational purposes. While we update exchange rates and fee structures in real-time, financial institutions may alter their margins, promo codes, or fees without prior notice. Always verify final transfer terms on the official provider website before funding a transaction.
          </p>
          <p>
            SendMoney2India is not a money transfer operator, bank, or financial advisor. All money transfer services displayed are licensed by their respective regulatory authorities (e.g. FCA, FinCEN, FINTRAC, ASIC, MAS, RBI).
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} SendMoney2India.com. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/about" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <span>•</span>
            <Link to="/about" className="hover:text-slate-300 transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
