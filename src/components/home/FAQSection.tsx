import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Which provider gives the highest exchange rate to India?',
      a: 'Wise generally offers the highest effective exchange rate for small-to-medium transfers because it converts funds using the exact mid-market rate without FX markups. For zero-fee options on large amounts over $10,000, Xe Money Transfer and OFX offer highly competitive custom rates.',
    },
    {
      q: 'Is there any tax on money sent to family members in India?',
      a: 'Under the Indian Income Tax Act, money transferred to specified relative family members (parents, spouse, children, siblings) is classified as a tax-free gift and is 100% exempt from income tax in India.',
    },
    {
      q: 'How fast will money arrive in an Indian bank account?',
      a: 'With modern UPI and IMPS integration, transfers via Unplex, Remitly Express, or Wise arrive within minutes or hours 24/7, including weekends and public holidays.',
    },
    {
      q: 'Can I send money directly to an NRE or NRO account?',
      a: 'Yes. Most licensed providers including Wise, Remitly, Instarem, SBI Express Remit, and ICICI Money2India support direct deposits into NRE (Non-Resident External) and NRO (Non-Resident Ordinary) accounts.',
    },
    {
      q: 'What is the limit for sending money to India?',
      a: 'Online fintech platforms allow instant transfers up to $30,000 to $100,000 per transaction. For larger transfers up to $2,000,000, specialized FX brokers like OFX handle custom wire processing with dedicated dealers.',
    },
  ];

  return (
    <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-2 mb-8">
        <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center justify-center gap-1.5">
          <HelpCircle className="w-4 h-4" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Everything You Need to Know
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-100 text-sm sm:text-base hover:text-emerald-400"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-emerald-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3 animate-in fade-in duration-150">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
