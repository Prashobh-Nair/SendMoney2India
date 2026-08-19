export interface LiveNewsItem {
  id: string;
  title: string;
  category: 'Market News' | 'Currency Trends' | 'NRI Tax & LRS' | 'Fintech & UPI';
  date: string;
  summary: string;
  url: string;
  readTime: string;
  source: string;
  timestamp: number;
}

export const FALLBACK_NEWS: LiveNewsItem[] = [
  {
    id: 'fb-1',
    title: 'RBI Expands UPI Integration for Direct Overseas Remittances to India',
    category: 'Fintech & UPI',
    date: 'Today',
    summary: 'The Reserve Bank of India has partnered with financial monetary authorities in Singapore, UAE, and the UK to enable instant cross-border UPI settlements.',
    url: 'https://www.rbi.org.in',
    readTime: '3 min read',
    source: 'RBI Monetary Bulletin',
    timestamp: Date.now(),
  },
  {
    id: 'fb-2',
    title: 'USD/INR Exchange Rate Forecast: Key Factors Driving the Rupee',
    category: 'Currency Trends',
    date: 'Today',
    summary: 'An in-depth technical and fundamental analysis of crude oil prices, US Fed interest rate decisions, and NRI capital inflow expectations.',
    url: 'https://www.livemint.com/money',
    readTime: '5 min read',
    source: 'LiveMint Money',
    timestamp: Date.now() - 3600000,
  },
  {
    id: 'fb-3',
    title: 'Form 146 & LRS Rules for Foreign Remittances to India',
    category: 'NRI Tax & LRS',
    date: 'Today',
    summary: 'Comprehensive step-by-step guide for NRIs on CA certificates, TCS tax credits, and declaring overseas bank transfers to Indian tax authorities.',
    url: 'https://economictimes.indiatimes.com',
    readTime: '6 min read',
    source: 'Economic Times NRI',
    timestamp: Date.now() - 7200000,
  },
  {
    id: 'fb-4',
    title: 'The Truth About "Zero Fee" Money Transfers: How FX Spreads Work',
    category: 'Market News',
    date: 'Today',
    summary: 'Learn how to spot hidden exchange rate markups advertised by commercial banks and zero-fee transfer headlines.',
    url: 'https://www.financialexpress.com',
    readTime: '4 min read',
    source: 'Financial Express',
    timestamp: Date.now() - 10800000,
  },
];

const RSS_SOURCES = [
  { url: 'https://www.livemint.com/rss/money', name: 'LiveMint Money' },
  { url: 'https://economictimes.indiatimes.com/nri/rssfeeds/10872242.cms', name: 'Economic Times NRI' },
  { url: 'https://economictimes.indiatimes.com/markets/forex/rssfeeds/11502286.cms', name: 'ET Forex Rates' },
  { url: 'https://www.financialexpress.com/market/feed/', name: 'Financial Express' },
];

export const fetchLiveRemittanceNews = async (): Promise<LiveNewsItem[]> => {
  try {
    const cacheBuster = Date.now();
    
    // Pick 2 or 3 random sources on each fetch for fresh article variation
    const selectedSources = [...RSS_SOURCES].sort(() => 0.5 - Math.random()).slice(0, 3);

    const results = await Promise.allSettled(
      selectedSources.map(src =>
        fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(src.url)}&_t=${cacheBuster}`, {
          cache: 'no-store',
        }).then(res => res.json())
      )
    );

    const fetchedItems: LiveNewsItem[] = [];

    results.forEach((res, idx) => {
      if (res.status === 'fulfilled' && res.value?.items && Array.isArray(res.value.items)) {
        const sourceName = selectedSources[idx].name;

        res.value.items.slice(0, 5).forEach((item: any, i: number) => {
          const title = item.title ? item.title.replace(/<[^>]*>?/gm, '').trim() : '';
          let summary = item.description ? item.description.replace(/<[^>]*>?/gm, '').trim() : '';
          if (summary.length > 170) summary = summary.substring(0, 170) + '...';

          if (title && title.length > 10) {
            let cat: LiveNewsItem['category'] = 'Market News';
            const lower = title.toLowerCase();
            if (lower.includes('tax') || lower.includes('itr') || lower.includes('lrs') || lower.includes('ca') || lower.includes('income')) cat = 'NRI Tax & LRS';
            else if (lower.includes('rate') || lower.includes('forex') || lower.includes('rupee') || lower.includes('dollar') || lower.includes('market') || lower.includes('stock')) cat = 'Currency Trends';
            else if (lower.includes('upi') || lower.includes('pay') || lower.includes('app') || lower.includes('digital')) cat = 'Fintech & UPI';

            const pubTimestamp = item.pubDate ? new Date(item.pubDate).getTime() : Date.now() - (i * 1800000);

            fetchedItems.push({
              id: `live-${idx}-${i}-${Date.now()}-${Math.random()}`,
              title,
              category: cat,
              date: item.pubDate ? new Date(item.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Today',
              summary: summary || 'Latest financial and currency updates for Non-Resident Indians sending money to India.',
              url: item.link || 'https://www.livemint.com/money',
              readTime: `${Math.floor(Math.random() * 3) + 3} min read`,
              source: sourceName,
              timestamp: pubTimestamp,
            });
          }
        });
      }
    });

    if (fetchedItems.length > 0) {
      // Shuffle slightly and pick top 6 fresh articles
      const shuffled = fetchedItems.sort(() => 0.5 - Math.random());
      return shuffled.slice(0, 6);
    }
  } catch (err) {
    console.warn('Error fetching live news feed, using fallback items:', err);
  }

  // Shuffle fallback items on refresh if network offline
  return [...FALLBACK_NEWS].sort(() => 0.5 - Math.random());
};
