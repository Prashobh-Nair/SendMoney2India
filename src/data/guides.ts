import { GuideArticle } from '../types';

export const GUIDES: GuideArticle[] = [
  {
    id: 'how-to-send-money-to-india',
    slug: 'how-to-send-money-to-india',
    title: 'How to Send Money to India: The Ultimate 2026 Step-by-Step Guide',
    category: 'Tutorials',
    readTime: '6 min read',
    publishedDate: 'August 15, 2026',
    author: 'SendMoney2India Research Team',
    excerpt: 'Everything you need to know about remittance corridors, exchange rate markups, transfer speeds, UPI deposits, and choosing the right money transfer provider.',
    featured: true,
    contentHtml: `
      <h2>1. Understanding Remittance Corridors to India</h2>
      <p>India is the world's largest recipient of foreign remittances, receiving over $125 billion annually from non-resident Indians (NRIs) in the United States, Canada, the UK, Europe, UAE, Australia, and Singapore.</p>
      <p>When sending money home, your overall costs depend on two key factors: <strong>Upfront Transfer Fees</strong> and <strong>Exchange Rate Markups</strong>.</p>
      
      <h2>2. What is the Mid-Market Exchange Rate?</h2>
      <p>The mid-market rate (also known as the interbank rate) is the real exchange rate at which commercial banks trade currencies among themselves. Most traditional banks and legacy remittance providers add a hidden margin (1% to 3.5%) to this rate.</p>
      <p>Providers like <strong>Wise</strong> give you the exact mid-market rate and charge a transparent upfront fee. Providers like <strong>Remitly</strong> and <strong>Instarem</strong> charge zero or low upfront fees with a minimal FX margin.</p>

      <h2>3. Key Payout Methods in India</h2>
      <ul>
        <li><strong>Direct Bank Deposit (IMPS / NEFT / RTGS):</strong> Funds arrive directly into your recipient's bank account (SBI, ICICI, HDFC, Axis, etc.). IMPS allows 24/7 instant credit under ₹5 Lakh.</li>
        <li><strong>UPI (Unified Payments Interface):</strong> Money is transferred instantly to a VPA handle (e.g. <code>name@okaxis</code> or <code>number@paytm</code>). Available on platforms like Unplex and Remitly.</li>
        <li><strong>Cash Pickup:</strong> Physical cash retrieval at 100,000+ Muthoot Finance, Manappuram, or Western Union branches across India.</li>
      </ul>

      <h2>4. Checklist Before Initiating a Transfer</h2>
      <ol>
        <li>Compare the net INR amount delivered, not just advertised zero-fee headlines.</li>
        <li>Verify receiver bank details (Account Number & 11-digit IFSC code).</li>
        <li>Check if tax laws (such as TCS under LRS) apply for transfers over threshold limits.</li>
      </ol>
    `,
    tableOfContents: [
      { id: 'section-1', title: '1. Understanding Remittance Corridors' },
      { id: 'section-2', title: '2. What is the Mid-Market Exchange Rate?' },
      { id: 'section-3', title: '3. Key Payout Methods in India' },
      { id: 'section-4', title: '4. Checklist Before Initiating a Transfer' },
    ],
  },
  {
    id: 'nre-accounts-explained',
    slug: 'nre-accounts-explained',
    title: 'NRE vs NRO Accounts Explained: Tax Implications & Transfer Rules',
    category: 'Banking',
    readTime: '8 min read',
    publishedDate: 'August 10, 2026',
    author: 'Financial Advisor Board',
    excerpt: 'A complete breakdown of Non-Resident External (NRE) and Non-Resident Ordinary (NRO) bank accounts for NRIs, including tax exemptions and repatriability.',
    featured: true,
    contentHtml: `
      <h2>1. What is an NRE Account?</h2>
      <p>A Non-Resident External (NRE) account is a rupee-denominated bank account opened by an NRI to deposit foreign income earned outside India. Funds held in an NRE account are 100% tax-free in India and freely repatriable back overseas.</p>

      <h2>2. What is an NRO Account?</h2>
      <p>A Non-Resident Ordinary (NRO) account is used to manage income earned in India, such as rental income, dividends, pension, or property sale proceeds. Interest earned on NRO accounts is subject to TDS (Tax Deducted at Source) at 30% plus applicable surcharge.</p>

      <h2>3. Comparison Table: NRE vs NRO</h2>
      <table class="w-full border-collapse my-4 text-sm">
        <thead>
          <tr class="bg-slate-800 text-left">
            <th class="p-2 border border-slate-700">Feature</th>
            <th class="p-2 border border-slate-700">NRE Account</th>
            <th class="p-2 border border-slate-700">NRO Account</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-2 border border-slate-700 font-semibold">Taxability in India</td>
            <td class="p-2 border border-slate-700 text-emerald-400">100% Tax-Free</td>
            <td class="p-2 border border-slate-700 text-amber-400">Taxable (30% TDS)</td>
          </tr>
          <tr>
            <td class="p-2 border border-slate-700 font-semibold">Repatriability</td>
            <td class="p-2 border border-slate-700">Freely Repatriable</td>
            <td class="p-2 border border-slate-700">Up to $1 Million / Year (Form 15CB)</td>
          </tr>
          <tr>
            <td class="p-2 border border-slate-700 font-semibold">Source of Funds</td>
            <td class="p-2 border border-slate-700">Foreign earnings only</td>
            <td class="p-2 border border-slate-700">Indian & Foreign income</td>
          </tr>
        </tbody>
      </table>

      <h2>4. How to Send Money directly to NRE Accounts</h2>
      <p>Most online providers like Wise, Remitly, Instarem, SBI Express Remit, and ICICI Money2India support direct deposits into NRE savings accounts. Specify "Family Maintenance" or "NRE Deposit" as the purpose of remittance.</p>
    `,
    tableOfContents: [
      { id: 'section-1', title: '1. What is an NRE Account?' },
      { id: 'section-2', title: '2. What is an NRO Account?' },
      { id: 'section-3', title: '3. Comparison Table: NRE vs NRO' },
      { id: 'section-4', title: '4. How to Send Money directly to NRE Accounts' },
    ],
  },
  {
    id: 'tcs-on-foreign-remittances',
    slug: 'tcs-on-foreign-remittances',
    title: 'TCS on Foreign Remittances 2026: LRS Tax Rules & Exemptions',
    category: 'Taxation',
    readTime: '5 min read',
    publishedDate: 'July 28, 2026',
    author: 'NRI Tax Specialist',
    excerpt: 'Understand Tax Collected at Source (TCS) rules under the Liberalised Remittance Scheme (LRS), thresholds, educational exemptions, and how to claim TCS refunds.',
    featured: false,
    contentHtml: `
      <h2>1. Overview of TCS Rates under LRS</h2>
      <p>Under the Liberalised Remittance Scheme (LRS), resident Indians and NRIs sending funds abroad or receiving foreign remittances are subject to TCS rates based on the transfer purpose.</p>
      
      <h2>2. Current TCS Slabs</h2>
      <ul>
        <li><strong>Education (via Loan):</strong> 0.5% TCS for amounts exceeding ₹7 Lakh.</li>
        <li><strong>Medical Treatment & Education (Self-funded):</strong> 5% TCS for amounts exceeding ₹7 Lakh.</li>
        <li><strong>Other Remittances (Investments, Maintenance, Property):</strong> 20% TCS for amounts exceeding ₹7 Lakh.</li>
      </ul>

      <h2>3. How to Claim Back Paid TCS</h2>
      <p>TCS is not a tax cost; it is a tax advance credit. You can offset or claim a full refund of TCS when filing your Income Tax Return (ITR) in India by verifying Form 26AS / AIS.</p>
    `,
    tableOfContents: [
      { id: 'sec-1', title: '1. Overview of TCS Rates' },
      { id: 'sec-2', title: '2. Current TCS Slabs' },
      { id: 'sec-3', title: '3. How to Claim Back Paid TCS' },
    ],
  },
  {
    id: 'large-transfers-to-india',
    slug: 'large-transfers-to-india',
    title: 'Best Practices for Large Remittances to India ($10,000+)',
    category: 'Large Transfers',
    readTime: '7 min read',
    publishedDate: 'August 02, 2026',
    author: 'Foreign Exchange Desk',
    excerpt: 'How to save thousands of dollars when sending high-value transfers for real estate investments, property purchase, or NRE fixed deposits.',
    featured: false,
    contentHtml: `
      <h2>1. The High Cost of Exchange Rate Margins on Large Amounts</h2>
      <p>On a $50,000 transfer, a seemingly small 1% exchange rate markup equals $500 lost in currency conversion. For high-value remittances, choosing a specialist FX broker like <strong>OFX</strong> or <strong>Xe Money Transfer</strong> or using <strong>Wise</strong> yields thousands of additional Indian Rupees.</p>

      <h2>2. Forward Contracts & Rate Locks</h2>
      <p>Specialist FX brokers allow you to lock in favorable exchange rates for up to 12 months ahead (Forward Contracts), protecting your money from volatile currency swings.</p>

      <h2>3. Regulatory & KYC Compliance for $10k+</h2>
      <p>For transfers above $10,000, keep ready proof of source of funds (bank statement, home sale agreement, or pay stub) to ensure smooth compliance with RBI and international anti-money laundering (AML) laws.</p>
    `,
    tableOfContents: [
      { id: 'large-1', title: '1. High Cost of FX Margins' },
      { id: 'large-2', title: '2. Forward Contracts & Rate Locks' },
      { id: 'large-3', title: '3. Regulatory & KYC Compliance' },
    ],
  },
];
