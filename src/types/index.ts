export type CurrencyCode = 'USD' | 'CAD' | 'GBP' | 'EUR' | 'AUD' | 'AED' | 'SGD' | 'NZD';

export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
  country: string;
  baseMidRate: number; // to 1 INR
  inrMidRate: number;  // 1 Foreign Currency = X INR
  change24h: number;   // % change
}

export type TransferType = 'all' | 'bank' | 'card' | 'cash';

export interface ProviderFee {
  transferType: TransferType;
  fixedFee: number; // in source currency
  percentFee: number; // % of transfer amount
  rateMarkupPercent: number; // % markup from mid-market
}

export interface Provider {
  id: string;
  slug: string;
  name: string;
  logo: string;
  rating: number; // out of 5
  reviewCount: number;
  trustScore: number; // out of 10
  establishedYear: number;
  licenses: string[];
  bestFor: string;
  badge?: 'Best Exchange Rate' | 'Fastest' | 'Zero Fee' | 'Top Rated' | 'Editor Choice';
  
  // Rate & Fee configuration
  rates: Record<CurrencyCode, {
    marginPercent: number; // markup percentage over mid-market
    fixedFee: number;      // standard fee in currency
    expressFee: number;    // instant card fee
    deliverySpeed: string; // e.g. "Instant - 30 mins", "Same day", "1-2 business days"
  }>;
  
  paymentMethods: string[];
  payoutMethods: string[];
  minTransfer: number;
  maxTransfer: number;
  pros: string[];
  cons: string[];
  summary: string;
  websiteUrl: string;
  activePromo?: {
    code: string;
    description: string;
    discountValue: string;
    expiresIn: string;
  };
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  authMethod: 'Email' | 'Google' | 'WhatsApp';
  role: 'admin' | 'user';
  joinedDate: string;
  avatar?: string;
  rateAlertsCount?: number;
}

export interface HeadToHeadComparison {
  id: string;
  slug: string;
  providerAId: string;
  providerBId: string;
  title: string;
  summary: string;
  verdict: string;
  winnerId: string;
  comparisonPoints: {
    feature: string;
    providerAValue: string;
    providerBValue: string;
    winner: 'A' | 'B' | 'Tie';
  }[];
  feeBreakdown: {
    amountUSD: number;
    providerAReceiveINR: number;
    providerBReceiveINR: number;
    differenceINR: number;
  }[];
}

export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Taxation' | 'Banking' | 'Tutorials' | 'Regulations' | 'Large Transfers';
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  contentHtml: string;
  tableOfContents: { id: string; title: string }[];
  featured?: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  content: string;
}

export interface Corridor {
  id: string;
  slug: string;
  country: string;
  flag: string;
  currencyCode: CurrencyCode;
  annualVolume: string;
  avgTransfer: string;
  topProviders: string[]; // provider IDs
}
